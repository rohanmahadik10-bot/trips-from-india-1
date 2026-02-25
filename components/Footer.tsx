
import React from 'react';

interface FooterProps {
  setView: (view: string) => void;
}

const Footer: React.FC<FooterProps> = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#020617] pt-48 pb-20 text-slate-500 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-20 mb-32">
          <div className="col-span-2">
            <div className="flex flex-col items-start leading-tight mb-12">
              <span className="text-3xl font-black tracking-tighter uppercase text-white">Trips From</span>
              <span className="text-3xl font-black text-[#f97316] italic leading-none">India.</span>
            </div>
            <p className="text-lg font-light text-slate-500 max-w-sm mb-16 leading-relaxed italic">
              Empowering the modern Indian household to conquer global horizons with dignity, security, and world-class care.
            </p>
            <div className="flex flex-col sm:flex-row gap-12">
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700">Direct Connect</p>
                <a href="tel:9004103838" className="text-white font-black tracking-tighter hover:text-[#0ea5e9] transition-all text-2xl">9004103838</a>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700">Founder Channel</p>
                <a href="mailto:rohanmahadik10@gmail.com" className="text-slate-400 font-medium hover:text-white transition-all text-sm">rohanmahadik10@gmail.com</a>
              </div>
            </div>
          </div>
          
          <div>
            <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-white mb-10">Network</h5>
            <ul className="space-y-5 text-[11px] font-black uppercase tracking-[0.2em] flex flex-col items-start">
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors text-left">Frontier</button></li>
              <li><button onClick={() => scrollToSection('catalog')} className="hover:text-white transition-colors text-left">Curated Itineraries</button></li>
              <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors text-left">Our Philosophy</button></li>
              <li><button onClick={() => scrollToSection('manifest')} className="hover:text-white transition-colors text-left">Contact Us</button></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-white mb-10">Styles</h5>
            <ul className="space-y-5 text-[11px] font-black uppercase tracking-[0.2em] flex flex-col items-start">
              <li><button className="hover:text-white text-left">Smart Explorers</button></li>
              <li><button className="hover:text-white text-left">Golden Duo</button></li>
              <li><button className="hover:text-white text-left">Silver Wanderers</button></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-white mb-10">Signal</h5>
            <div className="flex gap-4">
              {['instagram', 'whatsapp', 'linkedin-in'].map(icon => (
                <a key={icon} href="#" className="w-12 h-12 rounded-2xl glass border-white/10 flex items-center justify-center text-slate-400 hover:bg-[#0ea5e9] hover:text-white hover:border-[#0ea5e9] transition-all">
                  <i className={`fab fa-${icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-10 text-[11px] font-black text-slate-700 uppercase tracking-[0.4em]">
          <p>© 2026 TRIPS FROM INDIA. NO BOUNDARIES.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
