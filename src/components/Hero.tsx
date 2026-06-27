import React, { useEffect, useState } from 'react';
import { Star, ChevronRight, Clock, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onReserveClick: () => void;
}

export default function Hero({ onReserveClick }: HeroProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      id="experience" 
      className="relative min-h-[90vh] lg:min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0A0A0A] px-6 lg:px-16 pt-36 pb-16 md:pt-44 lg:pt-48 lg:pb-24"
    >
      {/* Luxury Subtle Noise Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-[#0A0A0A] to-[#0A0A0A] z-0" />

      {/* Floating Symmetrical Gold Blur Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] bg-primary/5 pointer-events-none z-0" />

      {/* Grid Container matching reference design */}
      <div className="relative z-10 max-w-7xl w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        
        {/* Left Column: Editorial Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center gap-6 lg:gap-8 text-left animate-fade-in">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="w-8 h-[1px] bg-primary"></span>
              <span className="text-[10px] tracking-[0.5em] text-primary uppercase font-medium">Awarded Three Michelin Stars</span>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-light leading-[0.95] text-on-surface -ml-1">
              Symphony <br/>
              <span className="italic font-light text-primary">of the</span> <br/>
              Lumière
            </h1>
          </div>
          
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-on-surface/70 font-light">
            An immersive multi-sensory journey through seasonal landscapes, interpreted by Chef Julian Thorne. We celebrate the raw, natural elegance of our curated earth and oceans.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 py-2">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest text-on-surface/40 mb-1">Tasting Menu</span>
              <span className="text-base sm:text-lg font-serif text-on-surface">Autumn Equinox &bull; Season VIII</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest text-on-surface/40 mb-1">Chef de Cuisine</span>
              <span className="text-base sm:text-lg font-serif text-on-surface">Julian Thorne</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-2">
            <button 
              onClick={onReserveClick}
              className="px-8 py-3.5 border border-primary text-primary hover:bg-primary hover:text-surface text-[10px] tracking-[0.3em] uppercase transition-all duration-300 active:scale-95 font-sans font-medium"
            >
              Book a Table
            </button>
            <div className="flex items-center gap-2 text-[10px] text-on-surface/50 tracking-wider">
              <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Next seating tonight at 8:30 PM &bull; Reservations Required</span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Showcase Frame */}
        <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end animate-fade-in">
          
          {/* Main Arched Frame (Simulated Image) */}
          <div className="w-full max-w-[420px] lg:max-w-full h-[450px] sm:h-[540px] rounded-t-[200px] rounded-b-lg border border-white/10 relative overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0A0A0A] shadow-2xl group">
            {/* Visual Backplate Image (Parallax plated masterpiece) */}
            <img 
              className="w-full h-full object-cover opacity-60 transition-transform duration-[6s] group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRn-QK-QQqCSNrTLPw6bT-lJzyon-L_Onfripm36EgVLTwIH1Y4FK70DVLvnj27KxBgEOECQwB02PN7Ccn_Bks34LWEyt83cGxNG6IMDxQ6nMSCtbso9iq_va2IgMlNdyCMicJLx5QMSJ2C08kh50tutpwTxa8t_p19uEZ-eBcIYriUwP-zGqrqE5r6oSYMyxSaHHKSiV8-t_oUasroeHOkBL2GLQeuB2RqPogQeFqL-o3S9xXZR4CPmCKzyTTdKYCG2JsxohHNU0" 
              alt="L'Océan d'Or Signature Plate"
            />
            <div className="absolute inset-0 bg-[#161616]/30 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Floating Detail Card on top of Image frame */}
            <div className="absolute bottom-6 right-6 sm:bottom-12 sm:right-12 bg-[#0A0A0A]/85 backdrop-blur-md border border-white/10 p-5 sm:p-6 w-48 sm:w-56 text-left">
              <div className="text-[8px] tracking-widest uppercase text-primary mb-1 font-mono">Featured Dish</div>
              <div className="text-xs sm:text-sm font-serif italic text-on-surface mb-3 leading-snug">L'Océan d'Or &bull; Diver Scallop</div>
              <div className="h-[1px] w-full bg-white/10 mb-3"></div>
              <p className="text-[10px] text-on-surface/60 font-light mb-4 italic leading-relaxed">Diver scallop on warm saffron emulsion &amp; gold flakes.</p>
              <button 
                onClick={onReserveClick}
                className="text-[9px] tracking-widest uppercase text-primary flex items-center gap-2 group/btn hover:text-white transition-colors"
              >
                Reserve Tasting <span className="transition-transform group-hover/btn:translate-x-1">&rarr;</span>
              </button>
            </div>
          </div>
          
          {/* Side Accents Rotating Text */}
          <div className="absolute -left-12 lg:-left-16 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] rotate-180 hidden sm:flex items-center gap-4 opacity-30 select-none pointer-events-none">
            <span className="text-[9px] tracking-[0.8em] uppercase text-on-surface">Reservations Strictly Required</span>
            <div className="w-[1px] h-24 bg-white/20"></div>
          </div>
        </div>

      </div>

      {/* Decorative text watermark behind layout */}
      <div className="absolute -bottom-12 -left-12 text-[14vw] font-serif text-white/[0.01] select-none pointer-events-none leading-none z-0">
        MCMLXXXVI
      </div>
    </section>
  );
}
