import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Share, Smartphone, X, WifiOff, Download } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallModalProps {
  isOpen: boolean;
  isIOS: boolean;
  isInstallable?: boolean;
  onNativeInstall?: () => Promise<void>;
  onClose: () => void;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  isOpen,
  isIOS,
  isInstallable = false,
  onNativeInstall,
  onClose,
}) => {
  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-dark-surface-container border border-dark-outline-variant p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-dark-outline-variant mx-auto sm:hidden" />
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-p360-red text-dark-on-primary-container flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="pwa-install-title"
                className="font-headline text-lg font-bold text-dark-on-surface"
              >
                Installer P360° App
              </h3>
              <p className="text-sm text-dark-on-surface-variant">
                Accès rapide Android &amp; mobile, disponible hors ligne
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre d'installation"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {isInstallable && onNativeInstall ? (
          <div className="space-y-3 bg-dark-surface-container-low rounded-xl p-4 border border-dark-outline-variant">
            <p className="text-sm text-dark-on-surface leading-relaxed">
              Installez P360° directement sur votre appareil Android ou bureau pour ouvrir l&apos;application en mode plein écran et générer vos dossiers PDF même hors connexion.
            </p>
            <button
              type="button"
              onClick={async () => {
                await onNativeInstall();
                onClose();
              }}
              className="w-full min-h-[44px] py-2.5 px-5 rounded-full bg-p360-red text-dark-on-primary-container font-label text-sm font-bold inline-flex items-center justify-center gap-2 hover:brightness-110 transition"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Installer maintenant</span>
            </button>
          </div>
        ) : isIOS ? (
          <ol className="space-y-3 text-sm text-dark-on-surface bg-dark-surface-container-low rounded-xl p-4 border border-dark-outline-variant">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-p360-red text-dark-on-primary-container text-xs font-bold flex items-center justify-center shrink-0">
                1
              </span>
              <span>
                Appuyez sur le bouton <strong className="inline-flex items-center gap-1 text-dark-primary">Partager <Share className="w-3.5 h-3.5" aria-hidden="true" /></strong> dans la barre Safari.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-p360-red text-dark-on-primary-container text-xs font-bold flex items-center justify-center shrink-0">
                2
              </span>
              <span>
                Faites défiler et sélectionnez <strong className="text-dark-primary">Sur l&apos;écran d&apos;accueil</strong>.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-p360-red text-dark-on-primary-container text-xs font-bold flex items-center justify-center shrink-0">
                3
              </span>
              <span>
                Confirmez en appuyant sur <strong className="text-dark-primary">Ajouter</strong>.
              </span>
            </li>
          </ol>
        ) : (
          <ol className="space-y-3 text-sm text-dark-on-surface bg-dark-surface-container-low rounded-xl p-4 border border-dark-outline-variant">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-p360-red text-dark-on-primary-container text-xs font-bold flex items-center justify-center shrink-0">
                1
              </span>
              <span>
                Sur Android Chrome, ouvrez le menu (<strong className="text-dark-primary">⋮</strong>) en haut à droite du navigateur.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-p360-red text-dark-on-primary-container text-xs font-bold flex items-center justify-center shrink-0">
                2
              </span>
              <span>
                Touchez <strong className="inline-flex items-center gap-1 text-dark-primary"><Download className="w-3.5 h-3.5" aria-hidden="true" /> Installer l&apos;application</strong> ou <strong>Ajouter à l&apos;écran d&apos;accueil</strong>.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-p360-red text-dark-on-primary-container text-xs font-bold flex items-center justify-center shrink-0">
                3
              </span>
              <span>
                Validez l&apos;ajout : l&apos;application Android P360° apparaît sur votre écran d&apos;accueil avec raccourcis rapides.
              </span>
            </li>
          </ol>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[44px] py-2.5 px-5 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-sm font-bold hover:border-dark-primary transition"
        >
          Fermer
        </button>
      </div>
    </div>,
    document.body
  );
};

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome !== 'accepted') {
        setShowGuide(true);
      }
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Installer l'application P360° sur Android ou mobile"
        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-2.5 sm:px-3.5 rounded-full bg-white/[0.06] border border-white/15 text-white hover:border-dark-primary/60 hover:bg-white/[0.1] active:scale-[0.97] transition-all shrink-0"
      >
        <Smartphone className="w-4 h-4 text-dark-primary shrink-0" aria-hidden="true" />
        <span className="hidden md:inline font-label text-xs font-semibold whitespace-nowrap">
          App Android
        </span>
      </button>

      <PWAInstallModal
        isOpen={showGuide}
        isIOS={isIOS}
        isInstallable={isInstallable}
        onNativeInstall={async () => {
          await install();
        }}
        onClose={() => setShowGuide(false)}
      />
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-4 left-4 right-4 sm:right-auto z-50 flex items-center gap-2.5 rounded-xl bg-dark-surface-container-high border border-dark-primary/50 px-4 py-2.5 text-xs font-medium text-dark-on-surface shadow-lg"
    >
      <WifiOff className="w-4 h-4 text-dark-primary shrink-0" aria-hidden="true" />
      <span>Mode hors ligne — Les fiches et la génération PDF restent disponibles.</span>
    </div>
  );
};
