
import React from 'react';

const personas = [
  {
    title: "The Smart Explorer",
    subtitle: "Strategic Global Mobility",
    target: "Millennial & Gen-Z",
    features: ["Value-Engineered Luxury", "Dynamic Itineraries", "Social Communities"],
    img: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "The Golden Duo",
    subtitle: "Curated Group Connections",
    target: "Couples (40s - 50s)",
    features: ["Shared Social Discoveries", "Fine Dining & Culture", "Boutique Group Stays"],
    img: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "The Silver Voyager",
    subtitle: "Dignity-Focused Care",
    target: "Seniors & Pensioners",
    features: ["Concierge Medical Support", "Slow-Paced Exploration", "Door-to-Door Service"],
    img: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=600"
  }
];

interface PersonaCardsProps {
  onAction: (tripType: string) => void;
}

const PersonaCards: React.FC<PersonaCardsProps> = ({ onAction }) => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-serif font-bold text-gray-900 mb-6">Designed for You</h2>
          <div className="h-1 w-20 bg-accent mx-auto mb-8"></div>
          <p className="text-gray-500 font-light italic max-w-2xl mx-auto text-lg leading-relaxed">
            We understand that travel is personal. Select the persona that resonates with your stage of life.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {personas.map((p, idx) => (
            <div key={idx} className="group relative overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 bg-gray-50 hover-lift">
              <div className="h-[450px] relative overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                <div className="absolute bottom-10 left-10 right-10">
                  <p className="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{p.subtitle}</p>
                  <h3 className="text-3xl font-serif font-bold text-white mb-6 italic">{p.title}</h3>
                  <ul className="space-y-3 mb-10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    {p.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-3 text-white/80 text-xs font-light tracking-wide uppercase">
                        <div className="w-1.5 h-1.5 bg-accent"></div> {f}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => onAction(p.title)}
                    className="w-full py-4 bg-white text-gray-900 font-bold uppercase tracking-widest text-[10px] hover:bg-accent hover:text-white transition-all shadow-xl"
                  >
                    Select Journey
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PersonaCards;
