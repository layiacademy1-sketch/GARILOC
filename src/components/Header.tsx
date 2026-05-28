import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, Car, Smartphone } from 'lucide-react';

interface HeaderProps {
  onOpenPwa: () => void;
  showPwaBtn: boolean;
}

export default function Header({ onOpenPwa, showPwaBtn }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Nos véhicules', href: '#vehicules' },
    { label: 'Conditions', href: '#conditions' },
    { label: 'Pourquoi nous', href: '#pourquoi-nous' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  const whatsappNumber = '33632750169';
  const headerMessage = encodeURIComponent('Bonjour GARILOC, je souhaiterais obtenir des informations concernant la location d’un de vos véhicules.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${headerMessage}`;

  return (
    <header 
      id="header-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-neutral-950/90 backdrop-blur-md border-b border-white/5 py-4 shadow-xl' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a 
            href="#accueil" 
            onClick={(e) => handleNavClick(e, '#accueil')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-900 border border-neutral-800 group-hover:border-lime-400/40 transition-colors">
              <Car className="w-5 h-5 text-lime-400 group-hover:scale-110 transition-transform" />
              <div className="absolute -inset-0.5 bg-lime-400/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-display font-bold text-2xl tracking-wider text-white">
              GARI<span className="text-lime-400 neon-text-shadow">LOC</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-sans text-sm font-medium text-zinc-400 hover:text-lime-400 tracking-wide transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-lime-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Call to Actions */}
          <div className="hidden md:flex items-center gap-3">
            {showPwaBtn && (
              <button
                onClick={onOpenPwa}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wide text-zinc-300 hover:text-white bg-zinc-900/50 hover:bg-zinc-900 border border-white/10 rounded-lg transition-all duration-200"
              >
                <Smartphone className="w-3.5 h-3.5 text-lime-400" />
                Installer l'App
              </button>
            )}
            
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-black font-sans font-bold text-sm tracking-wide rounded-lg cursor-pointer transform hover:-translate-y-0.5 transition-all duration-250 neon-btn-glow"
            >
              <MessageSquare className="w-4 h-4 fill-black" />
              Réserver sur WhatsApp
            </a>
          </div>

          {/* Mobile Actions and Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            {showPwaBtn && (
              <button
                onClick={onOpenPwa}
                aria-label="PWA installer"
                className="p-2 bg-zinc-900 border border-white/5 rounded-lg text-lime-400 hover:text-white transition-colors"
              >
                <Smartphone className="w-5 h-5" />
              </button>
            )}
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white bg-zinc-900/40 border border-white/5 rounded-lg focus:outline-none focus:ring-1 focus:ring-lime-400/50"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div 
        className={`fixed inset-0 top-[72px] bg-neutral-950/98 backdrop-blur-lg z-40 md:hidden flex flex-col justify-between transition-all duration-300 border-t border-white/5 ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="px-6 py-8 flex flex-col gap-6">
          <p className="text-xs font-display font-semibold uppercase tracking-widest text-zinc-500 border-b border-white/5 pb-2">Navigation Agence</p>
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-display text-xl font-bold text-zinc-300 hover:text-lime-400 tracking-wide flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-xs text-lime-400/40">0{navItems.indexOf(item) + 1}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="p-6 bg-zinc-950 border-t border-white/5 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 bg-lime-400 rounded-full animate-ping" />
            <span className="text-xs text-zinc-400">Agence ouverte de 8:00 à 21:00</span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-4 bg-lime-400 hover:bg-lime-300 text-black font-sans font-extrabold text-base tracking-wide rounded-xl shadow-lg hover:shadow-lime-400/20 transition-all duration-300"
          >
            <MessageSquare className="w-5 h-5 fill-black" />
            Réserver sur WhatsApp
          </a>

          {showPwaBtn && (
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenPwa();
              }}
              className="flex items-center justify-center gap-2 w-full py-3 bg-zinc-900 border border-white/10 text-zinc-300 font-sans font-semibold text-sm rounded-xl transition-all"
            >
              <Smartphone className="w-4 h-4 text-lime-400" />
              Installer l'application sur mobile
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
