
import React, { useState, useMemo } from 'react';
import { ChevronDown, FileText, PlayCircle, Trophy, Settings, Repeat, BarChart2, LayoutGrid, Zap } from 'lucide-react';
import { Match, MatchEvent } from '../types';

interface MatchDetailsProps {
  match: Match;
  onBack: () => void;
}

const MatchDetails: React.FC<MatchDetailsProps> = ({ match, onBack }) => {
  const [activeTab, setActiveTab] = useState('الأحداث');
  const [eventFilter, setEventFilter] = useState<'الكل' | 'الأبرز'>('الأبرز');

  const tabs = ['الأحداث', 'التفاصيل', 'التشكيلة', 'الإحصائيات', 'الترتيب'];

  // فحص أمان لتجنب انهيار التطبيق إذا كانت النتيجة غير متوفرة أو بتنسيق غير صحيح
  const scores = useMemo(() => {
    if (!match?.score || typeof match.score !== 'string' || !match.score.includes('-')) {
      return ['0', '0'];
    }
    return match.score.split(' - ');
  }, [match?.score]);

  const filteredEvents = useMemo(() => {
    if (!match?.events) return [];
    return match.events.filter(event => 
      eventFilter === 'الكل' || event.isFeatured
    ).sort((a, b) => b.minute - a.minute); // Newest first
  }, [match?.events, eventFilter]);

  const renderEventIcon = (type: MatchEvent['type']) => {
    switch (type) {
      case 'goal':
        return <div className="bg-green-500 w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>;
      case 'yellow_card':
        return <div className="bg-yellow-400 w-2 h-3 rounded-sm shadow-sm"></div>;
      case 'red_card':
        return <div className="bg-red-500 w-2 h-3 rounded-sm shadow-sm"></div>;
      case 'substitution':
        return <Repeat className="w-3.5 h-3.5 text-blue-500" />;
      default:
        return null;
    }
  };

  const getEventText = (event: MatchEvent) => {
    switch (event.type) {
      case 'goal': return `هدف - ${event.player}`;
      case 'yellow_card': return `بطاقة صفراء - ${event.player}`;
      case 'red_card': return `بطاقة حمراء - ${event.player}`;
      case 'substitution': return `تبديل: ${event.playerIn} بدلاً من ${event.player}`;
      default: return '';
    }
  };

  if (!match) return null;

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col animate-in slide-in-from-bottom duration-300">
      {/* Top Match Header Card */}
      <div className="bg-[#eaebf2] rounded-b-[2.5rem] pb-8 relative shadow-sm shrink-0">
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 p-2 text-gray-500 hover:bg-gray-200 rounded-full transition-colors z-10"
        >
          <ChevronDown className="w-6 h-6" />
        </button>

        <div className="flex items-center justify-between px-8 pt-12">
          {/* Away Team */}
          <div className="flex flex-col items-center flex-1">
            <span className="font-bold text-gray-800 mb-3 text-center">{match.awayTeam?.name || '---'}</span>
            <div className="bg-white p-3 rounded-full shadow-md w-20 h-20 flex items-center justify-center overflow-hidden">
              {match.awayTeam?.logo && <img src={match.awayTeam.logo} alt={match.awayTeam.name} className="w-14 h-14 object-contain" />}
            </div>
          </div>

          {/* Score & Status */}
          <div className="flex flex-col items-center gap-2 px-4">
            <div className="flex items-center gap-8 text-4xl font-black text-gray-800">
              <span>{scores[1]}</span>
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-gray-400 whitespace-nowrap bg-white/50 px-3 py-1 rounded-full border border-gray-200">
                  {match.status}
                </span>
              </div>
              <span>{scores[0]}</span>
            </div>
          </div>

          {/* Home Team */}
          <div className="flex flex-col items-center flex-1">
            <span className="font-bold text-gray-800 mb-3 text-center">{match.homeTeam?.name || '---'}</span>
            <div className="bg-white p-3 rounded-full shadow-md w-20 h-20 flex items-center justify-center overflow-hidden">
              {match.homeTeam?.logo && <img src={match.homeTeam.logo} alt={match.homeTeam.name} className="w-14 h-14 object-contain" />}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-12 flex items-center justify-around px-2 overflow-x-auto no-scrollbar border-t border-gray-200/50 pt-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-4 font-bold text-sm transition-all relative whitespace-nowrap ${
                activeTab === tab ? 'text-[#00a884]' : 'text-gray-400'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#00a884] rounded-t-full shadow-[0_-2px_8px_rgba(0,168,132,0.3)]"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#f7f8fc] px-4 md:px-6 py-6 space-y-8 pb-24">
        {activeTab === 'الأحداث' && (
          <>
            {/* Video Section */}
            <section>
              <h3 className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mb-3">فيديو</h3>
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow group">
                <div className="w-10 h-10 bg-[#f0f3ff] rounded-xl flex items-center justify-center group-hover:bg-[#00a884]/10 transition-colors">
                  <PlayCircle className="w-5 h-5 text-[#00a884]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-800 text-sm">ملخص وأهداف المباراة</span>
                  <span className="text-[10px] text-gray-400">شاهد أهم اللحظات</span>
                </div>
              </div>
            </section>

            {/* Events Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                 <h3 className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">أحداث المباراة</h3>
                 <Zap className="w-4 h-4 text-yellow-400" />
              </div>
              
              <div className="flex bg-[#eef0f5] p-1 rounded-full">
                {['الكل', 'الأبرز'].map((f) => (
                  <button 
                    key={f}
                    onClick={() => setEventFilter(f as 'الكل' | 'الأبرز')}
                    className={`flex-1 py-2 rounded-full text-xs font-bold transition-all ${eventFilter === f ? 'bg-[#00a884] text-white shadow-md' : 'text-gray-500'}`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredEvents.length > 0 ? (
                  filteredEvents.map((event) => (
                    <div key={event.id} className={`flex items-center gap-4 ${event.team === 'home' ? 'flex-row' : 'flex-row-reverse text-left'}`}>
                      <div className="w-8 h-8 rounded-lg bg-white border border-gray-100 flex items-center justify-center shrink-0 shadow-sm font-black text-xs text-[#00a884]">
                        {event.minute}'
                      </div>
                      <div className={`flex-1 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 ${event.team === 'away' ? 'flex-row-reverse' : ''}`}>
                        <div className="shrink-0">
                          {renderEventIcon(event.type)}
                        </div>
                        <span className="text-xs font-bold text-gray-700 truncate">
                          {getEventText(event)}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-2 border border-dashed border-gray-200">
                    <div className="bg-[#f0f3ff] p-3 rounded-xl">
                       <Trophy className="w-6 h-6 text-gray-300" />
                    </div>
                    <span className="font-bold text-gray-400 text-xs">لا توجد أحداث لعرضها حالياً</span>
                  </div>
                )}

                {/* Match Status Conclusion */}
                <div className="flex flex-col items-center pt-4">
                  <div className="h-8 w-px bg-gray-200"></div>
                  <div className="bg-gray-100 px-6 py-2 rounded-full border border-gray-200">
                    <span className="font-black text-[10px] text-gray-500 uppercase tracking-widest">
                      {match.status}
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex items-center justify-between px-2 py-2 z-50 lg:hidden">
        <button className="flex flex-col items-center gap-1 flex-1 text-gray-400">
          <Settings className="w-6 h-6" />
          <span className="text-[10px] font-bold">الإعدادات</span>
        </button>
        <button className="flex flex-col items-center gap-1 flex-1 text-gray-400">
          <Repeat className="w-6 h-6" />
          <span className="text-[10px] font-bold">الإنتقالات</span>
        </button>
        <button className="flex flex-col items-center gap-1 flex-1 text-gray-400">
          <BarChart2 className="w-6 h-6" />
          <span className="text-[10px] font-bold">الترتيب</span>
        </button>
        <button className="flex flex-col items-center gap-1 flex-1 text-gray-400">
          <FileText className="w-6 h-6" />
          <span className="text-[10px] font-bold">الأخبار</span>
        </button>
        <button className="flex flex-col items-center gap-1 flex-1 text-gray-400">
          <LayoutGrid className="w-6 h-6" />
          <span className="text-[10px] font-bold">الفيديوهات</span>
        </button>
        <button className="flex flex-col items-center gap-1 flex-1 text-[#00a884]">
          <Trophy className="w-6 h-6" />
          <span className="text-[10px] font-bold">المباريات</span>
        </button>
      </div>
    </div>
  );
};

export default MatchDetails;
