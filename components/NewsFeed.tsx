
import React, { useState, useMemo } from 'react';
import { Clock, Filter, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { NewsItem } from '../types';

interface NewsFeedProps {
  news: NewsItem[];
}

const NewsFeed: React.FC<NewsFeedProps> = ({ news }) => {
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const categories = useMemo(() => {
    const cats = new Set(news.map((n) => n.category));
    return ['الكل', ...Array.from(cats)];
  }, [news]);

  const filteredAndSortedNews = useMemo(() => {
    let result = [...news];

    // Category Filter
    if (selectedCategory !== 'الكل') {
      result = result.filter((n) => n.category === selectedCategory);
    }

    // Date Sorting
    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [news, selectedCategory, sortOrder]);

  // To maintain the "Featured" look for the first item in the current filtered list
  const featured = filteredAndSortedNews.length > 0 ? filteredAndSortedNews[0] : null;
  const others = filteredAndSortedNews.slice(1);

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4">
        {/* Header and Sorting */}
        <div className="flex items-center justify-between">
          <h2 className="text-[#00a884] font-black text-2xl tracking-tight">آخر الأخبار</h2>
          <button 
            onClick={() => setSortOrder(prev => prev === 'newest' ? 'oldest' : 'newest')}
            className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#00a884]" />
            {sortOrder === 'newest' ? 'الأحدث أولاً' : 'الأقدم أولاً'}
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`
                px-5 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap border
                ${selectedCategory === cat 
                  ? 'bg-[#00a884] text-white border-[#00a884] shadow-md shadow-[#00a884]/20' 
                  : 'bg-white text-gray-500 border-gray-100 hover:border-[#00a884]/30'}
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredAndSortedNews.length > 0 ? (
        <div className="space-y-6">
          {/* Featured News (First item in current list) */}
          {featured && (
            <div className="bg-white rounded-[2.5rem] shadow-sm overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-500 group cursor-pointer flex flex-col md:flex-row-reverse min-h-[320px]">
              <div className="md:w-3/5 relative overflow-hidden">
                <img 
                  src={featured.image} 
                  alt={featured.title} 
                  className="w-full h-full min-h-[240px] object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-6 right-6 bg-red-600 text-white text-[10px] px-3 py-1.5 rounded-lg font-black uppercase shadow-lg backdrop-blur-md">
                  {featured.category}
                </div>
              </div>
              <div className="md:w-2/5 p-8 flex flex-col justify-center bg-gradient-to-l from-white to-gray-50/30">
                <div className="flex items-center gap-2 text-gray-400 text-[10px] font-bold mb-4">
                  <Clock className="w-3.5 h-3.5 text-[#00a884]" />
                  <span>{new Date(featured.date).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-5 leading-[1.4] group-hover:text-[#00a884] transition-colors">
                  {featured.title}
                </h3>
                <p className="text-gray-500 text-sm leading-loose line-clamp-3">
                  {featured.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-[#00a884] font-bold text-xs">
                   <span>اقرأ المزيد</span>
                   <ChevronLeft className="w-4 h-4" />
                </div>
              </div>
            </div>
          )}

          {/* Secondary News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {others.map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-[2rem] shadow-sm overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 right-4 bg-teal-500 text-white text-[9px] px-2.5 py-1 rounded-lg font-black shadow-md">
                    {item.category}
                  </div>
                </div>
                <div className="p-6 bg-white flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-gray-400 text-[10px] font-bold mb-3">
                      <Clock className="w-3 h-3 text-[#00a884]" />
                      <span>{new Date(item.date).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' })}</span>
                    </div>
                    <h4 className="text-lg font-black text-gray-800 leading-snug group-hover:text-[#00a884] transition-colors line-clamp-2">
                      {item.title}
                    </h4>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between text-[10px] font-bold text-gray-400">
                    <span className="group-hover:text-[#00a884] transition-colors">عرض التفاصيل</span>
                    <ArrowUpDown className="w-3 h-3 rotate-90" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] p-16 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mb-6">
            <Filter className="w-8 h-8 text-gray-300" />
          </div>
          <p className="font-black text-gray-800 text-lg">لا توجد أخبار متاحة</p>
          <p className="text-sm text-gray-400 mt-2">جرب اختيار تصنيف آخر من القائمة أعلاه</p>
        </div>
      )}
    </div>
  );
};

export default NewsFeed;
