import React, { useState, useEffect } from 'react';
import { Vehicle } from '../types';
import { 
  X, MessageSquare, Gauge, Fuel, ShieldAlert, Award, 
  Calendar, Users, Briefcase, Zap, Flame, Sparkles, CheckCircle2 
} from 'lucide-react';

interface VehicleModalProps {
  vehicle: Vehicle;
  onClose: () => void;
}

export default function VehicleModal({ vehicle, onClose }: VehicleModalProps) {
  const [activeImage, setActiveImage] = useState<string>(vehicle.image);
  const [rentalDays, setRentalDays] = useState<number>(1);
  const [startDate, setStartDate] = useState<string>('');

  // Lock scroll when modal is active
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    // Set default tomorrow date as startDate
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateString = tomorrow.toISOString().split('T')[0];
    setStartDate(dateString);

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Sync active image with selected vehicle changes
  useEffect(() => {
    setActiveImage(vehicle.image);
  }, [vehicle]);

  const totalPrice = vehicle.pricePerDay * rentalDays;

  // Formatting French date
  const getFormattedReturnDate = () => {
    if (!startDate) return '';
    const dateObj = new Date(startDate);
    dateObj.setDate(dateObj.getDate() + rentalDays);
    return dateObj.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formattedStartDate = startDate ? new Date(startDate).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }) : '';

  const getWhatsappUrl = () => {
    const whatsappNumber = '33632750169';
    const messageText = `Bonjour GARILOC,
Je souhaite louer le véhicule suivant :

🚗 Modèle : ${vehicle.brand} ${vehicle.model}
📅 Date de départ : ${formattedStartDate || 'À définir'}
⏱️ Durée : ${rentalDays} jour${rentalDays > 1 ? 's' : ''}
🏁 Date de retour estimée : ${getFormattedReturnDate()}
💶 Tarif estimé : ${totalPrice}€
🔒 Caution : ${vehicle.caution}€ (Empreinte bancaire)

Merci de me confirmer la disponibilité du véhicule.`;

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-neutral-950/90 backdrop-blur-md">
      {/* Modal Card wrapper */}
      <div 
        className="relative w-full max-w-5xl bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:grid md:grid-cols-12 max-h-[90vh] md:max-h-[85vh] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button top-right absolute */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 bg-black/60 backdrop-blur-sm hover:bg-zinc-900 border border-white/10 rounded-full text-zinc-400 hover:text-white transition-all cursor-pointer"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Column 1: Gallery & Visual assets (Col 1-6) */}
        <div className="md:col-span-6 flex flex-col justify-between bg-zinc-950 p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/5 overflow-y-auto">
          <div>
            {/* Title / Header meta badge */}
            <div className="mb-4">
              <span className="px-2.5 py-0.5 rounded-md bg-lime-400/10 text-lime-400 text-[10px] font-mono font-black uppercase tracking-wider">
                {vehicle.category}
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white mt-1 uppercase">
                {vehicle.brand} <span className="text-lime-400 font-normal">{vehicle.model}</span>
              </h2>
            </div>

            {/* Main Interactive image frame */}
            <div className="relative h-56 sm:h-64 md:h-72 rounded-2xl overflow-hidden border border-white/5 bg-neutral-900 shadow-inner mb-4">
              <img 
                src={activeImage} 
                alt={`${vehicle.brand} ${vehicle.model}`} 
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Custom Modern Gallery Thumbnails Switcher */}
            <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none mb-6">
              {vehicle.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`relative flex-shrink-0 w-16 h-12 md:w-20 md:h-14 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                    activeImage === imgUrl 
                      ? 'border-lime-400 ring-2 ring-lime-400/20' 
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img src={imgUrl} alt="Thumbnail view" className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 bg-black/30 transition-opacity ${activeImage === imgUrl ? 'opacity-0' : 'opacity-100'}`} />
                </button>
              ))}
            </div>

            {/* Technical Specifications Specs Grid */}
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-3 border-b border-white/5 pb-1">Spécifications de série</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-zinc-900 border border-white/5 p-3 rounded-2xl text-center">
                <Users className="w-4 h-4 text-lime-400 mx-auto mb-1.5" />
                <span className="block text-[10px] text-zinc-500 font-mono font-bold uppercase">Passagers</span>
                <span className="font-bold text-sm text-zinc-200">{vehicle.specs.seats} places</span>
              </div>
              <div className="bg-zinc-900 border border-white/5 p-3 rounded-2xl text-center">
                <Briefcase className="w-4 h-4 text-lime-400 mx-auto mb-1.5" />
                <span className="block text-[10px] text-zinc-500 font-mono font-bold uppercase">Bagages</span>
                <span className="font-bold text-sm text-zinc-200">{vehicle.specs.suitcases} valise{vehicle.specs.suitcases > 1 ? 's' : ''}</span>
              </div>
              <div className="bg-zinc-900 border border-white/5 p-3 rounded-2xl text-center">
                <Flame className="w-4 h-4 text-lime-400 mx-auto mb-1.5" />
                <span className="block text-[10px] text-zinc-500 font-mono font-bold uppercase">Accél.</span>
                <span className="font-bold text-sm text-zinc-200">{vehicle.specs.acceleration || 'NC'}</span>
              </div>
              <div className="bg-zinc-900 border border-white/5 p-3 rounded-2xl text-center">
                <Fuel className="w-4 h-4 text-lime-400 mx-auto mb-1.5" />
                <span className="block text-[10px] text-zinc-500 font-mono font-bold uppercase">Conso.</span>
                <span className="font-bold text-sm text-zinc-200">{vehicle.specs.consumption || 'NC'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Booking Simulator and terms check (Col 7-12) */}
        <div className="md:col-span-6 bg-zinc-950 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            
            {/* Features list section */}
            <div className="mb-6">
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 mb-3 border-b border-white/5 pb-1">Avantages & Équipements</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {vehicle.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-zinc-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-lime-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Calculator Simulator Title */}
            <div className="p-5 rounded-2xl bg-zinc-900 border border-white/5 mb-6">
              <h3 className="text-sm font-display font-bold text-white mb-4 uppercase flex items-center gap-2">
                <Zap className="w-4 h-4 text-lime-400" />
                Simulateur de Location
              </h3>

              {/* Day Slider */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400">Durée souhaitée :</span>
                  <span className="px-3 py-1 bg-lime-400 text-black font-extrabold rounded-md text-sm">
                    {rentalDays} jour{rentalDays > 1 ? 's' : ''}
                  </span>
                </div>

                <input 
                  type="range" 
                  min="1" 
                  max="30" 
                  value={rentalDays} 
                  onChange={(e) => setRentalDays(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-lime-400"
                />
                
                <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                  <span>1 jour</span>
                  <span>15 jours</span>
                  <span>30 jours</span>
                </div>
              </div>

              {/* Rental Date input */}
              <div className="mt-5 space-y-2">
                <label className="block text-xs font-mono text-zinc-400">Date de départ souhaitée :</label>
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-950 border border-white/5 focus:border-lime-400 rounded-xl text-zinc-200 text-xs focus:outline-none"
                />
              </div>

              {/* Dynamic Prices Breakdown */}
              <div className="mt-5 pt-4 border-t border-white/5 space-y-2 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Prix de base ({vehicle.pricePerDay}€ / j)</span>
                  <span className="font-mono">{vehicle.pricePerDay * rentalDays}€</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Caution requise (non débitée)</span>
                  <span className="font-mono text-zinc-200">{vehicle.caution}€</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-white/5">
                  <span className="text-sm font-bold text-white uppercase font-display">Total Estimé</span>
                  <span className="text-2xl font-display font-black text-lime-400">{totalPrice}€</span>
                </div>
              </div>
            </div>

            {/* Guarantee Terms / Micro Assurance text */}
            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-lime-400/5 border border-lime-400/10 text-[11px] text-zinc-400 mb-6">
              <ShieldAlert className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-lime-400 uppercase block mb-0.5">Note importante de la caution</span>
                L’empreinte de {vehicle.caution}€ est bloquée lors de la remise des clés et annulée automatiquement après restitution de la voiture conforme. Aucun débit n’est effectué.
              </div>
            </div>

          </div>

          {/* Core Footer CTA WhatsApp booking */}
          <div className="flex flex-col gap-2 pt-4 border-t border-white/5">
            <a
              href={getWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 py-4 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-black font-sans font-black text-sm tracking-wide rounded-xl cursor-pointer text-center duration-250 hover:-translate-y-0.5 transform transition-all neon-btn-glow"
            >
              <MessageSquare className="w-5 h-5 fill-black" />
              Confirmer & Réserver par WhatsApp
            </a>
            
            <p className="text-center text-[10px] text-zinc-500 font-mono">
              En cliquant, cela génère un message prérempli avec vos critères de location.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
