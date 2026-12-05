export interface SubscriptionFormData {
  subscriberType: string;
  packageName: string;
  entityName: string;
  managerName: string;
  phone: string;
  city: string;
  email: string;
  sector: string;
  objectives: string;
  budget: string;
  message: string;
}

export interface EventReservation {
  eventId: string;
  reference: string;
  fullName: string;
  phone: string;
  seats: string;
  note: string;
  updatedAt: string;
}

export interface TicketEstimate {
  amountUsd: number | null;
  tickets: number;
  tierLabel: string;
}

const DEFAULT_WHATSAPP_NUMBER = '243835109601';

const PACKAGE_BONUS_MULTIPLIER: Record<string, number> = {
  'Package Artistes': 1.1,
  'Package Églises & Ministères': 1.15,
  'Package PME': 1.0,
  'Package Sur mesure': 1.2,
};

export function validateSubscriptionForm(data: SubscriptionFormData): string | null {
  const requiredFields: Array<[keyof SubscriptionFormData, string]> = [
    ['entityName', "le nom de l'entité"],
    ['managerName', 'le nom du responsable'],
    ['phone', 'le numéro de téléphone'],
    ['city', 'la ville'],
    ['email', "l'adresse e-mail"],
    ['sector', "le secteur d'activité"],
    ['objectives', 'vos objectifs'],
    ['budget', 'le budget envisagé'],
  ];

  for (const [key, label] of requiredFields) {
    if (!data[key].trim()) {
      return `Veuillez renseigner ${label}.`;
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    return 'Veuillez saisir une adresse e-mail valide.';
  }

  return null;
}

export function validateReservationForm(fullName: string, phone: string): string | null {
  if (!fullName.trim()) {
    return 'Veuillez saisir votre nom complet.';
  }
  if (!phone.trim()) {
    return 'Veuillez saisir votre numéro de téléphone.';
  }
  return null;
}

export function parseBudgetUsd(budgetInput: string): number | null {
  const cleaned = budgetInput.replace(/\s+/g, '').replace(',', '.');
  const match = cleaned.match(/(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const parsed = Number.parseFloat(match[1]);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return parsed;
}

export function calculateTicketEstimate(
  budgetInput: string,
  packageName: string
): TicketEstimate {
  const amountUsd = parseBudgetUsd(budgetInput);
  if (amountUsd === null) {
    return {
      amountUsd: null,
      tickets: 0,
      tierLabel: 'Indiquez un budget pour estimer vos Tickets P360°',
    };
  }

  const multiplier = PACKAGE_BONUS_MULTIPLIER[packageName] ?? 1.0;
  // 1 Ticket de Service P360° ≈ 25 $ de base, bonifié selon le package
  const tickets = Math.max(1, Math.round((amountUsd / 25) * multiplier));

  let tierLabel = 'Pack Essentiel';
  if (amountUsd >= 1500) {
    tierLabel = 'Déploiement 360° Prioritaire';
  } else if (amountUsd >= 700) {
    tierLabel = 'Campagne Multi-Pôles';
  } else if (amountUsd >= 300) {
    tierLabel = 'Pack Croissance';
  }

  return {
    amountUsd,
    tickets,
    tierLabel,
  };
}

export function sanitizeFilenameEntity(entityName: string): string {
  const sanitized = entityName
    .trim()
    .replace(/[^a-zA-Z0-9À-ÿ_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return sanitized || 'Dossier';
}

export function generateReferenceCode(
  prefix: 'P360' | 'RES',
  year: number = new Date().getFullYear(),
  randomFraction: number = Math.random()
): string {
  const bounded = Math.min(0.999999, Math.max(0, randomFraction));
  const code = Math.floor(1000 + bounded * 9000);
  return `${prefix}-${year}-${code}`;
}

export function buildSubscriptionWhatsAppUrl(
  data: SubscriptionFormData,
  reference: string,
  whatsappNumber: string = DEFAULT_WHATSAPP_NUMBER
): string {
  const lines = [
    `Bonjour P360°, voici mon dossier de souscription (${reference}) :`,
    `- Entité : ${data.entityName.trim()} (${data.subscriberType})`,
    `- Package : ${data.packageName}`,
    `- Responsable : ${data.managerName.trim()}`,
    `- Téléphone : ${data.phone.trim()} | Ville : ${data.city.trim()}`,
    `- E-mail : ${data.email.trim()}`,
    `- Secteur : ${data.sector.trim()}`,
    `- Objectifs : ${data.objectives.trim()}`,
    `- Budget envisagé : ${data.budget.trim()}`,
  ];

  if (data.message.trim()) {
    lines.push(`- Note : ${data.message.trim()}`);
  }

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildReservationWhatsAppUrl(
  event: { title: string; dateLabel: string; location: string },
  reservation: {
    reference: string;
    fullName: string;
    phone: string;
    seats: string;
    note: string;
  },
  whatsappNumber: string = DEFAULT_WHATSAPP_NUMBER
): string {
  const lines = [
    `Bonjour P360°, je souhaite confirmer ma réservation (${reservation.reference}) :`,
    `- Événement : ${event.title}`,
    `- Date : ${event.dateLabel}`,
    `- Lieu : ${event.location}`,
    `- Nom : ${reservation.fullName.trim()}`,
    `- Téléphone : ${reservation.phone.trim()}`,
    `- Places : ${reservation.seats}`,
    reservation.note.trim() ? `- Note : ${reservation.note.trim()}` : '',
  ].filter(Boolean);

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function filterCatalogueItems<T extends { category: string }>(
  items: T[],
  filter: 'Tout' | 'Design' | 'Imprimerie'
): T[] {
  if (filter === 'Tout') return items;
  return items.filter((item) => item.category === filter);
}

export function getShowcasePosition(
  index: number,
  activeIndex: number,
  total: number
): 'active' | 'next' | 'prev' | 'hidden' {
  if (total <= 0) return 'hidden';
  const offset = (((index - activeIndex) % total) + total) % total;
  if (offset === 0) return 'active';
  if (offset === 1) return 'next';
  if (offset === total - 1) return 'prev';
  return 'hidden';
}

export function countBlockServices<T extends { subgroups: Array<{ items: unknown[] }> }>(
  block: T
): number {
  return block.subgroups.reduce((sum, group) => sum + group.items.length, 0);
}

export function filterBlockSubgroups<T extends { id: string }>(
  subgroups: T[],
  activeSubgroupId: string
): T[] {
  if (activeSubgroupId === 'all') return subgroups;
  return subgroups.filter((group) => group.id === activeSubgroupId);
}

export function buildServiceWhatsAppUrl(
  serviceLabel: string,
  whatsappNumber: string = DEFAULT_WHATSAPP_NUMBER
): string {
  const message = `Bonjour P360°, je souhaite commander un service : ${serviceLabel.trim()}.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}


