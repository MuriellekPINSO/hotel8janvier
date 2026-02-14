
import React from 'react';
import { IconMapPin, IconPhone, IconMail } from './Icons';
import logoImage from '../assets/logo.png';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-white pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <img src={logoImage} alt="Hotel 8 Janvier Logo" className="h-24 w-auto object-contain" />
              <span className="text-2xl font-extrabold tracking-tighter">HÔTEL 8 JANVIER</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-10">
              L'excellence de l'hospitalité au Bénin. Une expérience hôtelière unique alliant luxe, sécurité et modernité dans nos trois établissements de prestige.
            </p>
            <div className="flex gap-4">
              {['𝕏', 'f', '📸'].map((icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-sm hover:bg-primary hover:border-primary transition-all">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Contact</h4>
            <ul className="space-y-6 text-white/50 text-sm">
              <li className="flex gap-4 items-start">
                <div className="text-primary mt-1">
                  <IconMapPin size={20} strokeWidth={1.5} />
                </div>
                <span>Cotonou, Bénin - Avenue Jean-Paul II</span>
              </li>
              <li className="flex gap-4 items-center">
                <div className="text-primary">
                  <IconPhone size={20} strokeWidth={1.5} />
                </div>
                <span>+229 21 XX XX XX</span>
              </li>
              <li className="flex gap-4 items-center">
                <div className="text-primary">
                  <IconMail size={20} strokeWidth={1.5} />
                </div>
                <span>contact@vca-hotel8janvier.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Liens Rapides</h4>
            <ul className="space-y-4 text-white/50 text-sm font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Conditions de réservation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Galerie Photos</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Plan du site</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            © 2024 VCA – Hôtel 8 Janvier. Tous droits réservés.
          </p>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            Design Premium Excellence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
