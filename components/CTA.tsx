
import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="py-32 bg-accent relative">
      {/* Decorative skewed element in background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary -skew-x-12 opacity-10 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-serif text-secondary mb-10 leading-tight">
          Réservez votre séjour dès aujourd'hui
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-lg leading-relaxed">
          Offrez-vous le luxe et le confort que vous méritez. Que ce soit pour le travail ou la détente, VCA – Hôtel 8 Janvier est votre foyer loin de chez vous.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button className="bg-primary hover:bg-primary/90 text-white px-12 py-5 rounded-sm text-sm font-bold shadow-2xl shadow-primary/40 transition-all hover:scale-105">
            Vérifier les disponibilités
          </button>
          <button className="border-2 border-primary text-primary px-12 py-5 rounded-sm text-sm font-bold hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-3 group">
            <span className="text-lg">📞</span>
            Nous appeler
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
