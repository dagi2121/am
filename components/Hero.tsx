import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
  language?: 'en' | 'am';
}

const Hero: React.FC<HeroProps> = ({ onShopNow, language = 'en' }) => {
  const t = {
    en: {
        title: "Addis-market",
        subtitle: "PREMIUM E-COMMERCE",
        button: "BUY NOW"
    },
    am: {
        title: "አዲስ-ማርኬት",
        subtitle: "ፕሪሚየም የገበያ ቦታ",
        button: "አሁን ይግዙ"
    }
  };

  const text = t[language];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600 text-white">
      {/* Background Pattern/Image Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2899&auto=format&fit=crop" 
          alt="Premium Products" 
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-orange-600/90 via-orange-500/80 to-amber-400/80"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/10"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 flex flex-col items-center justify-center text-center">
        
        {/* Large Logo Construction matching Header */}
        <div className="mb-8 transform scale-125 sm:scale-150 animate-in fade-in zoom-in duration-700">
           <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-2xl">
              <defs>
                <linearGradient id="heroLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#FFE0B2" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="46" stroke="url(#heroLogoGradient)" strokeWidth="4" />
              <text x="20" y="65" fontFamily="serif" fontSize="45" fontWeight="bold" fill="url(#heroLogoGradient)">A</text>
              <text x="52" y="65" fontFamily="serif" fontSize="45" fontWeight="bold" fill="url(#heroLogoGradient)">M</text>
              <path d="M48 45 L52 45 L54 55 L70 55 L72 45" stroke="url(#heroLogoGradient)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="56" cy="60" r="2" fill="url(#heroLogoGradient)" />
              <circle cx="68" cy="60" r="2" fill="url(#heroLogoGradient)" />
              <path d="M50 20 L52 26 L58 26 L53 30 L55 36 L50 32 L45 36 L47 30 L42 26 L48 26 Z" fill="url(#heroLogoGradient)" />
            </svg>
        </div>

        {/* Text Content */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4 text-white drop-shadow-sm">
          {text.title}
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl font-medium tracking-[0.3em] uppercase text-orange-50 mb-10 opacity-90">
          {text.subtitle}
        </p>
        
        <button 
          onClick={onShopNow}
          className="px-10 py-4 bg-white text-orange-600 hover:bg-orange-50 text-lg font-bold rounded-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] transition-all hover:scale-105 active:scale-95 flex items-center"
        >
          {text.button}
          <ArrowRight className="ml-2 w-5 h-5" />
        </button>

        {/* Decorative Floating Elements */}
        <div className="absolute top-1/2 left-10 w-2 h-2 bg-white rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-1/3 right-20 w-3 h-3 bg-yellow-200 rounded-full opacity-40 animate-bounce delay-700"></div>
        <div className="absolute bottom-20 left-1/4 w-1.5 h-1.5 bg-white rounded-full opacity-50"></div>
      </div>
    </div>
  );
};

export default Hero;