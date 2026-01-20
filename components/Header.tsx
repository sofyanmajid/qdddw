
import React from 'react';
import { Search, Filter, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeaderProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

const Header: React.FC<HeaderProps> = ({ selectedDate, onDateChange }) => {
  const formatDateLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    const day = date.getDate();
    const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const getDayLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date().toISOString().split('T')[0];
    if (dateStr === today) return "مباريات اليوم";
    return `مباريات ${new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(date)}`;
  };

  const shiftDate = (days: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    onDateChange(d.toISOString().split('T')[0]);
  };

  return (
    <div className="bg-[#f7f8fc] px-4 pt-4 pb-2 sticky top-0 z-50">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-[#00a884] font-black text-xl">
          {getDayLabel(selectedDate)}
        </h2>
        <div className="flex items-center gap-1">
          <div className="text-gray-900 font-black text-3xl italic tracking-tighter">
            <span>A</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between py-2 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button className="text-gray-700 hover:text-[#00a884] transition-colors"><Search className="w-5 h-5 stroke-[2.5]" /></button>
          <button className="text-gray-700 hover:text-[#00a884] transition-colors"><Filter className="w-5 h-5 stroke-[2.5]" /></button>
          <button className="text-gray-700 hover:text-[#00a884] transition-colors"><Calendar className="w-5 h-5 stroke-[2.5]" /></button>
        </div>

        <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
          <button onClick={() => shiftDate(-1)} className="text-gray-400 hover:text-[#00a884]"><ChevronRight className="w-4 h-4 stroke-[3]" /></button>
          <span className="font-bold text-[13px] text-gray-800 min-w-[100px] text-center">{formatDateLabel(selectedDate)}</span>
          <button onClick={() => shiftDate(1)} className="text-gray-400 hover:text-[#00a884]"><ChevronLeft className="w-4 h-4 stroke-[3]" /></button>
        </div>
      </div>
    </div>
  );
};

export default Header;
