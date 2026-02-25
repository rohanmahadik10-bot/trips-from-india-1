
import React, { useEffect, useState } from 'react';

interface HeroProps {
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-24 md:py-0">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-center bg-cover"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1543349689-9a4d426bee8e?q=80&w=2000&auto=format&fit=crop")',
            backgroundPosition: 'center 30%'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/40 via-transparent to-[#020617]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center reveal active pt-8 md:pt-40">
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-heading font-black text-white leading-[0.9] mb-8 tracking-tighter">
          Beyond <br />
          <span className="text-gradient font-serif italic font-normal">Boundaries.</span>
        </h1>
        
        <p className="text-base md:text-2xl text-slate-300 font-light leading-relaxed max-w-3xl mx-auto mb-10 md:mb-14 px-4">
          Unmasking the belief that the world is inaccessible. We craft international experiences that cost less than your local weekend away.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mb-12 md:mb-48">
          <button 
            onClick={() => document.getElementById('manifest')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto btn-premium px-10 md:px-12 py-4 md:py-5 rounded-full text-white font-bold uppercase tracking-widest text-[10px] md:text-[11px] shadow-2xl"
          >
            Manifest My Trip
          </button>
          <button 
            onClick={onExplore}
            className="w-full sm:w-auto px-10 md:px-12 py-4 md:py-5 rounded-full glass hover:bg-white/10 text-white font-bold uppercase tracking-widest text-[10px] md:text-[11px] transition-all"
          >
            Explore Catalog
          </button>
        </div>
      </div>

      {/* Trust Stats Bar - Responsive positioning */}
      <div className="md:absolute md:bottom-12 w-full flex justify-center px-4 md:px-6 z-10">
        <div className="glass px-4 md:px-6 py-2 md:py-3 rounded-[24px] md:rounded-[28px] flex flex-row justify-center items-center gap-4 md:gap-8 border-white/10 w-full max-w-[340px] md:max-w-none">
            <div className="text-center flex-1">
                <p className="text-lg md:text-xl font-black text-white">0%</p>
                <p className="text-[7px] md:text-[8px] uppercase tracking-widest text-slate-500 font-bold leading-none mt-1">Hidden Rates</p>
            </div>
            <div className="w-px h-5 md:h-7 bg-white/10"></div>
            <div className="text-center flex-1">
                <p className="text-lg md:text-xl font-black text-white">Expert</p>
                <p className="text-[7px] md:text-[8px] uppercase tracking-widest text-slate-500 font-bold leading-none mt-1">Concierge</p>
            </div>
            <div className="w-px h-5 md:h-7 bg-white/10"></div>
            <div className="text-center flex-1">
                <p className="text-lg md:text-xl font-black text-white">100+</p>
                <p className="text-[7px] md:text-[8px] uppercase tracking-widest text-slate-500 font-bold leading-none mt-1">Trips</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
