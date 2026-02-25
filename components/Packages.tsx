
import React, { useState } from 'react';

const regions = ["ALL", "ASIA", "EUROPE", "AMERICAS", "AFRICA"];

const packageData = [
  // ASIA
  { cat: "ASIA", title: "Singapore & Malaysia", duration: "5 Days", img: "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=800&auto=format&fit=crop", desc: "The Merlion city meets the high-energy pulse of Kuala Lumpur." },
  { cat: "ASIA", title: "Phuket - Krabi - Bangkok", duration: "7 Days", img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop", desc: "Island hopping in paradise followed by the electric energy of Bangkok." },
  { cat: "ASIA", title: "Bali Soul Retreat", duration: "5 Days", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop", desc: "Private Ubud villas, jungle terraces, and sunset beach escapes." },
  { cat: "ASIA", title: "Vietnam Heritage", duration: "6 Days", img: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800&auto=format&fit=crop", desc: "Emerald cruise in Ha Long Bay and the electric lanes of Hanoi." },
  { cat: "ASIA", title: "Japan & Korea Loop", duration: "10 Days", img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop", desc: "Neon-lit Tokyo meets the heritage shrines of Seoul and Kyoto." },

  // EUROPE
  { cat: "EUROPE", title: "Paris - Brussels - Amsterdam", duration: "8 Days", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop", desc: "The Eiffel Tower, Belgian chocolates, and the historic canals of Amsterdam." },
  { cat: "EUROPE", title: "The Italian Dream", duration: "8 Days", img: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=800&auto=format&fit=crop", desc: "The Colosseum, Renaissance Florence, and the canals of Venice." },
  { cat: "EUROPE", title: "Swiss Alp Serenity", duration: "9 Days", img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80", desc: "Pristine mountain peaks and the high-speed scenic rail journeys." },
  { cat: "EUROPE", title: "Imperial Europe", duration: "8 Days", img: "https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=800&q=80", desc: "Prague's fairy-tale castle and the imperial grandest of Vienna." },
  { cat: "EUROPE", title: "Iberian Explorer", duration: "9 Days", img: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=800&auto=format&fit=crop", desc: "The vibrant nights of Madrid and the soulful coast of Lisbon." },

  // AMERICAS
  { cat: "AMERICAS", title: "NYC & Niagara", duration: "12 Days", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800&auto=format&fit=crop", desc: "Manhattan skyscrapers to the thunder of the great waterfalls." },

  // AFRICA
  { cat: "AFRICA", title: "The Wild Safari", duration: "6 Days", img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80", desc: "Chasing the Big Five across the golden Masai Mara plains." }
];

interface PackagesProps {
  onEnquire: (trip: string) => void;
}

const Packages: React.FC<PackagesProps> = ({ onEnquire }) => {
  const [filter, setFilter] = useState("ALL");
  const filtered = filter === "ALL" ? packageData : packageData.filter(p => p.cat === filter);

  return (
    <section id="packages-section" className="pt-10 pb-40 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-24 reveal">
          <div className="max-w-2xl">
            <h2 className="text-6xl font-heading font-black text-white mb-8">Curated <span className="text-[#0ea5e9]">Catalog.</span></h2>
            <p className="text-xl text-slate-400 font-light leading-relaxed italic">Crafted journeys that redefine value. Pure wanderlust, without the luxury markup.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {regions.map(r => (
              <button
                key={r}
                onClick={() => setFilter(r)}
                className={`px-8 py-3.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 ${filter === r ? 'bg-[#0ea5e9] text-white shadow-2xl shadow-blue-500/20' : 'glass text-slate-400 hover:text-white'}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filtered.map((pkg, i) => (
            <div key={i} className="reveal hover-lift group glass rounded-[48px] overflow-hidden flex flex-col border-white/5">
              <div className="h-80 relative overflow-hidden">
                <img src={pkg.img} alt={pkg.title} referrerPolicy="no-referrer" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute top-8 left-8">
                  <div className="bg-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-[#020617] shadow-lg">{pkg.duration}</div>
                </div>
              </div>
              <div className="p-12 flex flex-col flex-grow">
                <span className="text-[10px] font-bold text-[#f97316] uppercase tracking-[0.4em] mb-4 block">{pkg.cat}</span>
                <h4 className="text-3xl font-heading font-extrabold text-white mb-6 group-hover:text-[#0ea5e9] transition-colors">{pkg.title}</h4>
                <p className="text-slate-400 font-light leading-relaxed mb-12 flex-grow text-lg italic">{pkg.desc}</p>
                <button 
                  onClick={() => onEnquire(pkg.title)}
                  className="w-full py-6 rounded-full bg-[#0ea5e9] text-white font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-white hover:text-[#020617] transition-all shadow-xl active:scale-95"
                >
                  Request Itinerary
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
