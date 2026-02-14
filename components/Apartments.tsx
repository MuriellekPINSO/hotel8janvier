
import React from 'react';
import { APARTMENTS } from '../constants';

interface ApartmentsProps {
  onSelectRoom: (roomId: string) => void;
}

const Apartments: React.FC<ApartmentsProps> = ({ onSelectRoom }) => {
  return (
    <section id="nos-appartements" className="py-24 bg-accent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">Nos Suites de Luxe</span>
          <h2 className="text-4xl md:text-5xl font-serif text-secondary">Nos Appartements</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {APARTMENTS.map((apt) => (
            <div key={apt.id} className="group cursor-pointer" onClick={() => onSelectRoom(apt.id)}>
              <div className="relative aspect-[4/5] mb-6 overflow-hidden rounded-sm shadow-sm group-hover:shadow-xl transition-all">
                <img 
                  src={apt.image} 
                  alt={apt.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-4 right-4 bg-white px-3 py-1.5 shadow-md">
                  <span className="text-primary font-bold text-sm">
                    {apt.price.toLocaleString()} FCFA
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium ml-1">/nuit</span>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                {apt.name}
              </h3>
              
              <div className="flex gap-4 mb-6">
                {apt.features.slice(0, 2).map((feature, i) => (
                  <span key={i} className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-primary/40"></span>
                    {feature}
                  </span>
                ))}
              </div>

              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectRoom(apt.id);
                }}
                className="w-full border-2 border-primary text-primary py-3 rounded-sm text-xs font-bold hover:bg-primary hover:text-white transition-all uppercase tracking-widest"
              >
                Réserver & Payer
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Apartments;
