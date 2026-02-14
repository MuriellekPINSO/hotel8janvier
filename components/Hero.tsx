
import React from 'react';
import hotelImage from '../assets/hotel.jpg';

const Hero: React.FC = () => {
  return (
    <section id="accueil" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={hotelImage}
          alt="Luxury Hotel Lobby"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <p className="text-white/80 uppercase tracking-[0.3em] text-xs font-bold mb-6">
          L'excellence au cœur du Bénin
        </p>
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight">
          Votre confort, notre priorité.
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Découvrez l'excellence hôtelière à Cotonou, Porto-Novo et Ekpè. Un séjour alliant luxe moderne et hospitalité béninoise authentique.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-sm text-sm font-bold shadow-xl transition-all hover:scale-105">
            Réserver maintenant
          </button>
          <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-sm text-sm font-bold hover:bg-white/20 transition-all">
            Explorer nos chambres
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
