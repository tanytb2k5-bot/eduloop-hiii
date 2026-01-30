import React, { useState, useEffect } from 'react';
import { Zap, Clock, Mail } from 'lucide-react';
import { BookListing } from '../types';

interface FlashSaleProps {
  listings: BookListing[];
}

const FlashSale: React.FC<FlashSaleProps> = ({ listings }) => {
  const [timeLeft, setTimeLeft] = useState(2 * 3600 + 45 * 60 + 12);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return {
      h: h.toString().padStart(2, '0'),
      m: m.toString().padStart(2, '0'),
      s: s.toString().padStart(2, '0'),
    };
  };

  const { h, m, s } = formatTime(timeLeft);
  const flashBooks = listings.filter((b) => b.isFlashSale);

  return (
    <section className="py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-20 gap-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-[#FF6B6B] text-white rounded-[40px] flex items-center justify-center shadow-2xl shadow-red-100 animate-pulse">
              <Zap size={48} fill="currentColor" />
            </div>
            <div className="space-y-2 text-center lg:text-left">
              <h2 className="text-5xl font-black text-[#2D3436] tracking-tighter uppercase">Flash Sale Sinh Viên</h2>
              <p className="text-xl font-bold text-[#FF6B6B]">Tri thức tiếp nối – Tối ưu chi phí, nâng bước tương lai</p>
            </div>
          </div>

          {/* Countdown Clock UI */}
          <div className="flex items-center gap-8 bg-white/90 backdrop-blur-xl px-12 py-8 rounded-[50px] border border-gray-100 shadow-xl">
            <span className="text-[12px] font-black text-gray-400 uppercase tracking-[0.3em]">CÒN LẠI:</span>
            <div className="flex items-center gap-4">
              <span className="bg-[#2D3436] text-white min-w-[64px] h-16 flex items-center justify-center rounded-2xl font-black text-3xl shadow-lg">{h}</span>
              <span className="text-[#2D3436] font-black text-3xl animate-pulse">:</span>
              <span className="bg-[#2D3436] text-white min-w-[64px] h-16 flex items-center justify-center rounded-2xl font-black text-3xl shadow-lg">{m}</span>
              <span className="text-[#2D3436] font-black text-3xl animate-pulse">:</span>
              <span className="bg-[#2D3436] text-white min-w-[64px] h-16 flex items-center justify-center rounded-2xl font-black text-3xl shadow-lg">{s}</span>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {flashBooks.map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-[70px] p-10 flex flex-col md:flex-row gap-10 border-2 border-transparent hover:border-[#FF6B6B]/20 transition-all duration-500 shadow-2xl shadow-gray-200/40 group relative overflow-hidden"
            >
              {/* Saving Ribbon */}
              <div className="absolute top-0 right-0 bg-[#FF6B6B] text-white px-10 py-3 rounded-bl-[40px] font-black text-xs uppercase tracking-widest z-20 shadow-lg">
                GIẢM 75%
              </div>

              {/* Image Section */}
              <div className="w-full md:w-64 aspect-[3/4] bg-[#FAF9F6] rounded-[56px] overflow-hidden relative flex-shrink-0 shadow-xl border border-gray-100">
                <img
                  src={book.images[0]}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  alt={book.title}
                />
              </div>

              {/* Info Section */}
              <div className="flex-grow flex flex-col justify-between py-4 space-y-8">
                <div className="space-y-4">
                  <div className="text-[10px] font-black text-[#FF6B6B] uppercase tracking-[0.3em]">
                    {book.subjectGroup}
                  </div>
                  <h3 className="text-3xl font-black leading-[1.1] text-[#2D3436] group-hover:text-[#FF6B6B] transition-colors pr-12">
                    {book.title}
                  </h3>
                </div>

                {/* Rental Pack */}
                <div className="bg-[#EBF5FF] p-8 rounded-[48px] border border-[#3498db]/10 space-y-5 relative overflow-hidden">
                   <div className="flex items-center gap-3 text-[#3498db]">
                    <Clock size={20} strokeWidth={3} />
                    <span className="text-[12px] font-black uppercase tracking-widest">GÓI THUÊ SIÊU TỐC</span>
                  </div>
                  <div className="flex justify-between items-center px-2">
                    <div className="text-center">
                      <div className="text-[10px] font-black text-gray-400 uppercase mb-2">2 NGÀY</div>
                      <div className="text-4xl font-black text-[#3498db]">8.9k</div>
                    </div>
                    <div className="w-[1px] h-12 bg-[#3498db]/20"></div>
                    <div className="text-center">
                      <div className="text-[10px] font-black text-gray-400 uppercase mb-2">7 NGÀY</div>
                      <div className="text-4xl font-black text-[#10B981]">14.9k</div>
                    </div>
                  </div>
                </div>

                {/* Buy Button & Price */}
                <div className="flex items-end justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">MUA ĐỨT:</span>
                    <div className="flex items-center gap-4">
                      <span className="text-4xl font-black text-[#2D3436]">{book.price.toLocaleString()}đ</span>
                      <span className="text-sm text-gray-300 line-through font-bold">{book.originalPrice?.toLocaleString()}đ</span>
                    </div>
                  </div>
                  <button className="w-20 h-20 bg-[#2D3436] text-white rounded-full flex items-center justify-center hover:bg-[#FF6B6B] transition-all shadow-2xl shadow-gray-200 hover:scale-110 active:scale-95">
                    <Mail size={32} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlashSale;