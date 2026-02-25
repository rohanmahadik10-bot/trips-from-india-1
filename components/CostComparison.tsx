
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Luxe Weekend', domestic: 85000, international: 62000, desc: 'Goa vs Vietnam' },
  { name: 'Explorer Loop', domestic: 75000, international: 82000, desc: 'Ladakh vs Thailand' },
  { name: 'Heritage Tour', domestic: 120000, international: 125000, desc: 'Rajasthan vs Bali' },
];

const CostComparison: React.FC = () => {
  return (
    <section className="py-32 bg-gray-50 texture-bg border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-8 leading-tight">
              Evidence-Based <br />
              <span className="italic text-accent underline decoration-accent/30 underline-offset-8 decoration-2">Travel Planning.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed font-light">
              We leverage currency dynamics and high-value routing to ensure your international investment yields far greater returns than domestic equivalents.
            </p>
            <div className="grid gap-8">
              {[
                { title: 'Efficiency', text: 'Direct routes optimized for under 5-hour transit times.' },
                { title: 'Leverage', text: 'Strategic booking using regional purchasing power parity.' },
                { title: 'Assurance', text: 'On-ground concierge for safety and medical exigencies.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                   <div className="w-12 h-12 flex-shrink-0 bg-white shadow-sm border border-gray-100 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all rounded-sm">
                      <span className="font-serif italic font-bold">0{i+1}</span>
                   </div>
                   <div>
                      <h4 className="font-bold text-gray-900 uppercase tracking-widest text-xs mb-2">{item.title}</h4>
                      <p className="text-sm text-gray-500 font-light italic">{item.text}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-12 shadow-2xl rounded-sm h-[550px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <i className="fas fa-chart-bar text-9xl"></i>
            </div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-300 mb-12">Capital Efficiency Analysis (₹)</h3>
            <ResponsiveContainer width="100%" height="80%">
              <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#a0aec0', fontSize: 10, fontWeight: 600}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#a0aec0', fontSize: 10, fontWeight: 600}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{background: '#ffffff', border: '1px solid #edf2f7', borderRadius: '0', fontSize: '12px'}}
                />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '40px', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px'}} />
                <Bar dataKey="domestic" name="Domestic Peak" fill="#e2e8f0" barSize={35} />
                <Bar dataKey="international" name="TFI International" fill="#c0a080" barSize={35} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CostComparison;
