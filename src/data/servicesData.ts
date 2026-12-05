export interface ServiceEntry {
  number: string;
  title: string;
  description: string;
}

export interface ServiceSubgroup {
  id: string;
  title: string;
  items: ServiceEntry[];
}

export interface ServiceBlock {
  id: 'digital-reseaux' | 'web-en-ligne' | 'imprimerie-supports';
  indexLabel: string;
  kicker: string;
  title: string;
  summary: string;
  summaryBullets: string[];
  highlights: string;
  suggestedPackage: string;
  subgroups: ServiceSubgroup[];
}

export const SERVICE_BLOCKS: ServiceBlock[] = [
  {
    id: 'digital-reseaux',
    indexLabel: '01',
    kicker: 'Pôle 01 · Identité & Digital',
    title: 'Communication Digitale & Réseaux Sociaux',
    summary:
      'Image de marque complète, création de contenus et campagnes sponsorisées.',
    summaryBullets: [
      'Logo, charte graphique, slogan & rebranding',
      'Cartes de visite, papier en-tête & signature e-mail',
      'Profil d’entreprise, catalogue & packaging',
      'Contenus sociaux, visuels, Stories, Reels & TikTok',
      'Community management, calendrier éditorial & pub ciblée',
    ],
    highlights: 'Identité & Branding · Réseaux Sociaux',
    suggestedPackage: 'Package PME',
    subgroups: [
      {
        id: 'identite-branding',
        title: 'I. Identité Visuelle & Branding',
        items: [
          {
            number: '01',
            title: 'Création de logo',
            description:
              'Conception d’un logo original, professionnel et facilement reconnaissable représentant l’entreprise.',
          },
          {
            number: '02',
            title: 'Charte graphique',
            description:
              'Définition des règles d’utilisation du logo, des couleurs, typographies, images et éléments graphiques.',
          },
          {
            number: '03',
            title: 'Identité visuelle complète',
            description:
              'Création de tous les éléments graphiques nécessaires à une image cohérente et professionnelle.',
          },
          {
            number: '04',
            title: 'Création de slogan',
            description:
              'Création d’une phrase courte et mémorable permettant de renforcer le message de la marque.',
          },
          {
            number: '05',
            title: 'Carte de visite',
            description:
              'Conception d’une carte professionnelle présentant les coordonnées et informations essentielles.',
          },
          {
            number: '06',
            title: 'Papier en-tête',
            description:
              'Création de modèles officiels pour courriers, documents administratifs et correspondances professionnelles.',
          },
          {
            number: '07',
            title: 'Signature électronique',
            description:
              'Création d’une signature professionnelle pour les e-mails de l’entreprise.',
          },
          {
            number: '08',
            title: 'Profil d’entreprise',
            description:
              'Création d’un document présentant l’histoire, les activités, les services, les valeurs et les coordonnées de l’entreprise.',
          },
          {
            number: '09',
            title: 'Présentation commerciale',
            description:
              'Création d’un support destiné à présenter les produits, services, avantages et offres aux prospects et partenaires.',
          },
          {
            number: '10',
            title: 'Catalogue produits/services',
            description:
              'Présentation organisée des produits ou services avec descriptions, caractéristiques, images et informations commerciales.',
          },
          {
            number: '11',
            title: 'Packaging & étiquettes',
            description:
              'Création des designs pour emballages, boîtes, sachets, bouteilles, pots et étiquettes.',
          },
          {
            number: '12',
            title: 'Rebranding',
            description:
              'Modernisation ou transformation de l’identité visuelle d’une entreprise afin de l’adapter à son évolution.',
          },
        ],
      },
      {
        id: 'reseaux-sociaux',
        title: 'Communication Digitale & Réseaux Sociaux',
        items: [
          {
            number: '01',
            title: 'Création & programmation de contenus',
            description:
              'Production et planification des contenus afin d’assurer une communication régulière.',
          },
          {
            number: '02',
            title: 'Community management',
            description:
              'Animation de la communauté, réponses aux commentaires et messages et développement de l’engagement.',
          },
          {
            number: '03',
            title: 'Visuels pour réseaux sociaux',
            description:
              'Création de publications graphiques adaptées aux différents formats numériques.',
          },
          {
            number: '04',
            title: 'Rédaction de publications',
            description:
              'Rédaction de textes informatifs, commerciaux, éducatifs ou publicitaires.',
          },
          {
            number: '05',
            title: 'Stories & Reels',
            description:
              'Création de contenus courts, dynamiques et attractifs destinés à augmenter la portée et les interactions.',
          },
          {
            number: '06',
            title: 'Contenus TikTok',
            description:
              'Production de vidéos adaptées aux tendances et formats TikTok.',
          },
          {
            number: '07',
            title: 'Calendrier éditorial',
            description:
              'Planification des contenus, thèmes, formats, dates et objectifs de publication.',
          },
          {
            number: '08',
            title: 'Modération',
            description:
              'Gestion des commentaires, messages et interactions avec la communauté.',
          },
          {
            number: '09',
            title: 'Campagnes sponsorisées',
            description:
              'Création et gestion de publicités payantes destinées à atteindre une audience ciblée.',
          },
        ],
      },
    ],
  },
  {
    id: 'web-en-ligne',
    indexLabel: '02',
    kicker: 'Pôle 02 · Solutions Web',
    title: 'Web & Communication en Ligne',
    summary:
      'Sites web professionnels, boutiques en ligne, pages de vente et maintenance.',
    summaryBullets: [
      'Création de sites web professionnels sur mesure',
      'Sites vitrines (entreprise, services & réalisations)',
      'Sites e-commerce & boutiques en ligne',
      'Landing pages orientées prospects et ventes',
      'Maintenance, mises à jour & surveillance technique',
    ],
    highlights: 'Sites Vitrines · E-Commerce · Maintenance',
    suggestedPackage: 'Package Sur mesure',
    subgroups: [
      {
        id: 'web-communication',
        title: 'II. Web & Communication en Ligne',
        items: [
          {
            number: '01',
            title: 'Création de sites web',
            description:
              'Conception de sites professionnels permettant à une entreprise d’être visible sur Internet.',
          },
          {
            number: '02',
            title: 'Sites vitrines',
            description:
              'Création de sites présentant l’entreprise, ses services, réalisations et coordonnées.',
          },
          {
            number: '03',
            title: 'Sites e-commerce',
            description:
              'Création de boutiques en ligne permettant de présenter et vendre des produits.',
          },
          {
            number: '04',
            title: 'Landing pages',
            description:
              'Création de pages web destinées à promouvoir une offre, collecter des contacts ou générer des ventes.',
          },
          {
            number: '05',
            title: 'Maintenance de sites',
            description:
              'Mise à jour, surveillance et entretien technique des sites web.',
          },
        ],
      },
    ],
  },
  {
    id: 'imprimerie-supports',
    indexLabel: '03',
    kicker: 'Pôle 03 · Print & Objets',
    title: 'Imprimerie & Supports Publicitaires',
    summary:
      'Impression papier, grand format, objets & textiles personnalisés et finitions.',
    summaryBullets: [
      'Impression papier : cartes, flyers, dépliants, brochures, magazines',
      'Documents pros : factures, bons, agendas, carnets & tickets',
      'Grand format : bâches, roll-up, kakemonos, enseignes & vitrines',
      'Objets & textiles : t-shirts, polos, casquettes, mugs & goodies',
      'Finitions : plastification, dorure, gaufrage, broderie & sérigraphie',
    ],
    highlights: 'Papier · Grand Format · Textiles · Finitions',
    suggestedPackage: 'Package PME',
    subgroups: [
      {
        id: 'impression-papier',
        title: 'Impression Papier',
        items: [
          {
            number: '01',
            title: 'Cartes de visite',
            description:
              'Supports professionnels présentant les coordonnées de l’entreprise.',
          },
          {
            number: '02',
            title: 'Flyers',
            description:
              'Supports publicitaires pour promouvoir une offre, activité ou événement.',
          },
          {
            number: '03',
            title: 'Dépliants',
            description:
              'Documents pliés permettant de présenter plusieurs informations.',
          },
          {
            number: '04',
            title: 'Brochures',
            description:
              'Documents de plusieurs pages présentant une entreprise ou ses services.',
          },
          {
            number: '05',
            title: 'Catalogues',
            description:
              'Présentation structurée des produits et services.',
          },
          {
            number: '06',
            title: 'Magazines',
            description:
              'Publications destinées à informer et promouvoir une organisation.',
          },
          {
            number: '07',
            title: 'Journaux',
            description:
              'Supports d’information imprimés pour entreprises, associations ou institutions.',
          },
          {
            number: '08',
            title: 'Affiches',
            description:
              'Supports visuels destinés à attirer l’attention du public.',
          },
          {
            number: '09',
            title: 'Invitations',
            description:
              'Supports personnalisés pour événements professionnels ou privés.',
          },
          {
            number: '10',
            title: 'Faire-part',
            description:
              'Supports annonçant officiellement un événement important.',
          },
          {
            number: '11',
            title: 'Tickets',
            description:
              'Billets pour événements, spectacles, tombolas et activités.',
          },
          {
            number: '12',
            title: 'Bons de commande',
            description:
              'Documents permettant d’enregistrer les commandes.',
          },
          {
            number: '13',
            title: 'Factures & reçus',
            description:
              'Documents commerciaux destinés à formaliser les transactions.',
          },
          {
            number: '14',
            title: 'Calendriers',
            description:
              'Supports personnalisés pouvant également servir de publicité.',
          },
          {
            number: '15',
            title: 'Agendas',
            description:
              'Agendas personnalisés aux couleurs de l’entreprise.',
          },
          {
            number: '16',
            title: 'Carnets',
            description:
              'Carnets personnalisés pour entreprises et organisations.',
          },
          {
            number: '17',
            title: 'Blocs-notes',
            description:
              'Supports de prise de notes personnalisés.',
          },
        ],
      },
      {
        id: 'impression-grand-format',
        title: 'Impression Grand Format',
        items: [
          {
            number: '18',
            title: 'Bâches publicitaires',
            description:
              'Supports grand format pour une forte visibilité.',
          },
          {
            number: '19',
            title: 'Kakemonos',
            description:
              'Supports verticaux pour salons, magasins et événements.',
          },
          {
            number: '20',
            title: 'Roll-up',
            description:
              'Supports publicitaires verticaux facilement transportables.',
          },
          {
            number: '21',
            title: 'X-Banner',
            description:
              'Supports verticaux légers pour présenter une communication.',
          },
          {
            number: '22',
            title: 'Affiches grand format',
            description:
              'Impression de visuels de grande dimension.',
          },
          {
            number: '23',
            title: 'Panneaux publicitaires',
            description:
              'Supports rigides pour publicité et signalétique.',
          },
          {
            number: '24',
            title: 'Vinyles adhésifs',
            description:
              'Supports autocollants pour vitrines, murs et véhicules.',
          },
          {
            number: '25',
            title: 'Stickers',
            description:
              'Autocollants personnalisés pour produits et communication.',
          },
          {
            number: '26',
            title: 'Habillage de vitrines',
            description:
              'Personnalisation publicitaire des vitrines.',
          },
          {
            number: '27',
            title: 'Habillage de véhicules',
            description:
              'Marquage et personnalisation des véhicules professionnels.',
          },
          {
            number: '28',
            title: 'Enseignes publicitaires',
            description:
              'Supports permettant d’identifier et rendre visible un établissement.',
          },
        ],
      },
      {
        id: 'objets-textiles',
        title: 'Objets & Textiles',
        items: [
          {
            number: '29',
            title: 'T-shirts',
            description:
              'Textiles personnalisés avec logo, message ou visuel.',
          },
          {
            number: '30',
            title: 'Polos',
            description:
              'Vêtements professionnels personnalisés.',
          },
          {
            number: '31',
            title: 'Chemises',
            description:
              'Chemises personnalisées pour équipes et entreprises.',
          },
          {
            number: '32',
            title: 'Casquettes',
            description:
              'Accessoires personnalisés pour communication et événements.',
          },
          {
            number: '33',
            title: 'Sweats',
            description:
              'Vêtements personnalisés pour équipes et campagnes.',
          },
          {
            number: '34',
            title: 'Gilets',
            description:
              'Vêtements professionnels personnalisés.',
          },
          {
            number: '35',
            title: 'Sacs',
            description:
              'Sacs publicitaires personnalisés.',
          },
          {
            number: '36',
            title: 'Mugs',
            description:
              'Tasses personnalisées aux couleurs de la marque.',
          },
          {
            number: '37',
            title: 'Stylos',
            description:
              'Stylos publicitaires avec logo et coordonnées.',
          },
          {
            number: '38',
            title: 'Porte-clés',
            description:
              'Objets promotionnels personnalisés.',
          },
          {
            number: '39',
            title: 'Badges',
            description:
              'Identification et personnalisation pour événements et équipes.',
          },
          {
            number: '40',
            title: 'Bracelets',
            description:
              'Bracelets personnalisés pour événements et campagnes.',
          },
          {
            number: '41',
            title: 'Goodies',
            description:
              'Objets publicitaires destinés à renforcer la visibilité.',
          },
        ],
      },
      {
        id: 'finition-personnalisation',
        title: 'Finition & Personnalisation',
        items: [
          {
            number: '42',
            title: 'Plastification',
            description:
              'Protection des documents contre l’usure.',
          },
          {
            number: '43',
            title: 'Reliure',
            description:
              'Assemblage professionnel de documents.',
          },
          {
            number: '44',
            title: 'Découpe',
            description:
              'Découpe personnalisée de supports.',
          },
          {
            number: '45',
            title: 'Pelliculage',
            description:
              'Protection et amélioration de l’aspect des imprimés.',
          },
          {
            number: '46',
            title: 'Dorure',
            description:
              'Application d’un effet métallique premium.',
          },
          {
            number: '47',
            title: 'Gaufrage',
            description:
              'Création de relief sur papier ou support.',
          },
          {
            number: '48',
            title: 'Gravure',
            description:
              'Personnalisation durable de différents supports.',
          },
          {
            number: '49',
            title: 'Sérigraphie',
            description:
              'Impression textile et sur différents supports.',
          },
          {
            number: '50',
            title: 'Broderie',
            description:
              'Personnalisation textile avec un rendu professionnel.',
          },
          {
            number: '51',
            title: 'Sublimation',
            description:
              'Impression permettant de personnaliser certains textiles et objets.',
          },
        ],
      },
    ],
  },
];
