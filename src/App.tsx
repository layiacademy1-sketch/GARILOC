import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import VehiclesList from './components/VehiclesList';
import Conditions from './components/Conditions';
import WhyUs from './components/WhyUs';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VehicleModal from './components/VehicleModal';
import PWAInstall from './components/PWAInstall';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { Vehicle } from './types';

export default function App() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isPwaModalOpen, setIsPwaModalOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  // Listen for Progressive Web App installation prompt
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e);
      // Optionally show a custom header PWA button helper
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    const handleAppInstalled = () => {
      console.log('GARILOC App was successfully installed!');
      setDeferredPrompt(null);
    };

    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleTriggerPwaInstall = async () => {
    if (!deferredPrompt) return;
    
    // Show the browser install prompt
    deferredPrompt.prompt();
    
    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to installation: ${outcome}`);
    
    // We've used the prompt, and can't use it again
    setDeferredPrompt(null);
    setIsPwaModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-zinc-100 font-sans selection:bg-lime-400 selection:text-black antialiased">
      
      {/* 1. Header Navigation and Links */}
      <Header 
        onOpenPwa={() => setIsPwaModalOpen(true)} 
        showPwaBtn={true} // Always show so iPhone users can read the manual too!
      />

      {/* 2. Hero banner */}
      <Hero />

      {/* 3. Nos véhicules and Grid Cards */}
      <VehiclesList onSelectVehicle={(v) => setSelectedVehicle(v)} />

      {/* 4. Rental Conditions & safety checklists */}
      <Conditions />

      {/* 5. Pourquoi nous & value panels */}
      <WhyUs />

      {/* 6. Customer Reviews Trust builder */}
      <Reviews />

      {/* 7. Contact section and Whatsapp generator Form */}
      <Contact />

      {/* 8. Footer copyright and legal labels */}
      <Footer />

      {/* 9. Floating WhatsApp Button visible everywhere */}
      <FloatingWhatsApp />

      {/* 10. Conditional Popups: Interactive Detail Gallery Modal */}
      {selectedVehicle && (
        <VehicleModal 
          vehicle={selectedVehicle} 
          onClose={() => setSelectedVehicle(null)} 
        />
      )}

      {/* 11. Conditional Popups: PWA Installation drawer helper */}
      <PWAInstall 
        isOpen={isPwaModalOpen} 
        onClose={() => setIsPwaModalOpen(false)} 
        deferredPrompt={deferredPrompt}
        onTriggerInstall={handleTriggerPwaInstall}
      />

    </div>
  );
}
