
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Apartments from './components/Apartments';
import Locations from './components/Locations';
import Services from './components/Services';
import Testimonial from './components/Testimonial';
import CTA from './components/CTA';
import Footer from './components/Footer';
import RoomDetail from './components/RoomDetail';
import { APARTMENTS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'detail'>('home');
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedRoomId(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const selectedRoom = APARTMENTS.find(a => a.id === selectedRoomId);

  return (
    <div className="bg-white selection:bg-primary/30">
      <Navbar />
      
      {currentView === 'home' ? (
        <>
          <Hero />
          <About />
          <Apartments onSelectRoom={handleSelectRoom} />
          <Locations />
          <Services />
          <Testimonial />
          <CTA />
        </>
      ) : (
        selectedRoom && (
          <RoomDetail room={selectedRoom} onBack={handleBackToHome} />
        )
      )}
      
      <Footer />
    </div>
  );
};

export default App;
