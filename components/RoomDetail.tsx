
import React, { useState } from 'react';
import { Apartment } from '../types';
import { IconWifi } from './Icons';

interface RoomDetailProps {
  room: Apartment;
  onBack: () => void;
}

const RoomDetail: React.FC<RoomDetailProps> = ({ room, onBack }) => {
  const [bookingStep, setBookingStep] = useState<'info' | 'payment' | 'success'>('info');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setBookingStep('success');
    }, 2500);
  };

  if (bookingStep === 'success') {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center bg-accent px-6">
        <div className="max-w-md w-full bg-white p-12 text-center rounded-sm shadow-2xl">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl">
            ✓
          </div>
          <h2 className="text-3xl font-serif text-secondary mb-4">Réservation Confirmée</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Votre séjour pour la <strong>{room.name}</strong> a été enregistré avec succès. Un e-mail de confirmation vous a été envoyé.
          </p>
          <button 
            onClick={onBack}
            className="w-full bg-primary text-white py-4 rounded-sm font-bold uppercase tracking-widest text-sm shadow-lg hover:bg-primary/90 transition-all"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={onBack}
          className="mb-8 text-sm font-bold text-gray-600 hover:text-primary transition-colors flex items-center gap-2 uppercase tracking-widest"
        >
          <span>←</span> Retour aux appartements
        </button>

        <div className="grid lg:grid-cols-3 gap-16">
          {/* Content Column */}
          <div className="lg:col-span-2 space-y-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-sm group shadow-xl">
              <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
              <div className="absolute top-6 left-6 flex gap-2">
                {room.features.map((f, i) => (
                  <span key={i} className="bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-secondary shadow-sm">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {room.gallery.map((img, i) => (
                <div key={i} className="aspect-[4/3] rounded-sm overflow-hidden shadow-sm">
                  <img src={img} alt={`${room.name} gallery ${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer" />
                </div>
              ))}
            </div>

            <div>
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h1 className="text-4xl md:text-5xl font-serif text-secondary mb-2">{room.name}</h1>
                  <p className="text-primary font-bold tracking-widest uppercase text-xs">
                    {room.size} — Jusqu'à {room.maxGuests} Personnes
                  </p>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-12 border-l-4 border-primary/20 pl-6 italic">
                {room.description}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                <div className="p-6 bg-accent rounded-sm">
                  <div className="text-primary mb-4">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M7 8c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H9c-1.1 0-2-.9-2-2V8zm8-1h2V5h-2v2zm0 14h2v2h-2v-2zM7 8v2h10V8H7zm0 4h10v2H7v-2zm0 4h10v2H7v-2z"/></svg>
                  </div>
                  <h4 className="font-bold text-secondary mb-1">Salle de Bain</h4>
                  <p className="text-xs text-gray-600">Douche à l'italienne & Articles premium</p>
                </div>
                <div className="p-6 bg-accent rounded-sm">
                  <div className="text-primary mb-4">
                    <IconWifi size={24} strokeWidth={1.5} />
                  </div>
                  <h4 className="font-bold text-secondary mb-1">Connectivité</h4>
                  <p className="text-xs text-gray-600">Wi-Fi 6 Haute Vitesse</p>
                </div>
                <div className="p-6 bg-accent rounded-sm">
                  <div className="text-primary mb-4">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/></svg>
                  </div>
                  <h4 className="font-bold text-secondary mb-1">Salon</h4>
                  <p className="text-xs text-gray-600">Espace de détente sophistiqué</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Widget Column */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-100 shadow-2xl p-8 sticky top-32 rounded-sm">
              <div className="mb-8 border-b border-gray-100 pb-8">
                <span className="text-gray-400 text-sm">À partir de</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-secondary">{room.price.toLocaleString()} FCFA</span>
                  <span className="text-gray-400 font-medium">/nuit</span>
                </div>
              </div>

              {bookingStep === 'info' ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Dates du séjour</label>
                    <div className="grid grid-cols-2 gap-4">
                      <input type="date" className="w-full bg-accent border-0 p-3 text-sm rounded-sm" defaultValue="2024-12-01" />
                      <input type="date" className="w-full bg-accent border-0 p-3 text-sm rounded-sm" defaultValue="2024-12-05" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Nombre de Personnes</label>
                    <select className="w-full bg-accent border-0 p-3 text-sm rounded-sm">
                      {[...Array(room.maxGuests)].map((_, i) => (
                        <option key={i+1}>{i+1} Personne{i > 0 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                  <div className="pt-4">
                    <button 
                      onClick={() => setBookingStep('payment')}
                      className="w-full bg-secondary text-white py-4 rounded-sm font-bold uppercase tracking-widest text-sm shadow-xl hover:bg-black transition-all"
                    >
                      Poursuivre la Réservation
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-in fade-in duration-500">
                  <div className="bg-primary/5 p-4 rounded-sm border border-primary/10">
                    <p className="text-xs font-bold text-primary mb-1 uppercase tracking-widest">Récapitulatif</p>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">4 nuits x {room.price.toLocaleString()}</span>
                      <span className="font-bold text-secondary">{(room.price * 4).toLocaleString()} FCFA</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2">Méthode de Paiement</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="border-2 border-primary p-3 rounded-sm text-xs font-bold hover:border-primary hover:bg-primary/5 flex items-center justify-center gap-2">
                        📱 Mobile Money
                      </button>
                      <button className="border-2 border-primary p-3 rounded-sm text-xs font-bold bg-primary/5 flex items-center justify-center gap-2">
                        💳 Carte Bancaire
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <input type="text" placeholder="Numéro de carte" className="w-full bg-accent border-0 p-4 text-sm rounded-sm focus:ring-2 ring-primary/20 outline-none" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="MM/YY" className="w-full bg-accent border-0 p-4 text-sm rounded-sm focus:ring-2 ring-primary/20 outline-none" />
                      <input type="text" placeholder="CVC" className="w-full bg-accent border-0 p-4 text-sm rounded-sm focus:ring-2 ring-primary/20 outline-none" />
                    </div>
                  </div>

                  <button 
                    disabled={isProcessing}
                    onClick={handlePayment}
                    className="w-full bg-primary text-white py-5 rounded-sm font-bold uppercase tracking-widest text-sm shadow-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-3"
                  >
                    {isProcessing ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                        Traitement en cours...
                      </>
                    ) : (
                      `Payer ${(room.price * 4).toLocaleString()} FCFA`
                    )}
                  </button>
                  <button 
                    onClick={() => setBookingStep('info')}
                    className="w-full text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] text-center hover:text-primary transition-colors"
                  >
                    ← Modifier les dates
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetail;
