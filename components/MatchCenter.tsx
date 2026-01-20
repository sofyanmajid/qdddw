
import React from 'react';
import { MoreHorizontal, Wifi, Loader2, AlertCircle } from 'lucide-react';
import MatchCard from './MatchCard';
import { League, Match } from '../types';

interface MatchCenterProps {
  leagues: League[] | null;
  isLoading?: boolean;
  onMatchClick?: (match: Match) => void;
}

const SkeletonCard = () => (
  <div className="p-4 flex items-center justify-between border-b border-gray-50 opacity-20">
    <div className="flex-1 flex items-center justify-end gap-3"><div className="w-16 h-3 bg-gray-200 rounded"></div><div className="w-10 h-10 bg-gray-200 rounded-lg"></div></div>
    <div className="mx-4"><div className="w-16 h-8 bg-gray-100 rounded-full"></div></div>
    <div className="flex-1 flex items-center gap-3"><div className="w-10 h-10 bg-gray-200 rounded-lg"></div><div className="w-16 h-3 bg-gray-200 rounded"></div></div>
  </div>
);

const MatchCenter: React.FC<MatchCenterProps> = ({ leagues, isLoading, onMatchClick }) => {
  if (isLoading && !leagues) {
    return (
      <div className="flex flex-col gap-4 pb-20">
        {[1, 2].map(i => (
          <div key={i} className="bg-white rounded-[1.8rem] shadow-sm overflow-hidden border border-gray-100">
            <div className="bg-gray-50 h-12 flex items-center justify-end px-5">
              <div className="w-32 h-4 bg-gray-200 rounded"></div>
            </div>
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ))}
        <div className="flex flex-col items-center justify-center gap-3 mt-8 text-gray-400 opacity-60">
          <Loader2 className="w-5 h-5 animate-spin text-[#00a884]" />
          <span className="text-xs font-black tracking-tight">جاري تحديث النتائج المباشرة...</span>
        </div>
      </div>
    );
  }

  if ((!leagues || leagues.length === 0) && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm mx-auto animate-in fade-in zoom-in duration-500">
        <div className="w-16 h-16 bg-[#f7f8fc] rounded-full flex items-center justify-center mb-4">
          <Wifi className="w-8 h-8 text-gray-200" />
        </div>
        <h3 className="font-black text-gray-800">لا توجد مباريات</h3>
        <p className="text-gray-400 text-xs font-bold mt-1 text-center">قد يكون هناك ضغط على الخدمة، حاول التحديث لاحقاً.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 pb-20">
      {leagues?.map((league, idx) => (
        <div key={`${league.name}-${idx}`} className="bg-white rounded-[1.8rem] shadow-sm overflow-hidden border border-gray-100 transition-all">
          <div className="bg-[#eaebf2] px-5 py-3 flex items-center justify-between">
            <button className="text-gray-400 p-1 hover:text-gray-600 transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <span className="font-black text-gray-800 text-[13px]">{league.name}</span>
              {league.logo && (
                <div className="w-7 h-7 bg-white rounded-full p-1 shadow-sm flex items-center justify-center">
                  <img src={league.logo} alt="" className="w-full h-full object-contain" />
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col">
            {league.matches.map(match => (
              <MatchCard key={match.id} match={match} onClick={() => onMatchClick?.(match)} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default React.memo(MatchCenter);
