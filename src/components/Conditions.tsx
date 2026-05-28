import React from 'react';
import { CONDITIONS } from '../data';
import { Sparkles, Fuel, FileText, Clock, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function Conditions() {
  // Map icon name string to Lucide component
  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-lime-400" />;
      case 'Fuel':
        return <Fuel className="w-6 h-6 text-lime-400" />;
      case 'FileText':
        return <FileText className="w-6 h-6 text-lime-400" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-lime-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-lime-400" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-lime-400" />;
      default:
        return <FileText className="w-6 h-6 text-lime-400" />;
    }
  };

  return (
    <section id="conditions" className="py-24 bg-neutral-950 border-t border-white/5 relative">
      {/* Decorative Glow */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-lime-400/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-white/5 rounded-full mb-3">
            <span className="w-2 h-2 bg-lime-400 rounded-full" />
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-zinc-400">Règles & Engagements</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-white tracking-tight">
            Conditions de <span className="text-lime-400 neon-text-shadow">Location</span>
          </h2>
          <p className="mt-4 text-zinc-400 font-light text-sm">
            Afin de vous proposer des véhicules irréprochables au meilleur tarif, nous appliquons des critères professionnels transparents et simples basés sur la confiance réciproque.
          </p>
        </div>

        {/* Conditions Grid list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CONDITIONS.map((cond) => (
            <div 
              key={cond.id}
              className="group relative p-8 rounded-3xl bg-neutral-950 border border-lime-400/15 hover:border-lime-400/40 transition-all duration-300 shadow-xl overflow-hidden"
              style={{
                boxShadow: '0 4px 30px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.05)'
              }}
            >
              {/* Glowing gradient background on card hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-lime-400/0 via-lime-400/0 to-lime-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon Container with glowing neon outline */}
              <div className="relative z-10 w-12 h-12 rounded-2xl bg-zinc-900/80 border border-white/10 flex items-center justify-center group-hover:border-lime-400/30 transition-colors mb-6 shadow-inner">
                {getIcon(cond.iconName)}
                <div className="absolute -inset-1 bg-lime-400/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Title & Description */}
              <div className="relative z-10">
                <h3 className="text-lg font-display font-bold text-white uppercase tracking-tight mb-3 group-hover:text-lime-400 transition-colors">
                  {cond.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans font-light">
                  {cond.description}
                </p>
              </div>

              {/* Decorative side accent lines */}
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-lime-400/20 group-hover:border-lime-400 transition-colors duration-300 rounded-br-lg" />
            </div>
          ))}
        </div>

        {/* Bottom Banner Safety Trust */}
        <div className="mt-12 text-center text-xs text-zinc-500 font-mono flex flex-col sm:flex-row items-center justify-center gap-3">
          <span className="flex items-center gap-1">🛡️ Assurances tous risques incluses</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1">🚗 Assistance routière 24h/24 7j/7</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1">📋 États des lieux contradicteurs</span>
        </div>

      </div>
    </section>
  );
}
