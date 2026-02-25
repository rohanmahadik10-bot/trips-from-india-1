
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const AnalysisSection: React.FC = () => {
  const seniorData = [
    { name: 'Travel Ready', value: 4, color: '#c0a080' },
    { name: 'Hesitant but Wealthy', value: 61, color: '#1a365d' },
    { name: 'Limited Funds', value: 35, color: '#e2e8f0' },
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Market Intelligence</h2>
          <div className="h-1 w-20 bg-accent mx-auto mb-8"></div>
          <p className="text-lg text-gray-500 font-light leading-relaxed italic">
            "At Trips From India, we don't just book tickets; we solve travel psychology."
          </p>
        </div>

        {/* Pillar 1: Smart Luxe */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-40">
          <div className="order-2 lg:order-1">
            <span className="text-accent font-bold tracking-widest text-xs uppercase mb-4 block">Pillar I: Smart Luxe Engine</span>
            <h3 className="text-4xl font-serif font-bold mb-8">Premium Living, Economy Spending</h3>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              There's a common misconception that 'International' equals 'Expensive'. Our analysis shows that a peak-season trip to Goa often exceeds the cost of a luxury Vietnam circuit by 15-20%.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="border-l-2 border-accent pl-6">
                <p className="text-3xl font-serif font-bold text-navy-900">₹38k</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest">Avg. TFI Vietnam Luxe</p>
              </div>
              <div className="border-l-2 border-gray-200 pl-6">
                <p className="text-3xl font-serif font-bold text-gray-400">₹45k+</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest">Peak Goa Weekend</p>
              </div>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <div className="rounded-sm overflow-hidden shadow-2xl relative">
              <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800" alt="Luxe Travel" className="w-full h-[500px] object-cover" />
              <div className="absolute bottom-6 right-6 glass-card p-6 max-w-xs">
                <p className="text-sm font-semibold mb-2">The 'Luxe' Hack</p>
                <p className="text-xs text-gray-500 leading-relaxed italic">"We optimize credit loops and early dynamic routing to secure business-class experiences for our Smart Explorers."</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pillar 2: The Social Connection */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-40">
          <div className="relative">
            <div className="rounded-sm overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&q=80&w=800" alt="Group Connection" className="w-full h-[500px] object-cover" />
            </div>
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl"></div>
          </div>
          <div>
            <span className="text-accent font-bold tracking-widest text-xs uppercase mb-4 block">Pillar II: The Duo Connection</span>
            <h3 className="text-4xl font-serif font-bold mb-8">Breaking the 'Solo Couple' Boredom</h3>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              For couples in their 40s and 50s, the thrill of solo travel can diminish. Our psychology-first approach curates group dynamics that boost joy by 400% through shared discovery.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                  <i className="fas fa-chart-line"></i>
                </div>
                <p className="font-medium text-gray-700">85% increase in trip satisfaction in group settings</p>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                  <i className="fas fa-users"></i>
                </div>
                <p className="font-medium text-gray-700">Average of 4 lifelong friendships per TFI squad</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pillar 3: Silver Care */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-accent font-bold tracking-widest text-xs uppercase mb-4 block">Pillar III: The Untapped Horizon</span>
            <h3 className="text-4xl font-serif font-bold mb-8">Democratizing Luxury for Seniors</h3>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Over 110 million seniors in India have the means but lack the bridge. We provide the logistics, safety, and care needed to turn fears into freedom.
            </p>
            <ul className="list-none space-y-4 mb-8">
                <li className="flex items-center gap-3 text-gray-500"><i className="fas fa-check text-accent"></i> 100% Medical Concierge Support</li>
                <li className="flex items-center gap-3 text-gray-500"><i className="fas fa-check text-accent"></i> Slow-Paced, Curated Itineraries</li>
                <li className="flex items-center gap-3 text-gray-500"><i className="fas fa-check text-accent"></i> Pre-departure Logistics Workshop</li>
            </ul>
          </div>
          <div className="glass-card p-10 flex flex-col items-center">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-10 text-center">Senior Travel Gap Analysis</h4>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={seniorData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {seniorData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6 w-full text-[10px] uppercase font-bold tracking-widest">
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-accent"></div> Only 4% Travel Abroad</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-[#1a365d]"></div> 61% Lack Support</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AnalysisSection;
