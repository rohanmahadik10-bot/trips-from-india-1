
import React, { useState } from 'react';

const segments = [
  {
    id: 'millennials',
    title: "Millennials / Gen-Z",
    target: "Smart Explorers",
    desc: "Budget global trips for first-time explorers who value freedom, digital connection, and authentic street culture.",
    analysis: "Millennials and Gen-Z still feel international travel is expensive... but can be as affordable as a Goa trip when booked smartly... and most of the times much cheaper than an Andaman or a Ladakh trip.",
    analytics: [
      { name: 'Cost vs Goa', value: 85 },
      { name: 'Growth', value: 120 },
      { name: 'Social Value', value: 95 }
    ],
    stats: { users: 'Vibrant', savings: '40%', satisfaction: '100%' },
    img: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=800&auto=format&fit=crop",
    color: "from-blue-500/10 to-transparent"
  },
  {
    id: 'couples',
    title: "Couples",
    target: "Golden Duo (40-55 Age Group)",
    desc: "Special group tours for couples from 40 to 55 age group. We also welcome young couples seeking meaningful shared connections.",
    analysis: "Most couples feel alone to travel as a single couple... and hence avoid long trips. Our group tours provide the perfect balance of privacy and community.",
    analytics: [
      { name: 'Privacy', value: 90 },
      { name: 'Community', value: 75 },
      { name: 'Repeat Rate', value: 88 }
    ],
    stats: { users: 'Soulmates', savings: '30%', satisfaction: '100%' },
    img: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&auto=format&fit=crop",
    color: "from-orange-500/10 to-transparent"
  },
  {
    id: 'seniors',
    title: "Silver Wanderers",
    target: "Senior Citizens",
    desc: "Comfort-first group travel. Language assistance, medical concierge, and gentle-paced itineraries for peace of mind.",
    analysis: "Most Sr Citizens don't travel... even if they have enough money or even earn through pensions.. etc... no one is there to take them for vacations... so for them, we provide a safe, dignified, and joyous travel experience.",
    analytics: [
      { name: 'Safety', value: 100 },
      { name: 'Comfort', value: 95 },
      { name: 'Ease', value: 92 }
    ],
    stats: { users: 'Golden', savings: '25%', satisfaction: '100%' },
    img: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800&auto=format&fit=crop",
    color: "from-emerald-500/10 to-transparent"
  }
];

const SegmentCards: React.FC = () => {
  const [selectedSegment, setSelectedSegment] = useState<typeof segments[0] | null>(null);

  return (
    <section className="pt-40 pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24 reveal text-center max-w-3xl mx-auto">
          <h2 className="text-5xl font-heading font-black text-white mb-6">Designed for Every Story.</h2>
          <div className="h-1 w-20 bg-[#f97316] mx-auto mb-10"></div>
          <p className="text-xl text-slate-400 font-light leading-relaxed">
            International travel is no longer 'one size fits all'. We craft bespoke segments that resonate with your specific life stage.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {segments.map((s, i) => (
            <div key={i} className={`reveal hover-lift group relative h-[600px] rounded-[48px] overflow-hidden border border-white/10 flex flex-col justify-end p-10 bg-gradient-to-b ${s.color}`}>
              <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 -z-10 opacity-60 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent"></div>
              
              <div className="relative z-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#0ea5e9] mb-4">{s.target}</p>
                <h3 className="text-3xl font-heading font-extrabold text-white mb-6">{s.title}</h3>
                <p className="text-slate-300 font-light leading-relaxed mb-10 text-lg">{s.desc}</p>
                
                <button 
                  onClick={() => setSelectedSegment(s)}
                  className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-white group/btn"
                >
                  Explore Style
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-all group-hover/btn:bg-white group-hover/btn:text-navy-deep group-hover/btn:translate-x-2">
                    <i className="fas fa-arrow-right"></i>
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Analysis Modal */}
      {selectedSegment && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#020617]/95 backdrop-blur-2xl" onClick={() => setSelectedSegment(null)}></div>
          <div className="relative glass max-w-lg w-full rounded-[48px] p-8 md:p-12 border-white/10 animate-in zoom-in duration-500 overflow-hidden">
            <button 
              onClick={() => setSelectedSegment(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white hover:text-navy-deep transition-all z-20"
            >
              <i className="fas fa-times"></i>
            </button>
            
            <div className="relative z-10">
              <span className="text-[8px] font-black text-[#f97316] uppercase tracking-[0.5em] mb-6 block">Segment Analysis</span>
              <h3 className="text-3xl md:text-4xl font-heading font-black text-white mb-8 leading-tight">{selectedSegment.title}</h3>
              
              <div className="p-6 md:p-8 bg-white/5 rounded-[32px] border border-white/10 mb-8">
                <p className="text-lg md:text-xl font-light text-slate-300 leading-relaxed italic">
                  "{selectedSegment.analysis}"
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 md:gap-4 mb-10">
                <div className="text-center p-3 md:p-4 rounded-[24px] bg-white/5 border border-white/5 flex flex-col justify-center min-h-[80px]">
                  <p className="text-base md:text-lg font-black text-white truncate px-1">{selectedSegment.stats.users}</p>
                  <p className="text-[7px] md:text-[8px] uppercase tracking-widest text-slate-500 font-bold">Hearts</p>
                </div>
                <div className="text-center p-3 md:p-4 rounded-[24px] bg-white/5 border border-white/5 flex flex-col justify-center min-h-[80px]">
                  <p className="text-base md:text-lg font-black text-[#0ea5e9]">{selectedSegment.stats.savings}</p>
                  <p className="text-[7px] md:text-[8px] uppercase tracking-widest text-slate-500 font-bold">Savings</p>
                </div>
                <div className="text-center p-3 md:p-4 rounded-[24px] bg-white/5 border border-white/5 flex flex-col justify-center min-h-[80px]">
                  <p className="text-base md:text-lg font-black text-[#f97316]">{selectedSegment.stats.satisfaction}</p>
                  <p className="text-[7px] md:text-[8px] uppercase tracking-widest text-slate-500 font-bold">Happy</p>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  setSelectedSegment(null);
                  document.getElementById('manifest')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-5 rounded-full btn-premium text-white font-black uppercase tracking-widest text-[10px] shadow-2xl active:scale-95"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SegmentCards;
