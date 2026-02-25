
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  setView: (view: string) => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-[#020617]/90 backdrop-blur-2xl py-3 md:py-4 border-b border-white/5' : 'bg-[#020617]/20 backdrop-blur-md py-4 md:py-8'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 md:gap-4 group"
        >
          <div className="w-10 h-10 md:w-16 md:h-16 rounded-full bg-white p-0.5 shadow-2xl group-hover:scale-110 transition-all duration-500 relative">
            <div className="w-full h-full rounded-full overflow-hidden relative flex items-center justify-center">
               {/* Globe with Flag Colors */}
               <div className="absolute inset-0 flex flex-col">
                 <div className="h-1/3 bg-[#f97316]"></div>
                 <div className="h-1/3 bg-white"></div>
                 <div className="h-1/3 bg-[#16a34a]"></div>
               </div>
               {/* Glass Overlay */}
               <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-black/20 backdrop-blur-[1px]"></div>
               {/* TFI Text */}
               <div className="relative z-10 flex flex-col items-center justify-center">
                 <span className="text-[10px] md:text-[14px] font-black text-[#020617] tracking-tighter leading-none drop-shadow-sm">TFI</span>
               </div>
               {/* Circling Plane */}
               <div className="absolute inset-0 animate-[spin_8s_linear_infinite]">
                 <div className="absolute -top-1 left-1/2 -translate-x-1/2 text-[#0ea5e9] text-[6px] md:text-[10px]">
                   <i className="fas fa-plane"></i>
                 </div>
               </div>
            </div>
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="text-sm md:text-xl font-extrabold tracking-tighter uppercase text-white">Trips From</span>
            <span className="text-sm md:text-xl font-black text-[#f97316] italic leading-none">India.</span>
          </div>
        </button>
        
        <div className="hidden lg:flex items-center space-x-12">
          {[
            { id: 'catalog', label: 'Curated Itineraries' },
            { id: 'about', label: 'Our Philosophy' },
            { id: 'manifest', label: 'Contact Us' }
          ].map(item => (
            <button 
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-[10px] font-bold uppercase tracking-[0.3em] transition-all relative group text-slate-400 hover:text-white"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0ea5e9] transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
        </div>

        <button 
          onClick={() => scrollToSection('manifest')}
          className="px-4 md:px-8 py-2 md:py-3 rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-widest bg-[#0ea5e9] text-white hover:bg-white hover:text-[#020617] transition-all shadow-xl active:scale-95"
        >
          Manifest Trip
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
