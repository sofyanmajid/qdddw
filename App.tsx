
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import MatchCenter from './components/MatchCenter';
import BottomNav from './components/BottomNav';
import MatchDetails from './components/MatchDetails';
import { MOCK_LEAGUES } from './constants';
import { Match, DailyMatches } from './types';
import { GoogleGenAI } from "@google/genai";

const CACHE_KEY = 'ys_v7_optimized_engine';
const CACHE_TTL = 1000 * 60 * 5; // زيادة وقت الكاش لـ 5 دقائق للمباريات العامة
const LIVE_POLL_INTERVAL = 1000 * 90; // زيادة وقت التحديث المباشر لـ 90 ثانية لتقليل الضغط
const COOL_DOWN_PERIOD = 1000 * 30; // فترة تهدئة 30 ثانية عند حدوث خطأ 429

const App: React.FC = () => {
  const [dailyData, setDailyData] = useState<DailyMatches>(() => {
    const cached = localStorage.getItem(CACHE_KEY);
    const initial: DailyMatches = {};
    const today = new Date().toISOString().split('T')[0];
    initial[today] = MOCK_LEAGUES;
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        return { ...initial, ...(parsed.data || {}) };
      } catch (e) {
        return initial;
      }
    }
    return initial;
  });

  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isLivePolling, setIsLivePolling] = useState(false);
  const [isRateLimited, setIsRateLimited] = useState(false);
  
  const activeRequests = useRef<Set<string>>(new Set());
  const lastSyncTimes = useRef<Record<string, number>>({});
  const lastErrorTime = useRef<number>(0);

  const fetchMatches = useCallback(async (date: string, options: { silent?: boolean, force?: boolean } = {}) => {
    // 1. فحص فترة التهدئة إذا تم تجاوز الحصة سابقاً
    if (Date.now() - lastErrorTime.current < COOL_DOWN_PERIOD) {
      console.warn("API cooling down due to rate limit...");
      return;
    }

    if (activeRequests.current.has(date)) return;
    
    const now = Date.now();
    const isToday = date === new Date().toISOString().split('T')[0];
    
    // 2. التحقق من صلاحية الكاش قبل إرسال طلب جديد
    if (!options.force && lastSyncTimes.current[date] && (now - lastSyncTimes.current[date] < CACHE_TTL)) {
      return;
    }

    activeRequests.current.add(date);
    if (!options.silent && !dailyData[date]) setIsSyncing(true);
    if (options.force) setIsLivePolling(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Latest scores for ${date}. Focus on live ones. Arabic. Minified JSON: {"${date}": [{"name": "League", "logo": "URL", "matches": [{"id": "id", "homeTeam": {"name": "Team", "logo": "URL"}, "awayTeam": {"name": "Team", "logo": "URL"}, "score": "0-0", "status": "Live/FT", "isLive": true, "hasVideo": true}]}]}. World/Arab leagues.`,
        config: { 
          responseMimeType: "application/json",
          temperature: 0.1,
          thinkingConfig: { thinkingBudget: 0 }
        },
      });

      const result = JSON.parse(response.text);
      if (result && result[date]) {
        setDailyData(prev => {
          const updated = { ...prev, ...result };
          localStorage.setItem(CACHE_KEY, JSON.stringify({ data: updated, timestamp: now }));
          return updated;
        });
        lastSyncTimes.current[date] = now;
        setIsRateLimited(false);
      }
    } catch (e: any) {
      console.error("Fetch failure:", e);
      // 3. معالجة خطأ تجوز الحصة (429)
      if (e.message?.includes('429') || e.status === 429) {
        setIsRateLimited(true);
        lastErrorTime.current = Date.now();
        // العودة للبيانات الموك إذا كان التاريخ هو اليوم والبيانات فارغة
        if (isToday && !dailyData[date]) {
          setDailyData(prev => ({ ...prev, [date]: MOCK_LEAGUES }));
        }
      }
    } finally {
      activeRequests.current.delete(date);
      setIsSyncing(false);
      setIsLivePolling(false);
    }
  }, [dailyData]);

  // 4. جلب مسبق متزن (Balanced Prefetching): تقليل عدد الأيام لتقليل استهلاك الـ API
  useEffect(() => {
    fetchMatches(selectedDate);
    
    const balancedPrefetch = async () => {
      // نكتفي بيوم قبل ويوم بعد لتقليل الطلبات
      const neighbors = [-1, 1];
      for (const offset of neighbors) {
        const d = new Date(selectedDate);
        d.setDate(d.getDate() + offset);
        const dateStr = d.toISOString().split('T')[0];
        // انتظار بسيط بين الطلبات لتجنب الـ 429 المتزامن
        await new Promise(r => setTimeout(r, 1500)); 
        fetchMatches(dateStr, { silent: true });
      }
    };

    const timer = setTimeout(balancedPrefetch, 1000); 
    return () => clearTimeout(timer);
  }, [selectedDate, fetchMatches]);

  // 5. تحديث مباشر بفاصل زمني أطول
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (selectedDate !== today) return;

    const interval = setInterval(() => {
      fetchMatches(selectedDate, { silent: true, force: true });
    }, LIVE_POLL_INTERVAL);

    return () => clearInterval(interval);
  }, [selectedDate, fetchMatches]);

  const currentLeagues = dailyData[selectedDate] || null;

  return (
    <div className="min-h-screen bg-[#f7f8fc] font-['Cairo'] relative overflow-x-hidden">
      {selectedMatch && (
        <MatchDetails match={selectedMatch} onBack={() => setSelectedMatch(null)} />
      )}
      
      <Header selectedDate={selectedDate} onDateChange={setSelectedDate} />
      
      {/* شريط حالة عند حدوث ضغط على الـ API */}
      {isRateLimited && (
        <div className="bg-yellow-50 text-yellow-700 text-[10px] py-1 px-4 text-center font-bold animate-pulse border-b border-yellow-100">
          تم الوصول للحد الأقصى للطلبات مؤقتاً، يتم العرض من الذاكرة المحلية.
        </div>
      )}

      <div className={`fixed top-0 left-0 right-0 h-0.5 z-[100] bg-transparent overflow-hidden pointer-events-none transition-opacity duration-300 ${isSyncing || isLivePolling ? 'opacity-100' : 'opacity-0'}`}>
        <div className="h-full bg-[#00a884] animate-progress w-full shadow-[0_0_10px_#00a884]"></div>
      </div>

      <main className="max-w-xl mx-auto px-4 py-2 mb-28">
        <div key={selectedDate} className="animate-in fade-in duration-300">
          <MatchCenter 
            leagues={currentLeagues} 
            isLoading={!currentLeagues && isSyncing}
            onMatchClick={setSelectedMatch} 
          />
        </div>
      </main>

      {!selectedMatch && <BottomNav />}

      <style>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-progress {
          animation: progress 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
