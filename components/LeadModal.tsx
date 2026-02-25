
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

interface LeadModalProps {
  tripName: string;
  onClose: () => void;
}

const LeadModal: React.FC<LeadModalProps> = ({ tripName, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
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
            trip_name: tripName,
            to_email: 'rohanmahadik10@gmail.com'
          },
          publicKey
        );
      }

      // Google Sheets Integration
      const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL;
      if (sheetUrl) {
        await fetch(sheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            timestamp: new Date().toISOString(),
            type: 'PACKAGE_ENQUIRY',
            tripName,
            ...formData
          })
        });
      }

      console.log(`Lead for ${tripName} captured:`, formData);
      setSubmitted(true);
      setTimeout(() => {
          onClose();
      }, 4000);
    } catch (err) {
      console.error("Lead Submission Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      <div className="bg-white p-8 md:p-12 max-w-lg w-full relative shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)] border border-gray-100 rounded-sm">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors"
        >
          <i className="fas fa-times text-xl font-light"></i>
        </button>

        {!submitted ? (
          <>
            <div className="mb-8">
              <span className="text-accent font-bold tracking-[0.3em] uppercase text-[9px] block mb-3">Consultation Request</span>
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4 italic">{tripName}</h2>
              <p className="text-xs font-light text-gray-500 italic leading-relaxed">
                Connect with Rohan personally (9004103838) to refine your itinerary and ensure every detail aligns with your vision.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[9px] font-bold uppercase tracking-widest mb-2 text-gray-400">Full Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-gray-50 border-b border-gray-200 p-3 text-gray-900 outline-none focus:border-accent transition-all font-light text-sm"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest mb-2 text-gray-400">WhatsApp</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="+91..."
                    className="w-full bg-gray-50 border-b border-gray-200 p-3 text-gray-900 outline-none focus:border-accent transition-all font-light text-sm"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest mb-2 text-gray-400">Email</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-gray-50 border-b border-gray-200 p-3 text-gray-900 outline-none focus:border-accent transition-all font-light text-sm"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gray-900 text-white font-bold text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-accent transition-all duration-300 mt-2 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Send Request'}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-12 animate-fade-in">
            <div className="w-16 h-16 bg-accent text-white flex items-center justify-center text-3xl mx-auto mb-8 shadow-lg">
              <i className="fas fa-check"></i>
            </div>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4 italic">Request Submitted</h2>
            <p className="text-xs font-light text-gray-500 leading-relaxed italic">
              Our travel architect will contact you shortly via WhatsApp.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadModal;
