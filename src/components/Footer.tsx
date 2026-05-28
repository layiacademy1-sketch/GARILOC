import React from 'react';
import { Car, Send, MessageSquare, Phone, ChevronRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickNav = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Nos véhicules', href: '#vehicules' },
    { label: 'Conditions', href: '#conditions' },
    { label: 'Pourquoi nous', href: '#pourquoi-nous' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-neutral-950 border-t border-white/5 pt-20 pb-8 text-zinc-400 relative overflow-hidden">
      
      {/* Subtle bottom green neon glow */}
      <div className="absolute -bottom-10 right-0 w-96 h-96 bg-lime-400/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Col 1: Brand Info (4 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-neutral-850 flex items-center justify-center">
                <Car className="w-4 h-4 text-lime-400" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-white">
                GARI<span className="text-lime-400 neon-text-shadow">LOC</span>
              </span>
            </div>

            <p className="text-xs text-zinc-500 font-light leading-relaxed max-w-sm">
              Votre agence de location de véhicules premium et sportifs de confiance sur Tarbes et ses alentours. Des véhicules récents, propres et performants au meilleur prix du marché.
            </p>

            <div className="space-y-2 text-xs font-mono">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-lime-400" />
                <span className="text-zinc-400">06 32 75 01 69</span>
              </p>
              <p className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-lime-400" />
                <span className="text-zinc-400">Support Client WhatsApp 7j/7</span>
              </p>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-white uppercase text-xs tracking-wider">Plan du Site</h4>
            <ul className="space-y-2.5 text-xs">
              {quickNav.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="hover:text-lime-400 transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-lime-400 transition-colors" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Assistance / Agence Information (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-white uppercase text-xs tracking-wider">Horaires de l'Agence</h4>
            <ul className="space-y-2 text-xs font-mono text-zinc-500">
              <li className="flex justify-between border-b border-white/5 pb-1.5 text-zinc-400">
                <span>Lundi - Vendredi</span>
                <span>08:00 - 20:30</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1.5 text-zinc-400">
                <span>Samedi</span>
                <span>08:30 - 20:00</span>
              </li>
              <li className="flex justify-between text-lime-400/80">
                <span>Dimanche</span>
                <span>09:00 - 19:00</span>
              </li>
            </ul>
            <p className="text-[10px] text-zinc-600 font-sans leading-relaxed">
              * Veuillez effectuer vos demandes sur WhatsApp en dehors des heures d’ouverture habituelles. Nos équipes s'efforcent de vous répondre au plus vite.
            </p>
          </div>

        </div>

        {/* Immersive UI Condition Pills & Badges row */}
        <div className="flex flex-wrap items-center gap-y-4 gap-x-8 py-6 my-6 border-b border-white/5 text-zinc-400">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-nowrap">
            <span className="text-lime-400 font-bold">●</span> Nettoyage Inclus
          </div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-nowrap">
            <span className="text-lime-400 font-bold">●</span> Carburant OK
          </div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-nowrap font-sans">
            <span className="text-lime-400 font-bold">●</span> Documents OK
          </div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-nowrap">
            <span className="text-lime-400 font-bold">●</span> Caution Obligatoire
          </div>
          <div className="sm:ml-auto text-xs font-mono text-zinc-500">
            Propulsé par <span className="text-lime-400 font-bold font-display">GARILOC</span>
          </div>
        </div>

        {/* Lower row: Copyright and Legal */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <p className="font-sans font-medium text-white">
              © {currentYear} GARILOC – Location de véhicules
            </p>
            <p className="text-zinc-600 text-[10px] hidden sm:block">|</p>
            <p className="text-zinc-500 text-[10px] font-mono hover:text-white transition-colors cursor-pointer">
              Mentions Légales & CGV de Location
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-600">Tarbes & Alentours</span>
            <div className="w-1.5 h-1.5 bg-lime-400 rounded-full" />
          </div>

        </div>

      </div>
    </footer>
  );
}
