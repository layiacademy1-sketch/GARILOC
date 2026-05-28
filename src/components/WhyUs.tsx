import React from 'react';
import { ADVANTAGES } from '../data';
import { Truck, Car, Zap, MapPin, MessageSquare, ShieldCheck, Check } from 'lucide-react';

export default function WhyUs() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Truck':
        return <Truck className="w-5 h-5 text-black" />;
      case 'Car':
        return <Car className="w-5 h-5 text-black" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-black" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5 text-black" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-black" />;
      default:
        return <Check className="w-5 h-5 text-black" />;
    }
  };

  return (
    <section id="pourquoi-nous" className="py-24 bg-neutral-950 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-lime-400/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Editorial Banner */}
          <div className="lg:col-span-5 text-left">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-8 bg-lime-400 inline-block" />
              <span className="text-xs font-bold font-mono text-lime-400 uppercase tracking-widest">Une Flotte, Un Service</span>
            </div>
            
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-white tracking-tight mb-6">
              Pourquoi choisir <br />
              <span className="text-lime-400 neon-text-shadow">GARILOC ?</span>
            </h2>
            
            <p className="text-zinc-400 font-light text-sm leading-relaxed mb-8">
              Plus qu'un simple loueur de voitures, nous mettons un point d'honneur à offrir une expérience client mémorable. Flexibilité, tarifs ultra compétitifs et véhicules de dernière génération sont au cœur de notre engagement au quotidien.
            </p>

            {/* Micro stats banner card */}
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-lime-400" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base">Rigueur & Réputation</p>
                <p className="text-xs text-zinc-500 mt-1">Évaluation moyenne de 5/5 par nos clients locaux pour notre ponctualité et notre droiture.</p>
              </div>
            </div>
          </div>

          {/* Right Side: Grid of Perks */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ADVANTAGES.map((adv) => (
              <div 
                key={adv.id} 
                className="p-6 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-lime-400/25 transition-all duration-350 flex gap-4"
              >
                {/* Visual Icon Badge */}
                <div className="w-10 h-10 rounded-xl bg-lime-400 flex items-center justify-center shrink-0 shadow-lg shadow-lime-400/10">
                  {getIcon(adv.iconName)}
                </div>

                <div>
                  <h3 className="font-display font-semibold text-white uppercase text-sm tracking-wide mb-1">
                    {adv.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {adv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
