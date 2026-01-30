import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import Mascot from './Mascot';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => (
  <section className="relative pt-16 pb-32 overflow-hidden bg-white">
    <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-24 items-center">
      <div className="space-y-12 relative z-10 text-center lg:text-left">
        <div className="inline-flex items-center gap-3 bg-[#10B981]/10 px-8 py-3 rounded-full mx-auto lg:mx-0 shadow-sm">
          <Sparkles className="text-[#10B981]" size={20} />
          <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#10B981]">Tiên phong hạ tầng tài nguyên tuần hoàn</span>
        </div>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-[#2D3436] leading-[0.95] tracking-tighter">
          Đừng Để <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B5825D] to-[#10B981]">
            Tri Thức
          </span>
          <br /> Bám Bụi.
        </h1>
        <p className="text-2xl text-gray-400 font-bold max-w-xl leading-relaxed italic mx-auto lg:mx-0">
          "Giáo trình cũ của bạn là khởi đầu mới của người khác. Tiết kiệm 90% chi phí ngay hôm nay."
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-8 justify-center lg:justify-start pt-4">
          <button onClick={onStart} className="bg-[#10B981] text-white px-14 py-7 rounded-[32px] font-black text-xl flex items-center gap-3 hover:scale-105 transition-all shadow-3xl shadow-green-100/50">
            Bán sách ngay <ArrowRight size={28} />
          </button>
          <div className="flex -space-x-4">
            {[1,2,3,4,5].map(i => (
              <img key={i} src={`https://i.pravatar.cc/150?u=${i}`} className="w-16 h-16 rounded-full border-4 border-white shadow-xl" alt="user" />
            ))}
            <div className="w-16 h-16 rounded-full border-4 border-white bg-[#2D3436] text-white flex items-center justify-center text-xs font-black">+19k</div>
          </div>
        </div>
      </div>
      <div className="relative group perspective-1000">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-br from-[#10B981]/20 to-transparent rounded-full blur-[120px] -z-10 animate-pulse"></div>
        <div className="relative bg-[#FAF9F6] p-16 md:p-24 rounded-[100px] border border-white shadow-3xl transition-all duration-1000 group-hover:shadow-[#10B981]/10 flex flex-col items-center">
           <div className="w-full aspect-square max-w-sm mx-auto mb-8">
              <Mascot className="w-full h-full" />
           </div>
           <div className="absolute -bottom-10 -right-4 bg-white p-10 rounded-[50px] shadow-3xl border border-gray-50 animate-float">
              <div className="text-[#10B981] font-black text-5xl">19k+</div>
              <div className="text-[12px] font-black text-gray-400 uppercase tracking-widest mt-2">Sách tuần hoàn</div>
           </div>
        </div>
      </div>
    </div>
    <style>{`
      @keyframes float-badge {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-15px); }
      }
      .animate-float { animation: float-badge 3s ease-in-out infinite; }
    `}</style>
  </section>
);

export default Hero;