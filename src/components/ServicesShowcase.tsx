import React, { useState } from 'react';
import { ArrowRight, Check, MessageCircle, X } from 'lucide-react';
import { SERVICE_BLOCKS, ServiceBlock } from '../data/servicesData';
import {
  buildServiceWhatsAppUrl,
  countBlockServices,
  filterBlockSubgroups,
} from '../utils/p360Logic';

interface ServicesShowcaseProps {
  onRequestService: (serviceLabel: string, suggestedPackage: string) => void;
}

export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({
  onRequestService,
}) => {
  const [detailBlock, setDetailBlock] = useState<ServiceBlock | null>(null);
  const [activeSubgroupId, setActiveSubgroupId] = useState<string>('all');

  const openBlockDetail = (block: ServiceBlock) => {
    setDetailBlock(block);
    setActiveSubgroupId('all');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2">
        <div>
          <span className="font-label text-xs font-semibold text-dark-primary uppercase tracking-wider block">
            Nos Services
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-4xl font-extrabold text-dark-on-surface mt-0.5 text-balance">
            Nos trois pôles d’expertise
          </h2>
        </div>
        <p className="text-sm text-dark-on-surface-variant max-w-md">
          L’essentiel de nos prestations en trois pôles clairs. Commandez directement sur WhatsApp P360°.
        </p>
      </div>

      {/* Stage 3 cases façon cartes sombres sur halo rouge P360° */}
      <div className="relative rounded-2xl border border-dark-outline-variant bg-[#080808] p-4 sm:p-6 md:p-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 44%, rgba(225, 6, 0, 0.28), rgba(120, 8, 4, 0.14) 55%, transparent 80%)',
          }}
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {SERVICE_BLOCKS.map((block, index) => {
            const totalItems = countBlockServices(block);
            const isHighlighted = index === 2;
            const unitLabel = block.id === 'imprimerie-supports' ? 'supports' : 'prestations';

            return (
              <article
                key={block.id}
                className={`rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-6 backdrop-blur-md border transition-colors ${
                  isHighlighted
                    ? 'bg-gradient-to-b from-[#1E0B0A]/92 via-[#120B0B]/92 to-[#0D0D0D]/95 border-p360-red/70 shadow-[0_18px_44px_rgba(225,6,0,0.22)]'
                    : 'bg-[#101010]/90 border-white/12 hover:border-p360-red/45'
                }`}
              >
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center gap-2 font-label text-xs font-semibold text-dark-primary tabular-nums">
                      <span>{block.kicker}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {totalItems} {unitLabel}
                      </span>
                    </div>
                    <h3 className="font-headline text-xl sm:text-[22px] leading-snug font-extrabold text-dark-on-surface mt-2">
                      {block.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-dark-on-surface-variant leading-relaxed mt-2">
                      {block.summary}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-2 border-t border-white/10">
                    {block.summaryBullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-dark-on-surface leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="w-5 h-5 rounded-full bg-p360-red/20 border border-p360-red/45 flex items-center justify-center shrink-0 mt-0.5"
                        >
                          <Check className="w-3 h-3 text-dark-primary" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openBlockDetail(block)}
                    className="min-h-[44px] w-full text-center font-label text-xs font-semibold text-dark-on-surface-variant hover:text-dark-on-surface underline underline-offset-4 decoration-p360-red/60 transition-colors"
                  >
                    Voir le détail ({totalItems} {unitLabel})
                  </button>

                  <a
                    href={buildServiceWhatsAppUrl(block.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] px-5 py-3 rounded-full bg-p360-red text-dark-on-primary-container font-label text-sm font-bold whitespace-nowrap shadow-[0_8px_22px_rgba(225,6,0,0.3)] hover:brightness-110 active:scale-[0.98] transition flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Commander un service</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal détail complet sur demande */}
      {detailBlock && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-detail-title"
          onClick={() => setDetailBlock(null)}
        >
          <div
            className="w-full sm:max-w-2xl rounded-t-2xl sm:rounded-2xl bg-dark-surface-container border border-dark-outline-variant overflow-hidden max-h-[88vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 border-b border-dark-outline-variant flex items-start justify-between gap-4 bg-p360-black/50">
              <div>
                <span className="font-label text-xs font-semibold text-dark-primary block">
                  {detailBlock.kicker}
                </span>
                <h3
                  id="service-detail-title"
                  className="font-headline text-xl font-extrabold text-dark-on-surface mt-1"
                >
                  {detailBlock.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailBlock(null)}
                aria-label="Fermer les détails du service"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:border-p360-red transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
              {detailBlock.subgroups.length > 1 && (
                <div
                  className="flex items-center gap-1.5 overflow-x-auto pb-1"
                  role="tablist"
                  aria-label={`Catégories de ${detailBlock.title}`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeSubgroupId === 'all'}
                    onClick={() => setActiveSubgroupId('all')}
                    className={`min-h-[40px] px-3.5 py-2 rounded-lg font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      activeSubgroupId === 'all'
                        ? 'bg-p360-red text-dark-on-primary-container'
                        : 'bg-p360-black text-dark-on-surface-variant border border-dark-outline-variant hover:text-dark-on-surface'
                    }`}
                  >
                    Tout voir ({countBlockServices(detailBlock)})
                  </button>
                  {detailBlock.subgroups.map((group) => (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={activeSubgroupId === group.id}
                      onClick={() => setActiveSubgroupId(group.id)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-lg font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        activeSubgroupId === group.id
                          ? 'bg-p360-red text-dark-on-primary-container'
                          : 'bg-p360-black text-dark-on-surface-variant border border-dark-outline-variant hover:text-dark-on-surface'
                      }`}
                    >
                      {group.title} ({group.items.length})
                    </button>
                  ))}
                </div>
              )}

              <div className="space-y-5">
                {filterBlockSubgroups(detailBlock.subgroups, activeSubgroupId).map((group) => (
                  <div key={group.id} className="space-y-2.5">
                    <h4 className="font-title text-sm font-bold text-dark-primary">
                      {group.title}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {group.items.map((item) => (
                        <div
                          key={`${group.id}-${item.number}-${item.title}`}
                          className="rounded-lg border border-dark-outline-variant bg-p360-black/55 p-3 space-y-1.5"
                        >
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-xs font-semibold text-dark-primary tabular-nums shrink-0">
                              {item.number}
                            </span>
                            <h5 className="font-title text-sm font-bold text-dark-on-surface">
                              {item.title}
                            </h5>
                          </div>
                          <p className="text-xs text-dark-on-surface-variant leading-relaxed">
                            {item.description}
                          </p>
                          <div className="pt-1 flex items-center gap-4">
                            <a
                              href={buildServiceWhatsAppUrl(`${detailBlock.title} — ${item.title}`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[44px] inline-flex items-center gap-1 text-xs font-label font-semibold text-dark-primary hover:text-dark-on-surface underline underline-offset-4"
                            >
                              <span>Commander</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </a>
                            <button
                              type="button"
                              onClick={() => {
                                onRequestService(
                                  `${detailBlock.title} — ${item.title}`,
                                  detailBlock.suggestedPackage
                                );
                                setDetailBlock(null);
                              }}
                              className="min-h-[44px] inline-flex items-center text-xs font-label text-dark-on-surface-variant hover:text-dark-on-surface"
                            >
                              Souscrire
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-5 border-t border-dark-outline-variant bg-p360-black/60 flex flex-col sm:flex-row gap-2.5">
              <a
                href={buildServiceWhatsAppUrl(detailBlock.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] px-5 py-2.5 rounded-full bg-p360-red text-dark-on-primary-container font-label text-sm font-bold flex items-center justify-center gap-2 hover:brightness-110 transition"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Commander sur WhatsApp (+243 835109601)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
