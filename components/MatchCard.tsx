
import React, { useMemo, useEffect, useState, useRef } from 'react';
import { PlayCircle } from 'lucide-react';
import { Match } from '../types';

interface MatchCardProps {
  match: Match;
  onClick?: () => void;
}

const MatchCard: React.FC<MatchCardProps> = ({ match, onClick }) => {
  const [scoreAnimation, setScoreAnimation] = useState(false);
  const prevScore = useRef(match.score);

  const scores = useMemo(() => {
    if (!match?.score || typeof match.score !== 'string' || !match.score.includes('-')) {
      return ['0', '0'];
    }
    return match.score.split('-').map(s => s.trim());
  }, [match?.score]);

  const homeScore = parseInt(scores[0]);
  const awayScore = parseInt(scores[1]);

  // مراقبة تغير النتيجة لتفعيل تأثير "الهدف"
  useEffect(() => {
    if (prevScore.current !== match.score) {
      setScoreAnimation(true);
      const timer = setTimeout(() => setScoreAnimation(false), 2000);
      prevScore.current = match.score;
      return () => clearTimeout(timer);
    }
  }, [match.score]);

  const isLive = match.status.includes("'") || match.isLive || match.status.toLowerCase().includes('live');

  return (
    <div 
      onClick={onClick}
      className="bg-white p-4 flex items-center justify-between border-b border-gray-50 last:border-b-0 hover:bg-gray-50 transition-colors cursor-pointer relative group"
    >
      {/* Home Team */}
      <div className="flex-1 flex items-center justify-end gap-3 min-w-0">
        <span className="font-bold text-gray-800 text-sm truncate">{match.homeTeam?.name || '---'}</span>
        <div className="w-10 h-10 shrink-0 bg-white shadow-sm border border-gray-100 rounded-lg flex items-center justify-center p-1 overflow-hidden">
          {match.homeTeam?.logo && <img src={match.homeTeam.logo} alt={match.homeTeam.name} className="w-full h-full object-contain" />}
        </div>
      </div>

      {/* Score Area */}
      <div className="flex flex-col items-center mx-4 min-w-[100px]">
        <div className="flex items-center gap-1 mb-1">
          {isLive && (
            <span className="flex h-2 w-2 relative mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
          )}
          <span className={`text-[10px] font-bold ${isLive ? 'text-red-500' : 'text-gray-400'} whitespace-nowrap uppercase`}>
            {match.status}
          </span>
          {match.hasVideo && (
            <div className="flex items-center text-[#00a884]">
              <PlayCircle className="w-3.5 h-3.5 ml-1" fill="currentColor" fillOpacity={0.1} />
            </div>
          )}
        </div>
        
        <div className={`
          px-4 py-1.5 rounded-full flex items-center gap-3 relative overflow-hidden transition-all duration-500
          ${scoreAnimation ? 'bg-green-100 scale-110 shadow-lg' : 'bg-[#f7f8fc] shadow-inner'}
        `}>
          <span className={`text-lg font-black transition-colors ${homeScore > awayScore ? 'text-[#00a884]' : 'text-gray-800'}`}>
            {scores[0]}
          </span>
          <span className="text-gray-300 font-bold">-</span>
          <span className={`text-lg font-black transition-colors ${awayScore > homeScore ? 'text-[#00a884]' : 'text-gray-800'}`}>
            {scores[1]}
          </span>
          
          {/* Subtle Live Shine Effect */}
          {(match.hasVideo || isLive) && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
          )}
        </div>
      </div>

      {/* Away Team */}
      <div className="flex-1 flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 shrink-0 bg-white shadow-sm border border-gray-100 rounded-lg flex items-center justify-center p-1 overflow-hidden">
          {match.awayTeam?.logo && <img src={match.awayTeam.logo} alt={match.awayTeam.name} className="w-full h-full object-contain" />}
        </div>
        <span className="font-bold text-gray-800 text-sm truncate">{match.awayTeam?.name || '---'}</span>
      </div>
      
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .group:hover .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}</style>
    </div>
  );
};

export default MatchCard;
