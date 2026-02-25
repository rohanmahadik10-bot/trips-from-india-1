
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { getTravelRecommendation } from '../services/geminiService';
import { Persona, TravelRecommendation } from '../types';

const AITravelPlanner: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    persona: 'BUDGET_EXPLORER' as Persona,
    interest: '',
    travelMonth: '',
    groupSize: '2'
  });
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<TravelRecommendation | null>(null);
  const [step, setStep] = useState(1);

  const handleManifest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    
    setLoading(true);
    try {
      const rec = await getTravelRecommendation(formData.persona, formData.interest);
      setRecommendation(rec);
      
      // EmailJS Integration
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            phone: formData.phone,
            persona: formData.persona,
            interest: formData.interest,
            destination: rec.destination,
            vibe: rec.vibeCheck,
            to_email: 'rohanmahadik10@gmail.com'
          },
          publicKey
        );
        console.log("Notification sent via EmailJS");
      }

      // Google Sheets Integration
      const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL;
      if (sheetUrl) {
        try {
          await fetch(sheetUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              timestamp: new Date().toISOString(),
              type: 'AI_PLANNER',
              ...formData,
              destination: rec.destination
            })
          });
          console.log("Data logged to Google Sheets");
        } catch (err) {
          console.error("Google Sheets Error:", err);
        }
      }

      console.log("LEAD CAPTURED for rohanmahadik10@gmail.com:", {
        timestamp: new Date().toISOString(),
        ...formData,
        ai_recommendation: rec.destination
      });
    } catch (err) {
      console.error("Manifestation Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="manifest-section" className="py-48 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 reveal">
        <div className="text-center mb-24">
          <span className="inline-block px-5 py-2 rounded-full border border-white/10 text-[#0ea5e9] text-[10px] font-black uppercase tracking-[0.4em] mb-8">The AI Dream Lab</span>
          <h2 className="text-6xl font-heading font-black text-white mb-10 leading-[0.9] tracking-tighter">Manifest Your Trip.</h2>
          <p className="text-2xl text-slate-400 font-light italic leading-relaxed max-w-2xl mx-auto">
            Our AI engine, powered by Gemini, translates your wanderlust into a tangible reality.
          </p>
        </div>

        <div className="glass p-12 md:p-20 rounded-[80px] soft-shadow relative backdrop-blur-3xl border-white/10">
          {!recommendation ? (
            <form onSubmit={handleManifest} className="space-y-16">
              {step === 1 && (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom duration-1000">
                  <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600">Traveler Name</label>
                      <input 
                        required
                        className="w-full bg-transparent border-b border-slate-700 py-4 font-heading text-2xl text-white outline-none focus:border-[#0ea5e9] transition-all placeholder:text-slate-800"
                        placeholder="Ex: Rohan Mahadik"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600">WhatsApp Direct</label>
                      <input 
                        required
                        type="tel"
                        className="w-full bg-transparent border-b border-slate-700 py-4 font-heading text-2xl text-white outline-none focus:border-[#0ea5e9] transition-all placeholder:text-slate-800"
                        placeholder="+91..."
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <button type="button" onClick={() => setStep(2)} className="w-full py-8 rounded-full btn-premium text-white font-black uppercase tracking-widest text-[11px] active:scale-95 shadow-2xl">Begin Design</button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom duration-1000">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 text-center block">Define the Traveler Persona</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { val: 'BUDGET_EXPLORER', label: 'Smart Explorer' },
                      { val: 'MIDLIFE_COUPLE', label: 'Golden Duo' },
                      { val: 'SENIOR_CITIZEN', label: 'Silver Wanderer' }
                    ].map(p => (
                      <button
                        key={p.val}
                        type="button"
                        onClick={() => setFormData({...formData, persona: p.val as Persona})}
                        className={`p-10 rounded-[40px] border-2 transition-all text-center ${formData.persona === p.val ? 'border-[#0ea5e9] bg-[#0ea5e9]/10 text-[#0ea5e9]' : 'border-white/5 bg-transparent text-slate-500 hover:border-white/10'}`}
                      >
                        <p className="font-heading font-black uppercase text-[10px] tracking-widest">{p.label}</p>
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setStep(1)} className="px-12 py-7 rounded-full glass text-white font-bold uppercase text-[10px] tracking-widest">Back</button>
                    <button type="button" onClick={() => setStep(3)} className="flex-grow py-7 rounded-full btn-premium text-white font-bold uppercase tracking-widest text-[10px]">Next Step</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom duration-1000">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600">The Dream Scene</label>
                    <textarea 
                      required
                      rows={4}
                      className="w-full bg-transparent border border-white/10 rounded-[40px] p-10 font-heading text-xl text-white outline-none focus:border-[#0ea5e9] transition-all resize-none placeholder:text-slate-800"
                      placeholder="I want to see the neon lights of Tokyo and eat authentic sushi in a hidden alley..."
                      value={formData.interest}
                      onChange={e => setFormData({...formData, interest: e.target.value})}
                    />
                  </div>
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setStep(2)} className="px-12 py-7 rounded-full glass text-white font-bold uppercase text-[10px] tracking-widest">Back</button>
                    <button type="submit" disabled={loading} className="flex-grow py-8 rounded-full bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white font-black uppercase tracking-[0.2em] text-[11px] shadow-2xl active:scale-95 disabled:opacity-50">
                      {loading ? 'Manifesting Intelligence...' : 'Finalize Manifestation'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          ) : (
            <div className="animate-in fade-in zoom-in duration-1000 text-center py-10">
               <div className="w-24 h-24 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-12 shadow-2xl shadow-emerald-500/20">
                 <i className="fas fa-check"></i>
               </div>
               <h3 className="text-5xl font-heading font-black text-white mb-6">Manifested.</h3>
               <p className="text-xl text-slate-400 font-light mb-16 italic">Rohan will personally connect with you on WhatsApp shortly.</p>
               
               <div className="p-12 md:p-16 bg-white/5 border border-white/10 rounded-[64px] text-left mb-16 shadow-2xl backdrop-blur-3xl">
                  <div className="flex flex-col md:flex-row justify-between gap-16">
                    <div className="flex-1">
                      <span className="text-[10px] font-black text-[#f97316] uppercase tracking-[0.5em] mb-6 block">Vision Draft</span>
                      <h4 className="text-5xl font-heading font-black text-white mb-6">{recommendation.destination}</h4>
                      <p className="text-2xl font-bold italic text-slate-400 mb-8 leading-tight">"{recommendation.vibeCheck}"</p>
                      <p className="text-lg text-slate-300 font-light leading-relaxed italic">{recommendation.whyItFits}</p>
                    </div>
                    <div className="md:w-72 space-y-6">
                       <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] border-b border-white/5 pb-3 block">Flow Protocol</span>
                       {recommendation.itinerarySummary.map((s, i) => (
                         <div key={i} className="flex gap-5 items-start">
                            <span className="text-[10px] font-black text-[#0ea5e9] w-8 h-8 rounded-full bg-[#0ea5e9]/10 flex items-center justify-center flex-shrink-0">0{i+1}</span>
                            <span className="text-sm font-semibold text-slate-300 pt-1 leading-snug">{s}</span>
                         </div>
                       ))}
                    </div>
                  </div>
               </div>
               
               <button onClick={() => { setRecommendation(null); setStep(1); }} className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 hover:text-white transition-all">Design New Manifestation</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AITravelPlanner;
