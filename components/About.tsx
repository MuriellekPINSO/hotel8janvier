
import React from 'react';
import { IconShield, IconLeaf } from './Icons';
import receptionImage from '../assets/RECEPTION.jpg';

const About: React.FC = () => {
  return (
    <section id="à-propos" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square md:aspect-auto md:h-[600px] overflow-hidden rounded-sm">
          <img 
            src={receptionImage}
            alt="Service Hotelier"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/10 flex items-center justify-center pointer-events-none">
            {/* The white line-art illustration simulated by a stylized box */}
            <div className="border-2 border-white/50 p-12 text-white text-center">
              <div className="text-4xl mb-4">🏨</div>
              <p className="uppercase tracking-[0.2em] font-bold text-sm">Service Hôtelier</p>
              <p className="text-[10px] mt-1 opacity-60 italic">NATUREL</p>
            </div>
          </div>
        </div>

        <div>
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">Notre Histoire</span>
          <h2 className="text-4xl md:text-5xl font-serif text-secondary mb-8 leading-tight">
            L'Excellence de l'Hospitalité Béninoise
          </h2>
          <p className="text-gray-600 mb-10 leading-relaxed text-lg">
            VCA – Hôtel 8 Janvier redéfinit le luxe au Bénin à travers un service professionnel, un confort inégalé et une sécurité totale. Depuis notre création, nous nous efforçons de créer un sanctuaire pour les voyageurs exigeants.
          </p>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <div className="text-primary text-3xl">
                <IconShield size={32} strokeWidth={1.5} />
              </div>
              <h4 className="font-bold text-secondary">Sécurité 24/7</h4>
              <p className="text-sm text-gray-600">Protection intégrale pour une tranquillité d'esprit absolue.</p>
            </div>
            <div className="space-y-3">
              <div className="text-primary text-3xl">
                <IconLeaf size={32} strokeWidth={1.5} />
              </div>
              <h4 className="font-bold text-secondary">Confort Absolu</h4>
              <p className="text-sm text-gray-600">Des suites spacieuses conçues pour votre bien-être.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
