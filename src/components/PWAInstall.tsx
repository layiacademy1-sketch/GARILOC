import React, { useState } from 'react';
import { X, Smartphone, ArrowDown, Share2, PlusSquare, CheckCircle, Info, ExternalLink } from 'lucide-react';

interface PWAInstallProps {
  isOpen: boolean;
  onClose: () => void;
  deferredPrompt: any;
  onTriggerInstall: () => void;
}

export default function PWAInstall({ isOpen, onClose, deferredPrompt, onTriggerInstall }: PWAInstallProps) {
  const [activeTab, setActiveTab] = useState<'ios' | 'android'>('ios');
  const [installCompleted, setInstallCompleted] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/90 backdrop-blur-md">
      <div 
        className="relative w-full max-w-lg bg-zinc-950 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close trigger */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-neutral-900 border border-white/5 rounded-full text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Section Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center mx-auto mb-4">
            <Smartphone className="w-6 h-6 text-lime-400" />
          </div>
          <h3 className="font-display font-extrabold text-xl sm:text-2xl uppercase text-white tracking-tight">
            Installer l'App <span className="text-lime-400">GARILOC</span>
          </h3>
          <p className="text-xs text-zinc-500 font-sans mt-2 max-w-sm mx-auto">
            Accédez à notre flotte automobile en un clic directement depuis votre écran d’accueil, hors connexion et à pleine vitesse.
          </p>
        </div>

        {/* Support Platform Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-900 border border-white/5 rounded-xl mb-6 font-display text-xs font-bold">
          <button
            onClick={() => setActiveTab('ios')}
            className={`py-2.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'ios'
                ? 'bg-lime-400 text-black'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            iPhone (iOS)
          </button>
          <button
            onClick={() => setActiveTab('android')}
            className={`py-2.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'android'
                ? 'bg-lime-400 text-black'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Android / Autres
          </button>
        </div>

        {/* iOS Step Guide */}
        {activeTab === 'ios' && (
          <div className="space-y-4 text-xs font-sans text-zinc-300">
            <div className="p-4 bg-lime-400/5 border border-lime-400/20 rounded-2xl flex items-center gap-3">
              <Info className="w-5 h-5 text-lime-400 shrink-0" />
              <p className="text-[11px] leading-relaxed">
                Sur iOS, l’installation s’effectue via le navigateur <strong>Safari original</strong> sur votre iPhone.
              </p>
            </div>

            <ol className="space-y-4.5">
              <li className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-zinc-900 border border-white/10 text-lime-400 font-bold flex items-center justify-center shrink-0">1</div>
                <div className="pt-0.5">
                  <p className="font-bold text-white uppercase text-[10px] tracking-wider font-mono">Étape 1</p>
                  <p className="text-zinc-400 mt-1">
                    Cliquez sur l'icône de <strong>Partage</strong> (<Share2 className="w-3.5 h-3.5 inline text-blue-400" />) dans la barre d'outils inférieure de Safari.
                  </p>
                </div>
              </li>

              <li className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-zinc-900 border border-white/10 text-lime-400 font-bold flex items-center justify-center shrink-0">2</div>
                <div className="pt-0.5">
                  <p className="font-bold text-white uppercase text-[10px] tracking-wider font-mono">Étape 2</p>
                  <p className="text-zinc-400 mt-1">
                    Faites défiler le menu des options vers le bas et sélectionnez l'option <strong>Sur l'écran d'accueil</strong> (<PlusSquare className="w-3.5 h-3.5 inline text-zinc-300" />).
                  </p>
                </div>
              </li>

              <li className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-zinc-900 border border-white/10 text-lime-400 font-bold flex items-center justify-center shrink-0">3</div>
                <div className="pt-0.5">
                  <p className="font-bold text-white uppercase text-[10px] tracking-wider font-mono">Étape 3</p>
                  <p className="text-zinc-400 mt-1">
                    Cliquez sur <strong>Ajouter</strong> en haut à droite. L'icône de GARILOC est créée !
                  </p>
                </div>
              </li>
            </ol>
          </div>
        )}

        {/* Android Step Guide */}
        {activeTab === 'android' && (
          <div className="space-y-5 text-xs text-zinc-300">
            {deferredPrompt ? (
              /* One-click native installation panel */
              <div className="text-center p-6 bg-zinc-900 border border-lime-400/20 rounded-2xl space-y-4">
                <CheckCircle className="w-10 h-10 text-lime-400 mx-auto" />
                <div>
                  <h4 className="font-display font-medium text-white uppercase tracking-wide text-sm">Votre appareil est compatible !</h4>
                  <p className="text-zinc-400 text-[11px] mt-1">Vous pouvez installer GARILOC de manière native sur votre téléphone en un seul clic.</p>
                </div>

                <button
                  onClick={onTriggerInstall}
                  className="px-6 py-3 bg-lime-400 hover:bg-lime-350 text-black font-sans font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-lg hover:shadow-lime-400/20 transition-all w-full"
                >
                  Installer en 1 clic
                </button>
              </div>
            ) : (
              /* Instructions for general Chrome install */
              <div className="space-y-4.5">
                <div className="p-4 bg-zinc-900 border border-white/5 rounded-2xl">
                  <p className="text-[11px] leading-relaxed text-zinc-400">
                    Si le bouton d’installation automatique ne s'affiche pas, vous pouvez installer l'application de cette façon :
                  </p>
                </div>

                <ol className="space-y-4">
                  <li className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-zinc-900 border border-white/10 text-lime-400 font-bold flex items-center justify-center shrink-0">1</div>
                    <div className="pt-0.5">
                      <p className="font-bold text-white uppercase text-[10px] tracking-wider font-mono">Étape 1</p>
                      <p className="text-zinc-400 mt-1">
                        Ouvrez le menu d'options de Google Chrome (les <strong>trois petits points verticaux</strong> en haut à droite).
                      </p>
                    </div>
                  </li>

                  <li className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-zinc-900 border border-white/10 text-lime-400 font-bold flex items-center justify-center shrink-0">2</div>
                    <div className="pt-0.5">
                      <p className="font-bold text-white uppercase text-[10px] tracking-wider font-mono">Étape 2</p>
                      <p className="text-zinc-400 mt-1">
                        Cliquez sur <strong>Installer l'application</strong> ou <strong>Ajouter à l'écran d'accueil</strong>.
                      </p>
                    </div>
                  </li>

                  <li className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-zinc-900 border border-white/10 text-lime-400 font-bold flex items-center justify-center shrink-0">3</div>
                    <div className="pt-0.5">
                      <p className="font-bold text-white uppercase text-[10px] tracking-wider font-mono">Étape 3</p>
                      <p className="text-zinc-400 mt-1">
                        Validez en cliquant sur <strong>Installer</strong> dans la fenêtre de confirmation qui apparaît.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            )}
          </div>
        )}

        {/* Modal Bottom Actions */}
        <div className="mt-8 pt-4 border-t border-white/5 text-center">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-zinc-905 hover:bg-zinc-900 border border-white/5 rounded-xl text-zinc-400 hover:text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            Fermer le guide
          </button>
        </div>

      </div>
    </div>
  );
}
