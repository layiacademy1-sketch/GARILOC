import React from 'react';
import { REVIEWS } from '../data';
import { Star, MessageSquare } from 'lucide-react';

export default function Reviews() {
  return (
    <section className="py-24 bg-neutral-950 border-t border-white/5 relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-lime-400/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-white/5 rounded-full mb-3">
            <span className="w-2 h-2 bg-lime-400 rounded-full" />
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-zinc-400">Témoignages récents</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-white tracking-tight">
            Avis de nos <span className="text-lime-400 neon-text-shadow">Membres</span>
          </h2>
          <p className="mt-4 text-zinc-400 font-light text-sm">
            Découvrez les retours d'expérience et témoignages de nos clients qui ont loué pour un mariage, un week-end ou un déplacement professionnel.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS.map((rev) => (
            <div 
              key={rev.id}
              className="p-8 rounded-3xl bg-zinc-900/30 border border-white/5 flex flex-col justify-between shadow-lg"
            >
              <div>
                {/* Rating stars row */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-lime-400 fill-lime-400" />
                  ))}
                </div>

                {/* Comment text */}
                <p className="text-zinc-300 text-sm font-light italic leading-relaxed mb-6">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="border-t border-white/5 pt-4 flex justify-between items-center text-xs font-mono">
                <div>
                  <span className="block font-bold text-white text-sm font-sans">{rev.name}</span>
                  <span className="text-[10px] text-lime-400 font-bold block mt-0.5 uppercase tracking-wider">{rev.vehicle}</span>
                </div>
                <span className="text-zinc-500 font-medium text-[11px]">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
