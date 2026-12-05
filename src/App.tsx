import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileEdit,
  Images,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Ticket,
} from 'lucide-react';
import {
  CATALOGUE_ITEMS,
  EVENTS,
  EventItem,
  LOGO_URL,
  PACKAGES,
  PackageItem,
  SHOWCASE_PHOTOS,
  SUBSCRIBER_TYPES,
  WHATSAPP_NUMBER,
} from './data/p360Data';
import {
  GeneratedSubscriptionResult,
  SubscriptionFormData,
  generateSubscriptionPDF,
} from './utils/pdfGenerator';
import {
  calculateTicketEstimate,
  EventReservation,
  getShowcasePosition,
  validateSubscriptionForm,
} from './utils/p360Logic';
import { ResilientImage } from './components/ResilientImage';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallModal';
import { DetailModal, DetailModalState } from './components/DetailModal';
import { ReservationModal } from './components/ReservationModal';
import { ServicesShowcase } from './components/ServicesShowcase';

const STORAGE_KEY = 'p360_last_subscription_v1';
const BOOKINGS_STORAGE_KEY = 'p360_event_reservations_v1';

const INITIAL_FORM: SubscriptionFormData = {
  subscriberType: 'Artiste',
  packageName: 'Package Artistes',
  entityName: '',
  managerName: '',
  phone: '',
  city: '',
  email: '',
  sector: '',
  objectives: '',
  budget: '',
  message: '',
};

type SectionKey = 'packages-mobile' | 'catalogue-mobile' | 'souscription-mobile' | 'evenements-mobile';

const BUDGET_PRESETS = ['150 $', '350 $', '750 $', '1 500 $+'];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionKey>('packages-mobile');
  const [activeShowcaseIndex, setActiveShowcaseIndex] = useState<number>(0);
  const [isShowcasePaused, setIsShowcasePaused] = useState<boolean>(false);
  const [detailModal, setDetailModal] = useState<DetailModalState>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [reservationsByEvent, setReservationsByEvent] = useState<Record<string, EventReservation>>(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, EventReservation>) : {};
    } catch {
      return {};
    }
  });

  const [formData, setFormData] = useState<SubscriptionFormData>(INITIAL_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<GeneratedSubscriptionResult | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as GeneratedSubscriptionResult) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const sectionIds: SectionKey[] = [
      'packages-mobile',
      'catalogue-mobile',
      'souscription-mobile',
      'evenements-mobile',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionKey);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isShowcasePaused) return;
    const timer = window.setInterval(() => {
      setActiveShowcaseIndex((prev) => (prev + 1) % SHOWCASE_PHOTOS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isShowcasePaused]);

  const handlePrevShowcase = () => {
    setActiveShowcaseIndex(
      (prev) => (prev - 1 + SHOWCASE_PHOTOS.length) % SHOWCASE_PHOTOS.length
    );
  };

  const handleNextShowcase = () => {
    setActiveShowcaseIndex((prev) => (prev + 1) % SHOWCASE_PHOTOS.length);
  };

  const activeShowcasePhoto = SHOWCASE_PHOTOS[activeShowcaseIndex];

  const choosePackage = (pkgName: string) => {
    setFormData((prev) => ({ ...prev, packageName: pkgName }));
    setConfirmation(null);
    setFormError(null);
    setActiveSection('souscription-mobile');
    const target = document.getElementById('souscription-mobile');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const chooseService = (serviceLabel: string, suggestedPackage: string) => {
    setFormData((prev) => ({
      ...prev,
      packageName: suggestedPackage,
      objectives: serviceLabel,
    }));
    setConfirmation(null);
    setFormError(null);
    setActiveSection('souscription-mobile');
    const target = document.getElementById('souscription-mobile');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToSection = (id: SectionKey) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const updateField = <K extends keyof SubscriptionFormData>(
    key: K,
    value: SubscriptionFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (formError) setFormError(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationError = validateSubscriptionForm(formData);
    if (validationError) {
      setFormError(validationError);
      return;
    }

    const result = generateSubscriptionPDF(formData);
    setConfirmation(result);
    setFormError(null);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleRedownloadPDF = () => {
    if (!confirmation) return;
    generateSubscriptionPDF(confirmation.formData, confirmation.reference);
  };

  const handleResetSubscription = () => {
    setConfirmation(null);
    setFormError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSaveReservation = (reservation: EventReservation) => {
    setReservationsByEvent((prev) => {
      const next = { ...prev, [reservation.eventId]: reservation };
      try {
        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleCancelReservation = (eventId: string) => {
    setReservationsByEvent((prev) => {
      const next = { ...prev };
      delete next[eventId];
      try {
        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const ticketEstimate = calculateTicketEstimate(formData.budget, formData.packageName);

  return (
    <div className="min-h-screen flex flex-col bg-p360-black text-dark-on-surface">
      {/* En-tête PWA responsive : mobile compact sans troncature + barre desktop 3 zones */}
      <header className="sticky top-0 z-40 h-16 bg-[#0B0B0B]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
        <div className="max-w-6xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
          {/* Zone 1 : Marque */}
          <a
            href="#top"
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 lg:flex-initial focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary rounded-md"
          >
            <svg className="w-0 h-0 absolute pointer-events-none" aria-hidden="true">
              <defs>
                <filter id="p360-red-icon" colorInterpolationFilters="sRGB">
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0.882  0 0 0 0 0.024  0 0 0 0 0  0 0 0 1 0"
                  />
                </filter>
              </defs>
            </svg>
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg overflow-hidden bg-transparent shrink-0 block">
              <ResilientImage
                src={LOGO_URL}
                alt="Logo POINT DE COMMUNICATION 360°"
                className="w-full h-full object-cover object-[54.6%_50%] scale-[1.75] [filter:url(#p360-red-icon)]"
                fallbackLabel="P360°"
              />
            </span>
            <div className="min-w-0">
              <span className="font-headline text-[14px] sm:text-[15px] font-extrabold tracking-tight text-white block leading-tight truncate">
                <span className="sm:hidden">P360°</span>
                <span className="hidden sm:inline">POINT DE COMMUNICATION 360°</span>
              </span>
              <span className="font-label text-[10px] font-semibold tracking-wider uppercase text-[#FF6A1A] block md:hidden leading-tight truncate">
                POINT D&apos;ACCÈS
              </span>
            </div>
          </a>

          {/* Zone 2 : Navigation Desktop */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold"
          >
            <a
              href="#packages-mobile"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('packages-mobile');
              }}
              className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-full transition-all ${
                activeSection === 'packages-mobile'
                  ? 'bg-p360-red text-white shadow-[0_2px_12px_rgba(225,6,0,0.45)]'
                  : 'text-white/70 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              Packages
            </a>
            <a
              href="#catalogue-mobile"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('catalogue-mobile');
              }}
              className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-full transition-all ${
                activeSection === 'catalogue-mobile'
                  ? 'bg-p360-red text-white shadow-[0_2px_12px_rgba(225,6,0,0.45)]'
                  : 'text-white/70 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              Catalogue
            </a>
            <a
              href="#souscription-mobile"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('souscription-mobile');
              }}
              className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-full transition-all ${
                activeSection === 'souscription-mobile'
                  ? 'bg-p360-red text-white shadow-[0_2px_12px_rgba(225,6,0,0.45)]'
                  : 'text-white/70 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              Souscrire
            </a>
            <a
              href="#evenements-mobile"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('evenements-mobile');
              }}
              className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-full transition-all ${
                activeSection === 'evenements-mobile'
                  ? 'bg-p360-red text-white shadow-[0_2px_12px_rgba(225,6,0,0.45)]'
                  : 'text-white/70 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              Événements
            </a>
          </nav>

          {/* Zone 3 : Actions directes Android & WhatsApp */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <PWAInstallButton />

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contacter P360° sur WhatsApp"
              className="group inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] sm:px-3.5 rounded-full bg-white/[0.05] border border-white/15 text-white hover:border-emerald-400/50 hover:bg-emerald-500/10 active:scale-[0.97] transition-all"
            >
              <MessageCircle
                className="w-4 h-4 text-emerald-400 transition-transform group-hover:scale-110"
                aria-hidden="true"
              />
              <span className="hidden sm:inline font-label text-xs font-semibold tracking-wide">
                WhatsApp
              </span>
            </a>

            <a
              href="#souscription-mobile"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('souscription-mobile');
              }}
              className="group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 rounded-full bg-gradient-to-r from-[#E10600] via-[#F22B13] to-[#FF6A1A] text-white font-label text-xs font-bold whitespace-nowrap shadow-[0_4px_20px_rgba(225,6,0,0.45)] hover:shadow-[0_6px_26px_rgba(255,106,26,0.55)] hover:brightness-110 active:scale-[0.97] transition-all"
            >
              <span>Devis 360°</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 pb-24 md:pb-16">
        {/* Hero Mégaphone */}
        <section className="relative overflow-hidden bg-[#080808] border-b border-dark-outline-variant">
          {/* Effet lumineux strié (fluted glass glow) */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute inset-0 hero-fluted-glow" />
            <div className="absolute inset-0 hero-fluted-ribs" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/25 to-[#080808]/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/35 to-transparent" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex flex-col justify-end lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
            <div className="lg:col-span-7 flex flex-col justify-between lg:justify-center gap-7">
              <div className="space-y-4">
                <h1 className="font-display text-[36px] leading-[1.06] sm:text-5xl lg:text-[56px] lg:leading-[1.05] font-extrabold tracking-tight text-white">
                  Propulsez Votre
                  <br />
                  Communication
                  <br />
                  à 360°.
                </h1>
                <p className="font-body text-sm sm:text-base leading-relaxed text-white/80 max-w-md text-pretty">
                  La communication à 360° réunit identité visuelle, impression grand format, production média, presse et campagnes digitales dans une stratégie unique et cohérente sur tous vos canaux.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:max-w-md lg:max-w-lg">
                <a
                  href="#souscription-mobile"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('souscription-mobile');
                  }}
                  className="inline-flex flex-1 min-h-[48px] items-center justify-center py-3 px-6 rounded-full bg-gradient-to-r from-[#E10600] via-[#F22B13] to-[#FF6A1A] text-white font-label text-sm font-bold whitespace-nowrap shadow-[0_10px_30px_rgba(225,6,0,0.35)] hover:brightness-110 active:scale-[0.98] transition"
                >
                  Souscrire maintenant
                </a>
                <a
                  href="#packages-mobile"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('packages-mobile');
                  }}
                  className="inline-flex flex-1 min-h-[48px] items-center justify-center py-3 px-6 rounded-full border border-white/25 bg-black/45 backdrop-blur-sm text-white font-label text-sm font-semibold whitespace-nowrap hover:bg-white/10 active:scale-[0.98] transition"
                >
                  Voir les Packages
                </a>
              </div>
            </div>

            {/* Panneau Desktop de synthèse 360° */}
            <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-black/55 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-5">
              <div>
                <span className="font-label text-xs font-semibold text-dark-primary block mb-1">
                  Système Point 360°
                </span>
                <h2 className="font-headline text-xl font-bold text-white">
                  Pôles activables par Tickets
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {CATALOGUE_ITEMS.map((pole) => (
                  <button
                    key={pole.id}
                    type="button"
                    onClick={() => setDetailModal({ type: 'catalogue', item: pole })}
                    className="text-left p-3.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-dark-primary/60 hover:bg-white/[0.08] transition-colors"
                  >
                    <span className="font-label text-xs font-semibold text-dark-primary block">
                      {pole.category}
                    </span>
                    <span className="font-title text-sm font-bold text-white block mt-0.5">
                      {pole.title}
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-white/65">
                Dossier PDF officiel généré instantanément et transmis via WhatsApp P360°.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 md:space-y-14 pt-6 md:pt-10">
          {/* Galerie 4 Photos Animée */}
          <section aria-label="Aperçu de nos réalisations" className="space-y-4">
            <div className="relative h-[300px] sm:h-[360px] flex items-center justify-center overflow-hidden select-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-6 bottom-6 rounded-full bg-p360-red/15 blur-3xl"
              />
              {SHOWCASE_PHOTOS.map((photo, idx) => {
                const slot = getShowcasePosition(idx, activeShowcaseIndex, SHOWCASE_PHOTOS.length);

                let positionClasses =
                  'z-10 opacity-35 border-white/10 [transform:translateX(0)_scale(0.70)] pointer-events-none';
                if (slot === 'active') {
                  positionClasses =
                    'z-30 opacity-100 border-white/35 shadow-[0_24px_60px_rgba(225,6,0,0.22),0_20px_50px_rgba(0,0,0,0.85)] [transform:translateX(0)_scale(1)]';
                } else if (slot === 'next') {
                  positionClasses =
                    'z-20 opacity-85 border-white/20 shadow-[0_14px_35px_rgba(0,0,0,0.75)] [transform:translateX(44%)_scale(0.84)_perspective(900px)_rotateY(-14deg)] sm:[transform:translateX(62%)_scale(0.84)_perspective(900px)_rotateY(-14deg)]';
                } else if (slot === 'prev') {
                  positionClasses =
                    'z-20 opacity-85 border-white/20 shadow-[0_14px_35px_rgba(0,0,0,0.75)] [transform:translateX(-44%)_scale(0.84)_perspective(900px)_rotateY(14deg)] sm:[transform:translateX(-62%)_scale(0.84)_perspective(900px)_rotateY(14deg)]';
                }

                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveShowcaseIndex(idx)}
                    aria-label={`Afficher ${photo.title}`}
                    className={`absolute w-[200px] sm:w-[240px] h-[268px] sm:h-[320px] rounded-2xl overflow-hidden border bg-dark-surface-container transition-all duration-700 ease-out focus-visible:outline-2 focus-visible:outline-dark-primary ${positionClasses}`}
                  >
                    <ResilientImage
                      src={photo.image}
                      alt={photo.alt}
                      className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'}`}
                      fallbackLabel={photo.title}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-black/70 backdrop-blur-md border-t border-white/10 px-3 py-2.5 text-center">
                      <span className="font-title text-xs sm:text-sm font-bold text-white block line-clamp-2 leading-snug">
                        {photo.title}
                      </span>
                      <span className="font-body text-[11px] text-white/75 block line-clamp-2 leading-snug">
                        {photo.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 rounded-full bg-dark-surface-container/90 backdrop-blur-md border border-white/15 shadow-lg max-w-full">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrevShowcase}
                    aria-label="Photo précédente"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-dark-on-surface hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsShowcasePaused((prev) => !prev)}
                    aria-label={
                      isShowcasePaused
                        ? 'Lire le diaporama'
                        : 'Mettre en pause le diaporama'
                    }
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-p360-red text-white hover:brightness-110 transition"
                  >
                    {isShowcasePaused ? (
                      <Play className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Pause className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNextShowcase}
                    aria-label="Photo suivante"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-dark-on-surface hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-2.5 min-w-0 pr-1">
                  <ResilientImage
                    src={activeShowcasePhoto.image}
                    alt={activeShowcasePhoto.alt}
                    className={`w-9 h-9 rounded-lg object-cover shrink-0 border border-white/15 ${activeShowcasePhoto.objectPosition || 'object-center'}`}
                  />
                  <div className="min-w-0 text-left">
                    <p className="font-title text-xs sm:text-sm font-bold text-dark-on-surface truncate max-w-[130px] sm:max-w-[210px]">
                      {activeShowcasePhoto.title}
                    </p>
                    <p className="font-body text-[11px] text-dark-on-surface-variant truncate max-w-[130px] sm:max-w-[210px]">
                      {activeShowcasePhoto.subtitle}
                    </p>
                  </div>
                  <span className="hidden sm:inline-block font-mono text-xs text-dark-primary tabular-nums pl-2 border-l border-white/10">
                    0{activeShowcaseIndex + 1}/0{SHOWCASE_PHOTOS.length}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Nos Packages */}
          <section id="packages-mobile" className="scroll-mt-20 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="font-headline text-[28px] leading-[34px] md:text-4xl font-extrabold text-dark-on-surface">
                Nos Packages
              </h2>
              <p className="text-xs sm:text-sm text-dark-on-surface-variant">
                Touchez un package pour voir les prestations incluses
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PACKAGES.map((pkg: PackageItem) => (
                <article
                  key={pkg.id}
                  className="bg-dark-surface-container rounded-lg overflow-hidden border border-dark-outline-variant flex flex-col hover:border-dark-primary/50 transition-colors"
                >
                  {pkg.video ? (
                    <div className="w-full h-36 sm:h-48 bg-black overflow-hidden">
                      <video
                        src={`${pkg.video}#t=0.1`}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={pkg.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDetailModal({ type: 'package', item: pkg })}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-dark-primary"
                      aria-label={`Ouvrir la fiche ${pkg.name}`}
                    >
                      <ResilientImage
                        src={pkg.image}
                        alt={pkg.alt}
                        className={`w-full h-36 sm:h-48 object-cover ${pkg.id === 'eglises' ? 'object-[50%_26%]' : ''}`}
                        fallbackLabel={pkg.name}
                      />
                    </button>
                  )}
                  <div className="p-4 flex items-center justify-between gap-3 flex-1">
                    <button
                      type="button"
                      onClick={() => setDetailModal({ type: 'package', item: pkg })}
                      aria-label={`Voir les détails de ${pkg.name}`}
                      className="text-left min-w-0 flex-1 min-h-[44px]"
                    >
                      <h3 className="font-title text-base font-bold text-dark-on-surface truncate">
                        {pkg.name}
                      </h3>
                      <p className="font-body text-sm text-dark-on-surface-variant mt-0.5">
                        {pkg.shortDesc}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => choosePackage(pkg.selectValue)}
                      aria-label={`Souscrire à ${pkg.name}`}
                      className="min-h-[44px] px-4 py-2 rounded-full bg-p360-red text-dark-on-primary-container font-label text-xs font-bold whitespace-nowrap shrink-0 hover:brightness-110 active:scale-[0.98] transition"
                    >
                      Souscrire
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Nos Services (3 Blocs) */}
          <section id="catalogue-mobile" className="scroll-mt-20">
            <ServicesShowcase onRequestService={chooseService} />
          </section>

          {/* Formulaire de Souscription Professionnelle */}
          <section id="souscription-mobile" className="scroll-mt-20 space-y-4">
            <div>
              <span className="font-label text-xs font-semibold text-dark-primary uppercase tracking-wider block">
                Dossier Officiel
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-4xl font-extrabold text-dark-on-surface mt-0.5">
                Souscription Pro
              </h2>
            </div>

            {!confirmation ? (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-dark-surface-container border border-dark-outline-variant rounded-xl p-4 sm:p-6 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label
                      htmlFor="m-type"
                      className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1.5"
                    >
                      Type de souscripteur *
                    </label>
                    <select
                      id="m-type"
                      required
                      value={formData.subscriberType}
                      onChange={(e) => updateField('subscriberType', e.target.value)}
                      className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface focus:border-dark-primary focus:outline-none"
                    >
                      {SUBSCRIBER_TYPES.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="m-pkg"
                      className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1.5"
                    >
                      Package souhaité *
                    </label>
                    <select
                      id="m-pkg"
                      required
                      value={formData.packageName}
                      onChange={(e) => updateField('packageName', e.target.value)}
                      className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface focus:border-dark-primary focus:outline-none"
                    >
                      {PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.selectValue}>
                          {pkg.selectValue}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="m-entity"
                      className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1.5"
                    >
                      Nom de l&apos;entité *
                    </label>
                    <input
                      id="m-entity"
                      type="text"
                      required
                      value={formData.entityName}
                      onChange={(e) => updateField('entityName', e.target.value)}
                      placeholder="Ex: Studio Horizon"
                      className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-manager"
                      className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1.5"
                    >
                      Responsable *
                    </label>
                    <input
                      id="m-manager"
                      type="text"
                      required
                      value={formData.managerName}
                      onChange={(e) => updateField('managerName', e.target.value)}
                      placeholder="Nom complet"
                      className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 md:col-span-1">
                    <div>
                      <label
                        htmlFor="m-phone"
                        className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1.5"
                      >
                        Téléphone *
                      </label>
                      <input
                        id="m-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+243..."
                        className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="m-city"
                        className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1.5"
                      >
                        Ville *
                      </label>
                      <input
                        id="m-city"
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        placeholder="Kinshasa"
                        className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="m-email"
                      className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1.5"
                    >
                      E-mail *
                    </label>
                    <input
                      id="m-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="contact@entreprise.com"
                      className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-sector"
                      className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1.5"
                    >
                      Secteur d&apos;activité *
                    </label>
                    <input
                      id="m-sector"
                      type="text"
                      required
                      value={formData.sector}
                      onChange={(e) => updateField('sector', e.target.value)}
                      placeholder="Musique, Commerce, Église..."
                      className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-obj"
                      className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1.5"
                    >
                      Objectifs *
                    </label>
                    <input
                      id="m-obj"
                      type="text"
                      required
                      value={formData.objectives}
                      onChange={(e) => updateField('objectives', e.target.value)}
                      placeholder="Notoriété, lancement, campagne..."
                      className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="m-budget"
                        className="font-label text-xs font-semibold text-dark-on-surface-variant"
                      >
                        Budget envisagé *
                      </label>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {BUDGET_PRESETS.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => updateField('budget', preset)}
                            className={`min-h-[44px] px-3 py-1.5 rounded-md text-xs font-mono tabular-nums border transition-colors ${
                              formData.budget === preset
                                ? 'bg-p360-red border-p360-red text-dark-on-primary-container'
                                : 'bg-p360-black border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    </div>
                    <input
                      id="m-budget"
                      type="text"
                      required
                      value={formData.budget}
                      onChange={(e) => updateField('budget', e.target.value)}
                      placeholder="Détermine vos tickets de services"
                      className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-p360-black/70 border border-dark-outline-variant text-xs">
                      <span className="text-dark-on-surface-variant">
                        Estimation Tickets P360° ({formData.packageName})
                      </span>
                      <span className="font-mono font-semibold text-dark-primary tabular-nums">
                        {ticketEstimate.tickets > 0
                          ? `${ticketEstimate.tickets} Tickets · ${ticketEstimate.tierLabel}`
                          : ticketEstimate.tierLabel}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="m-msg"
                      className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1.5"
                    >
                      Message libre
                    </label>
                    <textarea
                      id="m-msg"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Précisez vos besoins..."
                      className="w-full bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                    />
                  </div>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-sm font-medium text-dark-primary bg-p360-red/15 border border-p360-red/40 rounded-lg px-3.5 py-2.5"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[48px] py-3 px-5 rounded-full bg-p360-red text-dark-on-primary-container font-label text-sm font-bold hover:brightness-110 active:scale-[0.99] transition"
                >
                  Envoyer &amp; Générer PDF WhatsApp
                </button>
              </form>
            ) : (
              <div
                role="status"
                className="bg-dark-surface-container border border-p360-red rounded-xl p-6 text-center space-y-4"
              >
                <CheckCircle2
                  className="w-10 h-10 text-dark-primary mx-auto"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h3 className="font-title text-lg font-bold text-dark-on-surface">
                    Souscription Prête !
                  </h3>
                  <p className="font-body text-sm text-dark-on-surface-variant max-w-md mx-auto">
                    Votre PDF P360° (<span className="font-mono text-dark-on-surface">{confirmation.reference}</span>) pour{' '}
                    <strong className="text-dark-on-surface">{confirmation.formData.entityName}</strong> a été généré. Envoyez-le sur notre WhatsApp.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
                  <a
                    href={confirmation.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-6 rounded-full bg-p360-red text-dark-on-primary-container font-label text-sm font-bold hover:brightness-110 transition"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Ouvrir WhatsApp P360°</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleRedownloadPDF}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-5 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-sm font-semibold hover:border-dark-primary transition"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Télécharger le PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetSubscription}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-4 rounded-full text-dark-on-surface-variant hover:text-dark-on-surface font-label text-sm font-medium transition"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Nouveau dossier</span>
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Nos Événements */}
          <section id="evenements-mobile" className="scroll-mt-20 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="font-headline text-[28px] leading-[34px] md:text-4xl font-extrabold text-dark-on-surface">
                Nos Événements
              </h2>
              <p className="text-xs sm:text-sm text-dark-on-surface-variant">
                Réservez votre place pour nos prochains rendez-vous
              </p>
            </div>

            <div className={EVENTS.length === 1 ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 md:grid-cols-2 gap-4'}>
              {EVENTS.map((evt) => {
                const reservation = reservationsByEvent[evt.id];
                const isBooked = !!reservation;
                return (
                  <article
                    key={evt.id}
                    className={`bg-dark-surface-container rounded-lg overflow-hidden border border-dark-outline-variant flex flex-col hover:border-dark-primary/50 transition-colors ${
                      EVENTS.length === 1 ? 'md:flex-row md:items-stretch' : ''
                    }`}
                  >
                    <ResilientImage
                      src={evt.image}
                      alt={evt.alt}
                      className={
                        EVENTS.length === 1
                          ? 'w-full h-44 md:w-80 md:h-auto object-contain bg-white p-4 shrink-0'
                          : 'w-full h-40 sm:h-48 object-contain bg-white p-4'
                      }
                      fallbackLabel={evt.title}
                    />
                    <div className="p-4 flex flex-col justify-between gap-4 flex-1">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-dark-primary">
                          <span>{evt.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{evt.dateLabel}</span>
                        </div>
                        <h3 className="font-title text-base font-bold text-dark-on-surface">
                          {evt.title}
                        </h3>
                        <p className="font-body text-sm leading-relaxed text-dark-on-surface-variant">
                          {evt.description}
                        </p>
                        <p className="text-xs text-dark-outline pt-0.5">{evt.location}</p>
                        {reservation && (
                          <p className="text-xs font-mono text-dark-primary pt-0.5">
                            {reservation.reference} · {reservation.fullName} ({reservation.seats}{' '}
                            {reservation.seats === '1' ? 'place' : 'places'})
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedEvent(evt)}
                        className={`w-full min-h-[44px] py-2.5 px-5 rounded-full font-label text-sm font-bold inline-flex items-center justify-center gap-2 transition ${
                          isBooked
                            ? 'bg-dark-surface-container-high border border-dark-primary text-dark-primary hover:bg-dark-surface-container'
                            : 'bg-p360-red text-dark-on-primary-container hover:brightness-110 active:scale-[0.98]'
                        }`}
                      >
                        {isBooked ? (
                          <>
                            <Check className="w-4 h-4" aria-hidden="true" />
                            <span>Réservé · Modifier</span>
                          </>
                        ) : (
                          <span>Réserver</span>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      {/* Pied de page discret */}
      <footer className="hidden md:block border-t border-dark-outline-variant bg-dark-surface-container-low">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between gap-4 text-xs text-dark-on-surface-variant">
          <span>P360° — Agence de Communication 360° · Réseau POINT D&apos;ACCÈS</span>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-dark-primary hover:underline font-medium"
          >
            WhatsApp P360° (+243 835 109 601)
          </a>
        </div>
      </footer>

      {/* Barre de navigation PWA Mobile flottante avec faisceau rouge fluide */}
      <nav
        aria-label="Navigation PWA"
        className="md:hidden fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 right-3 z-40 max-w-md mx-auto h-16 rounded-2xl bg-[#141414]/95 backdrop-blur-xl border border-white/10 shadow-[0_14px_38px_rgba(0,0,0,0.85)] overflow-hidden grid grid-cols-4 text-center items-center"
      >
        {/* Indicateur coulissant avec barre supérieure rouge et faisceau lumineux */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 w-1/4 h-full flex flex-col items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1.2,0.36,1)] ${
            activeSection === 'packages-mobile'
              ? 'translate-x-0'
              : activeSection === 'catalogue-mobile'
                ? 'translate-x-full'
                : activeSection === 'souscription-mobile'
                  ? 'translate-x-[200%]'
                  : 'translate-x-[300%]'
          }`}
        >
          <span className="w-9 h-[3px] rounded-b-full bg-p360-red shadow-[0_0_12px_2px_rgba(225,6,0,0.85)]" />
          <span className="w-16 flex-1 bg-gradient-to-b from-[#E10600]/35 via-[#E10600]/12 to-transparent [clip-path:polygon(22%_0%,78%_0%,100%_100%,0%_100%)]" />
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('packages-mobile')}
          className={`relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-all duration-300 active:scale-95 ${
            activeSection === 'packages-mobile'
              ? 'text-p360-red'
              : 'text-white/45 hover:text-white/75'
          }`}
        >
          <Ticket
            className={`w-5 h-5 transition-transform duration-300 ${
              activeSection === 'packages-mobile'
                ? 'scale-110 drop-shadow-[0_0_8px_rgba(225,6,0,0.7)]'
                : ''
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-label text-[10px] font-semibold transition-colors duration-300 ${
              activeSection === 'packages-mobile' ? 'text-white' : ''
            }`}
          >
            Packages
          </span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('catalogue-mobile')}
          className={`relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-all duration-300 active:scale-95 ${
            activeSection === 'catalogue-mobile'
              ? 'text-p360-red'
              : 'text-white/45 hover:text-white/75'
          }`}
        >
          <Images
            className={`w-5 h-5 transition-transform duration-300 ${
              activeSection === 'catalogue-mobile'
                ? 'scale-110 drop-shadow-[0_0_8px_rgba(225,6,0,0.7)]'
                : ''
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-label text-[10px] font-semibold transition-colors duration-300 ${
              activeSection === 'catalogue-mobile' ? 'text-white' : ''
            }`}
          >
            Catalogue
          </span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('souscription-mobile')}
          className={`relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-all duration-300 active:scale-95 ${
            activeSection === 'souscription-mobile'
              ? 'text-p360-red'
              : 'text-white/45 hover:text-white/75'
          }`}
        >
          <FileEdit
            className={`w-5 h-5 transition-transform duration-300 ${
              activeSection === 'souscription-mobile'
                ? 'scale-110 drop-shadow-[0_0_8px_rgba(225,6,0,0.7)]'
                : ''
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-label text-[10px] font-semibold transition-colors duration-300 ${
              activeSection === 'souscription-mobile' ? 'text-white' : ''
            }`}
          >
            Souscrire
          </span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('evenements-mobile')}
          className={`relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-all duration-300 active:scale-95 ${
            activeSection === 'evenements-mobile'
              ? 'text-p360-red'
              : 'text-white/45 hover:text-white/75'
          }`}
        >
          <Calendar
            className={`w-5 h-5 transition-transform duration-300 ${
              activeSection === 'evenements-mobile'
                ? 'scale-110 drop-shadow-[0_0_8px_rgba(225,6,0,0.7)]'
                : ''
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-label text-[10px] font-semibold transition-colors duration-300 ${
              activeSection === 'evenements-mobile' ? 'text-white' : ''
            }`}
          >
            Événements
          </span>
        </button>
      </nav>

      <DetailModal
        modal={detailModal}
        onClose={() => setDetailModal(null)}
        onSelectPackage={choosePackage}
      />

      <ReservationModal
        event={selectedEvent}
        existingReservation={selectedEvent ? reservationsByEvent[selectedEvent.id] ?? null : null}
        onClose={() => setSelectedEvent(null)}
        onBooked={handleSaveReservation}
        onCancelled={handleCancelReservation}
      />

      <OfflineIndicator />
    </div>
  );
}
