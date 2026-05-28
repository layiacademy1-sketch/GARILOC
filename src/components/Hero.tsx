import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, ArrowRight, Shield, Award, Calendar, CheckCircle } from 'lucide-react';

export default function Hero() {
  const whatsappNumber = '33632750169';
  const heroMessage = encodeURIComponent('Bonjour GARILOC, je souhaite effectuer une réservation maintenant !');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${heroMessage}`;

  const handleScrollToVehicles = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector('#vehicules');
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="accueil" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950 pt-28 pb-16"
    >
      {/* Background Image with Luxury Dark Overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1800&q=80" 
          alt="GARILOC Premium Garage Background" 
          className="w-full h-full object-cover opacity-35 object-center mix-blend-luminosity scale-105 animate-pulse"
          style={{ animationDuration: '8s' }}
        />
        {/* Shadow overlays & atmospheric vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/40 to-neutral-950/90" />
        
        {/* Subtle Green Neon Eclipse/Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-lime-400/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-lime-400/10 rounded-full blur-[170px] pointer-events-none animate-bounce" style={{ animationDuration: '12s' }} />
        
        {/* Smoking Atmosphere/Lines layer */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#ccff00_1px,transparent_1px)] [background-size:16px_16px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy (Col 1-7) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Tagline / Subtitle Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-lime-400/30 text-lime-400 text-xs font-bold tracking-wider uppercase mb-6 shadow-[0_0_15px_rgba(204,255,0,0.08)]"
            >
              <div className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-ping" />
              <span>Location Automobile de Prestige à Tarbes</span>
            </motion.div>

            {/* Immersive UI Stat Box layout with Huge Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="border-l-2 border-lime-400 pl-5 sm:pl-6 my-2 text-left"
            >
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-lime-400/80 block mb-2">
                PREMIUM MOBILITY
              </span>
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tighter leading-none uppercase">
                AGENCE DE <br />
                <span className="text-lime-400 neon-text-shadow">LOCATION</span>
              </h1>
            </motion.div>

            {/* Subtext - using the Immersive UI color scheme & font choices */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-base sm:text-lg md:text-xl text-zinc-300 font-light max-w-xl my-6 leading-relaxed italic"
            >
              Roulez vers vos rêves, un plaisir accessible à tous.
            </motion.p>

            {/* Dual Grid Glass highlight boxes from the Immersive UI template instruction */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="grid grid-cols-2 gap-4 w-full max-w-lg mb-8"
            >
              <div className="glass-effect p-4 rounded-xl">
                <div className="text-[10px] uppercase text-zinc-500 font-mono tracking-wider">Véhicules Récents</div>
                <div className="font-bold text-white text-sm sm:text-base mt-0.5">Flotte Premium</div>
              </div>
              <div className="glass-effect p-4 rounded-xl">
                <div className="text-[10px] uppercase text-zinc-500 font-mono tracking-wider">Service Rapide</div>
                <div className="font-bold text-white text-sm sm:text-base mt-0.5">Tarbes & Alentours</div>
              </div>
            </motion.div>

            {/* Navigation and Call to Actions Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-12"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-black font-sans font-extrabold text-base tracking-wide rounded-xl cursor-pointer transform hover:-translate-y-1 transition-all duration-300 neon-btn-glow"
              >
                <MessageSquare className="w-5 h-5 fill-black" />
                Réserver maintenant
              </a>

              <button
                onClick={handleScrollToVehicles}
                className="flex items-center justify-center gap-2 px-8 py-5 bg-zinc-900 hover:bg-zinc-800 border border-white/10 hover:border-lime-405/30 text-white font-sans font-semibold text-base tracking-wide rounded-xl cursor-pointer transition-all duration-300"
              >
                Voir la flotte
                <ArrowRight className="w-5 h-5 text-lime-400" />
              </button>
            </motion.div>

            {/* Service badges / micro assurances */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 w-full max-w-md border-t border-white/10 pt-8"
            >
              <div className="flex flex-col gap-1">
                <span className="font-display font-black text-2xl text-white">0%</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-lime-400">Frais Cachés</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display font-black text-2xl text-white">10min</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-lime-400">Remise Clés</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display font-black text-2xl text-white">7j/7</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-lime-400">Support Client</span>
              </div>
            </motion.div>

          </div>

          {/* Graphic Side: Interactive Luxury Hero Showcase (Col 8-12) */}
          <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-md glass-effect-premium rounded-3xl p-6 shadow-2xl overflow-hidden border border-lime-400/20"
            >
              {/* Highlight vehicle badge */}
              <div className="absolute top-4 right-4 bg-lime-400/90 text-black px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
                COUP DE COEUR
              </div>

              {/* Vehicle Title */}
              <div className="mb-4">
                <span className="text-[11px] font-bold tracking-wider uppercase text-zinc-400 font-mono">BMW M Performance</span>
                <h3 className="text-2xl font-display font-bold text-white uppercase mt-1">Série 1 - 120i M Sport</h3>
              </div>

              {/* Photo */}
              <div className="relative h-48 rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 mb-5 group">
                <img 
                  src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80" 
                  alt="BMW Série 1" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 to-transparent" />
              </div>

              {/* Specs inline grid */}
              <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
                <div className="p-3 rounded-xl bg-zinc-950 border border-white/5 flex flex-col">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase">Puissance</span>
                  <span className="font-bold text-white mt-0.5">178 CV Couplé</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-950 border border-white/5 flex flex-col">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase">Boîte</span>
                  <span className="font-bold text-white mt-0.5">Auto Sport</span>
                </div>
              </div>

              {/* Prices summary footer */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div>
                  <span className="text-xs text-zinc-500 block">Location à partir de</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl font-display font-black text-lime-400">120€</span>
                    <span className="text-xs text-zinc-400">/ jour</span>
                  </div>
                </div>
                
                <button
                  onClick={handleScrollToVehicles}
                  className="px-5 py-3 bg-zinc-900 hover:bg-neutral-800 border border-white/10 rounded-xl text-xs font-semibold text-lime-400 hover:text-white transition-all duration-200"
                >
                  Louer maintenant
                </button>
              </div>

              {/* Absolute glass decorative lines */}
              <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-lime-400/10 rounded-full blur-2xl" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
