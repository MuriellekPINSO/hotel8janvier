
import React, { useState, useEffect } from 'react';
import logoImage from '../assets/logo.png';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={logoImage} alt="Hotel 8 Janvier Logo" className="h-20 w-auto object-contain" />
        </div>

        <div className="hidden md:flex items-center gap-10">
          {['Accueil', 'À propos', 'Nos Établissements', 'Services'].map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase().replace(' ', '-')}`} 
              className={`text-sm font-semibold transition-colors hover:text-primary ${
                isScrolled ? 'text-secondary' : 'text-white'
              }`}
            >
              {link}
            </a>
          ))}
        </div>

        <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-sm text-sm font-bold shadow-lg transition-all active:scale-95">
          Réserver maintenant
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
