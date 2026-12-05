export interface PackageItem {
  id: string;
  name: string;
  selectValue: string;
  shortDesc: string;
  image: string;
  video?: string;
  alt: string;
  audience: string;
  ticketRate: string;
  deliverables: string[];
}

export interface CatalogueItem {
  id: string;
  category: 'Design' | 'Imprimerie' | 'Studio' | 'Presse';
  title: string;
  image: string;
  alt: string;
  description: string;
  suggestedPackage: string;
  formats: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  alt: string;
}

export interface ShowcasePhoto {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export const WHATSAPP_NUMBER = '243835109601';

export const LOGO_URL = '/assets/aistudio/IC_NE_5be395ab.png';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCo548GKS0VRo8oWKZ1iSxBeBOD9O6nc-PxgaF40eDhyeojnxAXQm4REn8DSSUwk8-XWS8zLCxtSY8BSQXg7YJT6ffZYMQCkMH_-uDLyjyo29KgGBH2_tE78K_GHZwicEPP9-4CUmwiWnGrR1jAKLklU-wudu1xYM5LZ9_rqGRhudLfm5QXG-1pYdkiLVTXdoQWVqq2e3NITkOqi_DmLyq1DxJ1H6xk4hL3uq_1Yu2ryL2CpRd2doG0Pg';

export const SHOWCASE_PHOTOS: ShowcasePhoto[] = [
  {
    id: 'royal',
    title: 'Identité & Événementiel',
    subtitle: 'Vos évènements ainsi que les supports',
    image: '/assets/aistudio/d10768675dd398e221af4e47aa7d21f5_bd6106f3.jpg',
    alt: 'Invitation digitale et direction artistique événementielle par P360°',
  },
  {
    id: 'imprimerie',
    title: 'Impression grand format',
    subtitle: 'Imprimerie Grand Format · AAZE',
    image: '/src/assets/images/p360_large_format_print_1796466072871.jpg',
    alt: 'Impression grand format par P360°',
  },
  {
    id: 'eglise',
    title: 'Campagnes & Conventions',
    subtitle: 'Visuels Églises & Ministères',
    image: '/assets/aistudio/Church_Flyer_Design__1__13a4a77e.jpg',
    alt: 'Affiche événementielle Église par P360°',
    objectPosition: 'object-top',
  },
  {
    id: 'cosmos',
    title: 'Création des Application & Site web',
    subtitle: 'Communication Corporate 360°',
    image: '/src/assets/images/p360_app_web_creation_1796465553508.jpg',
    alt: 'Création des Applications et Sites web par P360°',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'artistes',
    name: 'Package Artistes',
    selectValue: 'Package Artistes',
    shortDesc: 'Affiches, teasers & diffusion',
    image: '/assets/aistudio/ROYAL_b167b457.jpg',
    alt: 'Package Artistes P360° — Visuel ROYAL',
    audience: 'Musiciens, créateurs, promoteurs de concerts',
    ticketRate: 'Crédits optimisés pour sorties & tournées',
    deliverables: [
      'Affiches officielles de concerts, singles et clips',
      'Teasers vidéo verticaux & spots promotionnels',
      'Couverture médiatique et articles dans le Journal P360°',
      'Campagnes sponsorisées sur les réseaux sociaux',
    ],
  },
  {
    id: 'eglises',
    name: 'Églises & Ministères',
    selectValue: 'Package Églises & Ministères',
    shortDesc: 'Visuels, couverture & bulletins',
    image: '/assets/aistudio/Church_Flyer_Design__1__13a4a77e.jpg',
    alt: 'Package Églises et Ministères P360°',
    audience: 'Assemblées, croisades, conférences & chorales',
    ticketRate: 'Tarification solidaire & tickets événementiels',
    deliverables: [
      'Visuels de programmes, veillées et conventions',
      'Impression de bâches grand format, roll-ups & bulletins',
      'Captation vidéo, reportages et diffusion en direct',
      'Annonces et comptes-rendus dans la revue de presse P360°',
    ],
  },
  {
    id: 'pme',
    name: 'Package PME',
    selectValue: 'Package PME',
    shortDesc: 'Identité, print & pub digitale',
    image: '/assets/aistudio/ICON_634ff772.jpg',
    alt: 'Package PME P360° — CDF Invest & Point d’Accès',
    audience: 'Entreprises, commerces, startups & institutions',
    ticketRate: 'Pilotage mensuel par Tickets de Services',
    deliverables: [
      'Charte graphique, logo et supports commerciaux',
      'Flyers, cartes de visite, catalogues et enseignes print',
      'Spots publicitaires studio & gestion de campagnes digitales',
      'Insertion publi-rédactionnelle et relations presse',
    ],
  },
  {
    id: 'sur-mesure',
    name: 'Package Sur mesure',
    selectValue: 'Package Sur mesure',
    shortDesc: 'Stratégie 360° dédiée',
    image: '/assets/aistudio/__Cosmos_12dae493.jpg',
    alt: 'Package Sur mesure P360° — Stratégie 360° dédiée',
    audience: 'Grands comptes, ONG, campagnes nationales',
    ticketRate: 'Allocation personnalisée multi-pôles',
    deliverables: [
      'Audit stratégique et plan de communication annuel',
      'Production audiovisuelle complète et équipe dédiée',
      'Déploiement print multiformat & affichage urbain',
      'Couverture presse continue & direction artistique',
    ],
  },
];

export const CATALOGUE_ITEMS: CatalogueItem[] = [
  {
    id: 'design',
    category: 'Design',
    title: 'Affiches & Logos',
    image: '/assets/aistudio/ROYAL_b167b457.jpg',
    alt: 'Campagnes & Affiches P360° — Visuel ROYAL',
    description:
      'Création d’identités visuelles marquantes, logotypes vectoriels, affiches événementielles et kits réseaux sociaux prêts à diffuser.',
    suggestedPackage: 'Package PME',
    formats: ['Identité visuelle complète', 'Affiches A3/A2 & Social', 'Pochettes & couvertures'],
  },
  {
    id: 'imprimerie',
    category: 'Imprimerie',
    title: 'Grand Format',
    image: '/assets/aistudio/AAZE_8cf64215.jpg',
    alt: 'Imprimerie Grand Format P360° — Habillage vitrine',
    description:
      'Impression haute définition sur bâche, vinyle, roll-up, dépliants, brochures et supports événementiels durables.',
    suggestedPackage: 'Package Églises & Ministères',
    formats: ['Bâches & panneaux 4x3', 'Roll-ups & kakémonos', 'Flyers, bulletins & cartes'],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tanga',
    name: 'Coach Dieuleveveut TANGA',
    role: 'Directeur Général & Stratégie 360°',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAb1rXOzJ_7n0iK1Vv5vB8srl6c6daQAjEZOV5x4HeWlwk50gcGYrNYDv-Lufe74FNDzjY6VWw_SKJZMULxtg-yoZ9Bz5mIt4mo3zufd0LUCN9oukBGo4t2q94Qg6RNLTA07nBHq1I6CLvsYkiU5CQnfcXOf0jAOarpCwYHuLJJDQnKaibTUQVensJjMQ0c5VZAGIEYmcSWXtbBiBDcDkO0oDadqAL0MP720G_p1R83eSGDNKRfl4fPs1M',
    alt: 'Coach Dieuleveveut TANGA',
  },
  {
    id: 'shako',
    name: 'Plachel SHAKO',
    role: 'Rédactrice en Chef • Journal P360°',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAQz1dmXxqG7AmT32ov7d0w4Oqsm0elM7FLz4RthM86JbOwjPIFAFXC-fP4XSdFSImEznWT4ACyPDce2KXkXXfTmr8ok97H4HCoGPnQB7HPQ9uyMlmrUzxr-sPnEGIwovwJ_VQcaRop6tKtK30eZfNjyWoOwObxbqGwAhpGzd36rIyOlX1QVpZ2C6_UwYdIA4HWR3mtXCOrCZ1Cqma7M20Y32CWiF8S-YVUE0qIMzCze-Bib-ECFPoNzfE',
    alt: 'Plachel SHAKO',
  },
  {
    id: 'david',
    name: 'David',
    role: 'Partenaires et Contrat',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAv5y0-iHbdWkqhx_jnyI0YitOo9X0j8SHpO1V-VBb6GguU0Gm7EQjmk3xgvFLh3JgRql1dxavfdspqYB7t-2iQkoYA9QYxKCcVjTZOfsvYyimLH031u2BpvfFa2dzFjQZXUy_ujyqtzBhx9j5bMiVOwGltDBuq7ke5JFcqD5pyYaPOLzbCxDwINm0LGkX59wiJQpKJl8TKKA_S6WkFxb00Dw4kmov3kVhl1Cm1PFRLwPOXRw',
    alt: 'David',
  },
  {
    id: 'merveille',
    name: 'Merveille MAFUELA',
    role: 'Service de recouvrement',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrASHqG7qffdTxUSyz-NE-MWOPBqz2uxE1KjSTP2dlKn_1pORQK6RyKJHO0yLh0nMfZp4ShljDVs3MsMLg254sijgU_aeS7Qp6I5eR1zFD68MPkUmPPt_YdffE4qfnDKT7Qmapi1DquhyvUOQG7CPXcyAw9ifsrq7D4sNe6KegrBXb5E0hRtLh1K_ft2TFr2TtP5ZGvzjk46t7PEN9mWtf0CXLda-cRQafI-3SfJFkR_djLAcdJRvudfLj8',
    alt: 'Merveille MAFUELA',
  },
];

export interface EventItem {
  id: string;
  category: string;
  title: string;
  dateLabel: string;
  location: string;
  description: string;
  image: string;
  alt: string;
}

export const EVENTS: EventItem[] = [
  {
    id: 'evt-presse',
    category: 'Stratégie 360°',
    title: 'Rencontre Partenaires 2027',
    dateLabel: '30 Déc. · 14h00',
    location: 'Réseau POINT D’ACCÈS',
    description:
      "Ce programme est conçu pour fédérer 5 Coordonnateurs et 1 Coach, tout en articulant les trois grands axes de votre note : la formation gratuite des jeunes au montage/pitch de projet (avec l'avantage des 45 % sur les 30 $ d'inscription au concours P360°), la présentation des packages de services P360° dédiés à l'œuvre de Dieu, et le retour d'expérience sur les échecs et innovations en vue de 2027 avec Point d'accès. Réserve ta place et lance-toi.",
    image: '/assets/aistudio/Untitled-1_acf32db6.jpg',
    alt: 'Table Ronde Moi + Moi — Événement P360°',
  },
];

export const SUBSCRIBER_TYPES = [
  { value: 'Artiste', label: 'Artiste' },
  { value: 'Église / Ministère', label: 'Église / Ministère' },
  { value: 'PME', label: 'PME / Entreprise' },
  { value: 'Autre', label: 'Autre organisation' },
];
