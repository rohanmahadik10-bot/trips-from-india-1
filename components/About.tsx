
import React from 'react';

const About: React.FC = () => {
  return (
    <div id="about-section" className="pt-40 pb-40 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 reveal">
        <span className="inline-block px-5 py-2 rounded-full border border-[#f97316]/20 text-[#f97316] text-[10px] font-black uppercase tracking-[0.4em] mb-12">Our Philosophy</span>
        <h2 className="text-6xl md:text-8xl font-heading font-black text-white mb-16 leading-[0.9] tracking-tighter">
          The Myth of the <br />
          <span className="text-gradient italic font-serif font-normal italic">Expensive Horizon.</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-20 items-start">
          <div className="space-y-10 text-xl text-slate-400 font-light leading-relaxed">
            <p>
              For decades, the Indian middle class has been conditioned to believe that 'International' is reserved for the elite. We are here to dismantle that narrative.
            </p>
            <p>
              By optimizing airline routing, leveraging currency dynamics, and curating local experiences that don't rely on 'tourist traps', we provide global travel for less than the cost of a luxury weekend in Goa.
            </p>
          </div>
          <div className="space-y-12">
             <div className="glass p-10 rounded-[40px] border-white/5">
                <h4 className="text-4xl font-black text-white mb-4 italic">Smart Luxe</h4>
                <p className="text-sm text-slate-500 font-medium">Premium living, economy spending. We prove that smart planning beats big spending every single time.</p>
             </div>
             <div className="glass p-10 rounded-[40px] border-white/5">
                <h4 className="text-4xl font-black text-white mb-4 italic">Safety First</h4>
                <p className="text-sm text-slate-500 font-medium">24/7 concierge and language assistance for our Silver Wanderers ensures every senior travels with dignity.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
