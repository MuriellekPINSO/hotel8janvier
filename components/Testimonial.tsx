
import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    quote: "Un accueil exceptionnel et une sécurité sans faille. J'ai séjourné à l'Hôtel 8 Janvier Cotonou pour affaires et j'ai été impressionné par le professionnalisme de l'équipe.",
    author: "Jean-Marc T.",
    title: "Consultant International"
  },
  {
    id: 2,
    quote: "L'expérience la plus luxueuse de ma vie. Les chambres sont impeccables, le service est attentif et la vue sur la ville est spectaculaire. Je reviens définitivement !",
    author: "Marie Dupont",
    title: "Directrice d'Entreprise"
  },
  {
    id: 3,
    quote: "Un véritable havre de paix. Les installations sont modernes, le confort absolu et le personnel très accueillant. Merci pour ce séjour inoubliable au Hôtel 8 Janvier.",
    author: "Pierre Moreau",
    title: "Voyageur d'Affaires"
  }
];

const Testimonial: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const current = testimonials[currentIndex];

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Quote Symbol Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 text-[20rem] font-serif leading-none select-none pointer-events-none text-white">
        "
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 text-white">
        <div className="text-4xl mb-10 opacity-30">❝</div>
        <div className="min-h-[150px] flex flex-col justify-center">
          <p className="text-2xl md:text-3xl font-serif italic mb-10 leading-relaxed transition-all duration-500">
            "{current.quote}"
          </p>
          <div className="space-y-2 transition-all duration-500">
            <p className="font-bold tracking-[0.1em] text-lg uppercase">{current.author}</p>
            <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.2em]">{current.title}</p>
          </div>
        </div>
        
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                i === currentIndex ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
