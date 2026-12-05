import React from 'react';
import { Check, X, ArrowRight } from 'lucide-react';
import { CatalogueItem, PackageItem } from '../data/p360Data';
import { ResilientImage } from './ResilientImage';

export type DetailModalState =
  | { type: 'package'; item: PackageItem }
  | { type: 'catalogue'; item: CatalogueItem }
  | null;

interface DetailModalProps {
  modal: DetailModalState;
  onClose: () => void;
  onSelectPackage: (packageSelectValue: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  modal,
  onClose,
  onSelectPackage,
}) => {
  if (!modal) return null;

  const isPackage = modal.type === 'package';
  const title = isPackage ? modal.item.name : modal.item.title;
  const subtitle = isPackage ? modal.item.audience : modal.item.category;
  const image = modal.item.image;
  const video = isPackage ? modal.item.video : undefined;
  const alt = modal.item.alt;
  const targetPackage = isPackage
    ? modal.item.selectValue
    : modal.item.suggestedPackage;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl bg-dark-surface-container border border-dark-outline-variant overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 sm:h-56 shrink-0 bg-black">
          {video ? (
            <video
              src={`${video}#t=0.1`}
              controls
              playsInline
              preload="metadata"
              aria-label={alt}
              className="w-full h-full object-cover bg-black"
            />
          ) : (
            <>
              <ResilientImage
                src={image}
                alt={alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container via-black/35 to-transparent" />
              <div className="absolute bottom-3 left-5 right-5">
                <span className="font-label text-xs font-semibold text-dark-primary block">
                  {subtitle}
                </span>
                <h3
                  id="detail-modal-title"
                  className="font-headline text-xl font-bold text-dark-on-surface"
                >
                  {title}
                </h3>
              </div>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer les détails"
            className="absolute top-3 right-3 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-p360-black/80 text-dark-on-surface border border-dark-outline-variant hover:bg-p360-black transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          {video && (
            <div>
              <span className="font-label text-xs font-semibold text-dark-primary block">
                {subtitle}
              </span>
              <h3
                id="detail-modal-title"
                className="font-headline text-xl font-bold text-dark-on-surface"
              >
                {title}
              </h3>
            </div>
          )}
          <p className="text-sm leading-relaxed text-dark-on-surface-variant">
            {isPackage ? modal.item.ticketRate : modal.item.description}
          </p>

          <div>
            <h4 className="font-title text-sm font-bold text-dark-on-surface mb-2.5">
              {isPackage ? 'Prestations incluses avec vos Tickets' : 'Formats & réalisations P360°'}
            </h4>
            <ul className="space-y-2">
              {(isPackage ? modal.item.deliverables : modal.item.formats).map((entry) => (
                <li
                  key={entry}
                  className="flex items-start gap-2.5 text-sm text-dark-on-surface"
                >
                  <Check
                    className="w-4 h-4 text-dark-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                onSelectPackage(targetPackage);
                onClose();
              }}
              className="w-full min-h-[44px] py-3 px-5 rounded-full bg-p360-red text-dark-on-primary-container font-label text-sm font-bold flex items-center justify-center gap-2 hover:brightness-110 transition"
            >
              <span>{isPackage ? 'Souscrire à ce package' : 'Demander via Souscription Pro'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
