import React, { useState } from 'react';
import { VEHICLES } from '../data';
import { Vehicle } from '../types';
import { Sparkles, Gauge, Key, Award, Search, Filter, HelpCircle, Eye, MessageSquare } from 'lucide-react';

interface VehiclesListProps {
  onSelectVehicle: (vehicle: Vehicle) => void;
}

export default function VehiclesList({ onSelectVehicle }: VehiclesListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['Tous', 'Citadine', 'SUV', 'Cabriolet'];

  const filteredVehicles = VEHICLES.filter((car) => {
    const matchesCategory = selectedCategory === 'Tous' || car.category.includes(selectedCategory);
    const matchesSearch = car.brand.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          car.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          car.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getDirectWhatsappUrl = (vehicle: Vehicle) => {
    const whatsappNumber = '33632750169';
    const message = encodeURIComponent(`Bonjour GARILOC, je souhaiterais louer la voiture suivante : ${vehicle.brand} ${vehicle.model} au tarif de ${vehicle.pricePerDay}€/jour.`);
    return `https://wa.me/${whatsappNumber}?text=${message}`;
  };

  return (
    <section id="vehicules" className="py-24 bg-neutral-950 border-t border-white/5 relative">
      {/* Decorative Light Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-lime-400/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-lime-400/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left md:flex items-end justify-between mb-16">
          <div className="max-w-xl">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <span className="h-[1px] w-8 bg-lime-400 inline-block" />
              <span className="text-xs font-bold font-mono text-lime-400 uppercase tracking-widest">Le Choix de l'Excellence</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase text-white tracking-tight leading-none">
              Notre Flotte <span className="text-lime-400 neon-text-shadow">Exclusive</span>
            </h2>
            <p className="mt-4 text-zinc-400 font-light leading-relaxed">
              Sélectionnez des véhicules haut de gamme récents, nettoyés avec soin, garantissant confort, sécurité et prestige pour vos déplacements professionnels ou évènements privés.
            </p>
          </div>
          
          <div className="mt-6 md:mt-0 flex items-center justify-center md:justify-end gap-3 font-mono text-xs">
            <span className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 rounded-full text-zinc-400">
              <span className="w-1.5 h-1.5 bg-lime-400 rounded-full" />
              Tarbes & Environs
            </span>
          </div>
        </div>

        {/* Filters and Search Bar Row */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-10 pb-8 border-b border-white/5">
          {/* Categories Tab */}
          <div className="flex overflow-x-auto pb-1 md:pb-0 scrollbar-none gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-3 rounded-xl font-display text-sm font-semibold tracking-wide whitespace-nowrap cursor-pointer transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-lime-400 text-black font-extrabold'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/5 hover:border-white/10'
                }`}
              >
                {cat === 'Tous' ? 'Tout voir' : `${cat}s`}
              </button>
            ))}
          </div>

          {/* Search Input Box */}
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Rechercher une marque, un modèle..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-3.5 pl-11 bg-zinc-900/80 hover:bg-zinc-900 focus:bg-zinc-900 text-zinc-100 text-sm font-sans placeholder-zinc-500 rounded-xl border border-white/5 focus:border-lime-400/50 outline-none transition-all"
            />
            <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Vehicles Grid list */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map((vehicle, index) => (
              <div 
                key={vehicle.id}
                className="group car-card relative flex flex-col justify-between rounded-3xl glass-effect border border-white/5 overflow-hidden shadow-xl"
              >
                {/* Image & Price Area */}
                <div className="relative h-56 overflow-hidden bg-neutral-900 border-b border-white/5">
                  <img 
                    src={vehicle.image} 
                    alt={`${vehicle.brand} ${vehicle.model}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  
                  {/* Subtle black overlay mask */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />

                  {/* Badges Overlay */}
                  <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                    <span className="px-3 py-1 bg-black/80 backdrop-blur-sm text-[10px] font-mono font-bold text-lime-400 border border-lime-400/20 rounded-md tracking-wider uppercase">
                      Min {vehicle.minimumDuration}
                    </span>
                  </div>

                  {/* Absolute Price Box built-in */}
                  <div className="absolute bottom-4 right-4 bg-lime-400 text-black px-4 py-2 rounded-xl text-center shadow-lg font-display">
                    <span className="text-xs block leading-none font-bold text-[10px] uppercase opacity-70">Tarif par jour</span>
                    <span className="text-xl font-black">{vehicle.pricePerDay}€</span>
                  </div>
                  
                  {/* Car Class / Category Badge */}
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-zinc-950/70 border border-white/5 text-[10px] font-semibold text-zinc-300">
                      {vehicle.category}
                    </span>
                  </div>
                </div>

                {/* Body Details Card */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Brand & Name */}
                    <div className="mb-4">
                      <span className="text-xs font-mono text-zinc-500 font-bold uppercase tracking-wider">{vehicle.brand}</span>
                      <h3 className="text-xl font-display font-extrabold text-white uppercase tracking-tight mt-0.5 group-hover:text-lime-400 transition-colors">
                        {vehicle.model}
                      </h3>
                    </div>

                    {/* Quick Highlights Specs Grid */}
                    <div className="grid grid-cols-2 gap-2 mb-6 text-xs text-zinc-400 font-mono">
                      <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900/50 border border-white/5 rounded-xl">
                        <Gauge className="w-3.5 h-3.5 text-lime-400" />
                        <span>{vehicle.powerCV} CV</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900/50 border border-white/5 rounded-xl">
                        <Key className="w-3.5 h-3.5 text-lime-400" />
                        <span className="truncate">{vehicle.transmission}</span>
                      </div>
                    </div>

                    {/* Short checklist features teaser */}
                    <ul className="space-y-2 mb-6">
                      {vehicle.features.slice(0, 3).map((feat, i) => (
                        <li key={i} className="flex items-start gap-1.5 text-xs text-zinc-400">
                          <span className="text-lime-400 mt-0.5 font-bold">✓</span>
                          <span className="truncate">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Caution / Footer Details Info Block */}
                  <div className="border-t border-white/5 pt-4">
                    <div className="flex justify-between items-center text-xs text-zinc-500 mb-4 font-mono">
                      <span>Caution : <strong className="text-zinc-300 font-sans font-semibold">{vehicle.caution}€</strong></span>
                      <span>Restitution : <strong className="text-zinc-300 font-sans font-semibold">Tarbes</strong></span>
                    </div>

                    {/* Dual Buttons System */}
                    <div className="flex gap-2">
                      {/* Deep Spec Modal trigger */}
                      <button
                        onClick={() => onSelectVehicle(vehicle)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-3 px-4 bg-zinc-900 hover:bg-zinc-800 border border-white/10 hover:border-lime-400/20 text-zinc-300 hover:text-white text-xs font-bold tracking-wider rounded-xl cursor-pointer transition-all"
                      >
                        <Eye className="w-3.5 h-3.5 text-lime-400" />
                        Détails & Devis
                      </button>

                      {/* Direct Click Booking on WhatsApp */}
                      <a
                        href={getDirectWhatsappUrl(vehicle)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-3 px-4 bg-lime-400 hover:bg-lime-300 text-black text-xs font-black tracking-wider rounded-xl cursor-pointer transition-all"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-black" />
                        Contacter
                      </a>
                    </div>
                  </div>

                </div>

                {/* Card Glow Highlight */}
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-lime-400/0 via-lime-400/20 to-lime-400/0 opacity-0 group-hover:opacity-100 transition-opacity blur-sm pointer-events-none" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 bg-zinc-900/40 border border-white/5 rounded-3xl">
            <HelpCircle className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <p className="text-lg text-white font-display font-semibold">Aucun véhicule ne correspond à ces critères</p>
            <p className="text-sm text-zinc-500 mt-1 max-w-sm mx-auto">Essayez d’élargir vos termes de recherche ou de changer la catégorie sélectionnée.</p>
            <button
              onClick={() => {
                setSelectedCategory('Tous');
                setSearchQuery('');
              }}
              className="mt-6 px-5 py-2.5 bg-lime-400 text-black font-semibold text-xs rounded-xl cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
