import React, { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltips briefly after load
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4500);

    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 10000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  const whatsappNumber = '33632750169';
  const textMessage = encodeURIComponent("Bonjour GARILOC, je souhaiterais louer un véhicule chez vous !");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${textMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Interactive Tooltip Badge */}
      <div 
        className={`px-4 py-2 bg-zinc-900 border border-lime-400/20 text-white rounded-xl shadow-2xl text-xs font-sans font-medium transition-all duration-300 transform origin-right ${
          showTooltip 
            ? 'opacity-100 scale-100 translate-x-0' 
            : 'opacity-0 scale-90 translate-x-4 pointer-events-none'
        }`}
      >
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-ping shrink-0" />
          Besoin d'aide ? <strong>Réponse instantanée</strong>
        </span>
      </div>

      {/* Main Floating Neon Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter GARILOC sur WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        className="relative w-14 h-14 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-white hover:to-white text-black rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-lime-400/35 cursor-pointer border border-lime-400/40 group overflow-hidden"
      >
        <MessageSquare className="w-6 h-6 fill-black group-hover:scale-105 transition-transform" />
        
        {/* Subtle pulsing background wave */}
        <div className="absolute -inset-1 bg-lime-400/10 rounded-full animate-ping opacity-70 pointer-events-none" />
      </a>
    </div>
  );
}
