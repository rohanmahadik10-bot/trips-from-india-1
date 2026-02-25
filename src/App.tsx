
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SegmentCards from './components/SegmentCards';
import AITravelPlanner from './components/AITravelPlanner';
import Packages from './components/Packages';
import About from './components/About';
import Footer from './components/Footer';
import LeadModal from './components/LeadModal';

const App: React.FC = () => {
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState('');

  const openLeadForm = (tripTitle?: string) => {
    setSelectedTrip(tripTitle || 'General Inquiry');
    setIsLeadModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#0ea5e9] selection:text-white relative">
      <Navbar setView={() => {}} currentView="home" />
      {/* Global Background Photo */}
      <div className="fixed inset-0 -z-20 opacity-10 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1503917988258-f87a78e3c995?q=80&w=2000&auto=format&fit=crop" 
          alt="Background" 
          className="w-full h-full object-cover grayscale"
        />
      </div>
      
      <main className="flex-grow">
        <div className="animate-in fade-in duration-1000">
          <Hero onExplore={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })} />
          <SegmentCards />
          <section id="catalog">
            <Packages onEnquire={openLeadForm} />
          </section>
          <section id="about">
            <About />
          </section>
          <section id="manifest">
            <AITravelPlanner />
          </section>
        </div>
      </main>
      <Footer setView={() => {}} />
      
      {isLeadModalOpen && (
        <LeadModal 
          tripName={selectedTrip} 
          onClose={() => setIsLeadModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;
