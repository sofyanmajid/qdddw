
import React from 'react';
import { LayoutGrid, FileText, BarChart2, Repeat, Settings, Trophy } from 'lucide-react';

const BottomNav: React.FC = () => {
  const items = [
    { id: 'settings', icon: Settings, label: 'الإعدادات' },
    { id: 'transfers', icon: Repeat, label: 'الإنتقالات' },
    { id: 'standings', icon: BarChart2, label: 'الترتيب' },
    { id: 'news', icon: FileText, label: 'الأخبار' },
    { id: 'videos', icon: LayoutGrid, label: 'الفيديوهات' },
    { id: 'matches', icon: Trophy, label: 'المباريات', active: true },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center justify-around px-2 py-3 z-50">
      {items.map((item) => (
        <button 
          key={item.id}
          className={`flex flex-col items-center gap-1.5 flex-1 transition-colors ${item.active ? 'text-[#00a884]' : 'text-gray-400'}`}
        >
          <item.icon className={`w-6 h-6 ${item.active ? 'stroke-[2.5]' : 'stroke-[2]'}`} />
          <span className="text-[11px] font-bold whitespace-nowrap">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default BottomNav;
