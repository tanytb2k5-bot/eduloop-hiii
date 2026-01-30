
import React from 'react';
import { MascotMood } from '../types';

interface MascotProps {
  className?: string;
  mood?: MascotMood;
}

// Mascot component representing the EduLoop book character
const Mascot: React.FC<MascotProps> = ({ className = "", mood = "happy" }) => {
  return (
    <div className={`relative flex items-center justify-center group ${className}`}>
      <style>{`
        @keyframes mascot-bounce-main {
          0%, 100% { transform: translateY(0) scale(1, 1); }
          30% { transform: translateY(6px) scale(1.15, 0.85); }
          50% { transform: translateY(-45px) scale(0.9, 1.15); }
          80% { transform: translateY(0) scale(1.05, 0.95); }
        }
        @keyframes shadow-scale-main {
          0%, 30%, 100% { transform: scale(1); opacity: 0.15; }
          50% { transform: scale(0.5); opacity: 0.05; }
        }
        @keyframes hand-wave-main {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-30deg); }
        }
        .animate-mascot-jump { 
          animation: mascot-bounce-main 2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite; 
        }
        .animate-mascot-shadow { 
          animation: shadow-scale-main 2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite; 
        }
        .animate-mascot-wave { 
          transform-origin: 40px 140px; 
          animation: hand-wave-main 1.2s ease-in-out infinite; 
        }
      `}</style>

      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <svg viewBox="0 0 200 240" className="w-full h-full animate-mascot-jump drop-shadow-2xl">
          {/* Graduation Cap */}
          <path d="M40 50 L100 20 L160 50 L100 80 Z" fill="#2D3436" />
          <path d="M65 55 L65 85 C65 85 80 95 100 95 C120 95 135 85 135 85 L135 55" fill="#3D4446" />
          <line x1="160" y1="50" x2="160" y2="100" stroke="#FFD93D" strokeWidth="3" />
          <circle cx="160" cy="105" r="5" fill="#FFD93D" />

          {/* Book Body (Màu nâu đặc trưng) */}
          <rect x="50" y="80" width="105" height="135" rx="14" fill="#B5825D" />
          <rect x="145" y="88" width="10" height="120" rx="2" fill="#F3E5AB" opacity="0.5" />
          <rect x="55" y="80" width="6" height="135" fill="#A4714C" rx="2" />
          
          {/* Recycle Symbol */}
          <g transform="translate(102, 165) scale(0.6)" opacity="0.6">
            <path d="M-20,0 A20,20 0 1,1 12,-16" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" />
            <path d="M20,0 A20,20 0 1,1 -12,16" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" />
            <polygon points="12,-16 4,-10 16,-6" fill="white" />
            <polygon points="-12,16 -4,10 -16,6" fill="white" />
          </g>

          {/* Face */}
          <circle cx="82" cy="125" r="7" fill="#2D3436" />
          <circle cx="122" cy="125" r="7" fill="#2D3436" />
          <circle cx="79" cy="123" r="2.5" fill="white" />
          <circle cx="119" cy="123" r="2.5" fill="white" />
          
          {/* Mouth (Cười hở răng trắng như ảnh mẫu) */}
          {/* Fix: Adjust mouth based on mood prop */}
          {mood === 'thinking' ? (
            <path d="M90 155 Q102 155 114 155" fill="none" stroke="#2D3436" strokeWidth="2.5" strokeLinecap="round" />
          ) : (
            <>
              <path d="M85 145 Q102 165 119 145 Z" fill="white" stroke="#2D3436" strokeWidth="2.5" />
              <line x1="85" y1="145" x2="119" y2="145" stroke="#2D3436" strokeWidth="2.5" strokeLinecap="round" />
            </>
          )}
          
          {/* Waving Hand */}
          <g className="animate-mascot-wave">
             <path d="M50 145 Q25 135 20 115" fill="none" stroke="#2D3436" strokeWidth="5" strokeLinecap="round" />
             <path d="M15 115 Q12 105 20 100 Q28 105 25 115" fill="#2D3436" />
          </g>
          
          {/* Right Hand */}
          <path d="M155 160 Q180 170 185 195" fill="none" stroke="#2D3436" strokeWidth="5" strokeLinecap="round" />
          <path d="M180 195 Q178 205 185 208 Q192 205 190 195" fill="#2D3436" />

          {/* Legs */}
          <line x1="85" y1="215" x2="85" y2="238" stroke="#2D3436" strokeWidth="6" strokeLinecap="round" />
          <line x1="119" y1="215" x2="119" y2="238" stroke="#2D3436" strokeWidth="6" strokeLinecap="round" />
          <rect x="75" y="234" width="22" height="8" rx="4" fill="#2D3436" />
          <rect x="109" y="234" width="22" height="8" rx="4" fill="#2D3436" />
        </svg>

        {/* Shadow */}
        <div className="absolute -bottom-6 w-1/3 h-2 bg-black/10 rounded-full blur-md animate-mascot-shadow"></div>
      </div>
    </div>
  );
};

export default Mascot;
