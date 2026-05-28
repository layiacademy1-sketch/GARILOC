import React, { useState } from 'react';
import { VEHICLES } from '../data';
import { MessageSquare, Phone, Send, ExternalLink, Calendar, MapPin, Smartphone } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedCar, setSelectedCar] = useState(VEHICLES[0].model);
  const [duration, setDuration] = useState('1');
  const [message, setMessage] = useState('');

  const agencyPhone = '06 32 75 01 69';
  const whatsappTarget = '33632750169';

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const preparedText = `Bonjour GARILOC,
Je m'appelle : ${name || 'Non spécifié'}
Téléphone : ${phoneNumber || 'Non spécifié'}
Véhicule : ${selectedCar}
Durée souhaitée : ${duration} jour${parseInt(duration) > 1 ? 's' : ''}
Message : ${message || 'Demande d’informations de base.'}`;

    const link = `https://wa.me/${whatsappTarget}?text=${encodeURIComponent(preparedText)}`;
    window.open(link, '_blank');
  };

  const getDirectWhatsappUrl = () => {
    const text = encodeURIComponent("Bonjour GARILOC, je souhaiterais prendre contact avec vous pour louer un véhicule !");
    return `https://wa.me/${whatsappTarget}?text=${text}`;
  };

  return (
    <section id="contact" className="py-24 bg-neutral-950 border-t border-white/5 relative">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-lime-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-lime-400/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-white/5 rounded-full mb-3">
            <span className="w-2 h-2 bg-lime-400 rounded-full" />
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-zinc-400 font-bold">Contactez-nous</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-white tracking-tight">
            Demande de <span className="text-lime-400 neon-text-shadow">Réservation</span>
          </h2>
          <p className="mt-4 text-zinc-400 font-light text-sm">
            Remplissez notre formulaire interactif pour générer un message WhatsApp ou contactez notre agence directement par téléphone ou réseaux sociaux.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct info panels (Col 1-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              
              {/* Phone card */}
              <a 
                href={`tel:${agencyPhone.replace(/\s+/g, '')}`} 
                className="block p-6 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-lime-400/30 transition-all shadow-lg group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-lime-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest block">Appeler directement</span>
                    <span className="font-display font-black text-white text-xl group-hover:text-lime-400 transition-colors mt-0.5 block">{agencyPhone}</span>
                  </div>
                </div>
              </a>

              {/* WhatsApp direct card */}
              <a 
                href={getDirectWhatsappUrl()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block p-6 rounded-2xl bg-zinc-900/40 border border-lime-400/10 hover:border-lime-400/40 transition-all shadow-lg group"
                style={{ boxShadow: '0 4px 20px rgba(204, 255, 0, 0.03)' }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-lime-400 fill-lime-400/10" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest block">WhatsApp 24h/24</span>
                    <span className="font-display font-black text-white text-xl group-hover:text-lime-400 transition-colors mt-0.5 block">{agencyPhone}</span>
                  </div>
                </div>
              </a>

              {/* Social Channels Panel */}
              <div className="p-8 rounded-3xl bg-zinc-900/30 border border-white/5 space-y-6">
                <h3 className="font-display font-semibold text-white uppercase text-xs tracking-wider border-b border-white/5 pb-3">Réseaux Sociaux GARILOC</h3>
                
                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  {/* Snapchat Row */}
                  <a 
                    href="https://snapchat.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex flex-col p-4 bg-zinc-900 border border-white/5 rounded-2xl hover:border-yellow-400/30 transition-colors"
                  >
                    <span className="text-zinc-500 font-bold uppercase block text-[9px] tracking-widest">Snapchat</span>
                    <span className="font-sans font-bold text-white mt-1 uppercase text-sm block tracking-tight">gariloc</span>
                  </a>

                  {/* TikTok Row */}
                  <a 
                    href="https://tiktok.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex flex-col p-4 bg-zinc-900 border border-white/5 rounded-2xl hover:border-fuchsia-500/30 transition-colors"
                  >
                    <span className="text-zinc-500 font-bold uppercase block text-[9px] tracking-widest">TikTok</span>
                    <span className="font-sans font-bold text-white mt-1 uppercase text-sm block tracking-tight">@gariloc</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Geographical coverage assurance card */}
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 flex gap-3 text-xs font-sans">
              <MapPin className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-zinc-300">Zone de livraison gratuite :</p>
                <p className="text-zinc-500 mt-1">Tarbes centre, Séméac, Aureilhan, Odos, Ibos, Laloubère et Aéroport Tarbes-Lourdes-Pyrénées.</p>
              </div>
            </div>

          </div>

          {/* Right Column: Giant Interactive Form submit to WhatsApp (Col 6-12) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl glass-effect border border-white/10 shadow-2xl relative overflow-hidden">
              <h3 className="font-display font-extrabold text-white text-2xl uppercase mb-6 tracking-tight flex items-center gap-2">
                <Send className="w-5 h-5 text-lime-400" />
                Formulaire de Devis
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-5 text-xs text-zinc-400 font-mono">
                
                {/* Name */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500">Nom Complet *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Jean Dupont"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-950 border border-white/5 rounded-xl text-zinc-200 font-sans focus:outline-none focus:border-lime-400/50"
                  />
                </div>

                {/* Grid phone / car select */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500">Téléphone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Ex: 06 12 34 56 78"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-950 border border-white/5 rounded-xl text-zinc-200 font-sans focus:outline-none focus:border-lime-400/50"
                    />
                  </div>

                  {/* Selected Car */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500">Véhicule souhaité</label>
                    <select
                      value={selectedCar}
                      onChange={(e) => setSelectedCar(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-950 border border-white/5 rounded-xl text-zinc-200 font-sans focus:outline-none focus:border-lime-400/50"
                    >
                      {VEHICLES.map((vehicle) => (
                        <option key={vehicle.id} value={vehicle.model}>
                          {vehicle.brand} {vehicle.model}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Duration select slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center bg-zinc-955 mb-1.5">
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500">Durée de location estimée</label>
                    <span className="text-lime-400 font-bold">{duration} jour{parseInt(duration) > 1 ? 's' : ''}</span>
                  </div>
                  
                  <input
                    type="range"
                    min="1"
                    max="14"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-lime-400"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-600">
                    <span>1 jour</span>
                    <span>7 jours</span>
                    <span>14 jours</span>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500">Renseignements supplémentaires (Optionnel)</label>
                  <textarea
                    rows={3}
                    placeholder="Ex: Souhaite une livraison en gare à 14h..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-950 border border-white/5 rounded-xl text-zinc-200 font-sans focus:outline-none focus:border-lime-400/50 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2.5 py-4 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-black font-sans font-extrabold text-sm tracking-wide rounded-xl cursor-pointer duration-250 transform transition-all shadow-lg hover:shadow-lime-400/10"
                >
                  <MessageSquare className="w-5 h-5 fill-black" />
                  Nous contacter sur WhatsApp
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
