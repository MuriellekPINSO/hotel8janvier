
import React, { useState } from 'react';
import { LOCATIONS } from '../constants';

const Locations: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(LOCATIONS[0]?.id || null);

  return (
    <section id="nos-établissements" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">Destinations de Prestige</span>
          <h2 className="text-4xl md:text-5xl font-serif text-secondary">Une solution complète pour votre voyage</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch auto-rows-max">
          {LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              onClick={() => setExpandedId(expandedId === loc.id ? null : loc.id)}
              className={`relative overflow-hidden rounded-2xl shadow-lg cursor-pointer transition-all duration-500 ${
                expandedId === loc.id
                  ? 'md:col-span-2 md:row-span-2 h-96'
                  : 'h-64 hover:shadow-xl'
              }`}
            >
              {/* Background Image */}
              <img
                src={loc.image}
                alt={loc.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />

              {/* Overlay */}
              <div
                className={`absolute inset-0 transition-all duration-500 ${
                  expandedId === loc.id
                    ? 'bg-gradient-to-t from-black/90 via-black/40 to-transparent'
                    : 'bg-gradient-to-t from-black/60 via-transparent to-transparent'
                }`}
              ></div>

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                {/* Tag */}
                <div>
                  <span className="text-white text-xs font-bold uppercase tracking-[0.2em] bg-white/30 backdrop-blur-md px-4 py-2 rounded-full inline-block">
                    {loc.tag}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="space-y-4">
                  <div>
                    <h3 className={`font-serif text-white leading-tight transition-all duration-500 ${
                      expandedId === loc.id ? 'text-4xl md:text-5xl' : 'text-2xl'
                    }`}>
                      {loc.name}
                    </h3>
                  </div>

                  {/* Description - Visible only when expanded */}
                  {expandedId === loc.id && (
                    <div className="animate-in fade-in duration-500">
                      <p className="text-white/90 text-sm leading-relaxed mb-6">
                        {loc.description}
                      </p>
                      <a href="#" className="inline-flex items-center text-white font-bold text-xs uppercase tracking-[0.2em] group/link hover:gap-3">
                        Découvrir
                        <span className="ml-2 transition-transform group-hover/link:translate-x-1">→</span>
                      </a>
                    </div>
                  )}

                  {/* Click indicator for collapsed items */}
                  {expandedId !== loc.id && (
                    <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">
                      Cliquez pour explorer
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;
