import { PhoneNumberConfig, RoutePath } from '../types';

export interface NavItem {
  label: string;
  path: RoutePath;
}

export interface CompanyValue {
  id: string;
  title: string;
  subtitle: string;
}

export const SITE_CONFIG = {
  company: {
    name: 'EC BURKINA',
    sector: 'Imprimerie et communication visuelle',
    city: 'Ouagadougou',
    country: 'Burkina Faso',
    locationDisplay: 'Ouagadougou - Burkina Faso',
    address: '[À compléter]',
    hours: '[À compléter]',
    foundedYear: '[À compléter : année de création]',
    teamInfo: '[À compléter : équipe]',
  },
  logo: {
    src: '/assets/aistudio/image_9bf3e564.png',
    alt: 'Logo officiel EC BURKINA',
    hasWhiteBackground: true,
  },
  heroImage: {
    src: '/assets/aistudio/image_777ab34a.png',
    alt: 'Équipe professionnelle EC BURKINA – Imprimerie et communication visuelle à Ouagadougou',
  },
  colors: {
    red: '#E31E24',
    redDark: '#B8151A',
    blue: '#0A9FE0',
    blueDeep: '#0066B3',
    slate: '#3E5566',
    white: '#FFFFFF',
    surface: '#F4F8FB',
  },
  contact: {
    email: 'ecburkina@gmail.com',
    phones: [
      {
        id: 'tel-1',
        label: 'Ligne fixe',
        display: '(+226) 25 65 38 75',
        telHref: 'tel:+22625653875',
        isPrimary: true,
      },
      {
        id: 'tel-2',
        label: 'Mobile / WhatsApp',
        display: '(+226) 72 70 26 87',
        telHref: 'tel:+22672702687',
      },
      {
        id: 'tel-3',
        label: 'Mobile',
        display: '(+226) 74 17 40 17',
        telHref: 'tel:+22674174017',
      },
    ] as PhoneNumberConfig[],
    whatsapp: {
      numberE164: '22672702687',
      display: '(+226) 72 70 26 87 (à confirmer)',
      defaultMessage: 'Bonjour EC Burkina, je souhaite un devis pour...',
    },
    social: {
      facebookLabel: 'Facebook',
      facebookUrl: '',
      facebookStatus: '[À compléter]',
    },
  },
  values: [
    {
      id: 'savoir-faire',
      title: 'SAVOIR-FAIRE',
      subtitle: 'Maîtrise des supports d’impression et finition soignée.',
    },
    {
      id: 'creativite',
      title: 'CRÉATIVITÉ',
      subtitle: 'Conception de concepts visuels distinctifs et adaptés.',
    },
    {
      id: 'innovation',
      title: 'INNOVATION',
      subtitle: 'Solutions de communication visuelles modernes et homogènes.',
    },
    {
      id: 'prix-delai',
      title: 'PRIX - DÉLAI',
      subtitle: 'Allier créativité et rentabilité en harmonie avec vos objectifs.',
    },
  ] as CompanyValue[],
  officialTexts: {
    heroTitle: 'Votre image de marque, de la conception à l’impression',
    heroSubtitle:
      'Imprimerie numérique, imprimerie offset, gadgets publicitaires et fournitures de bureau à Ouagadougou.',
    whyHeading: 'Pourquoi EC BURKINA ?',
    whyParagraphs: [
      'Notre société se chargera de vous fournir un concept de communication d’avenir, une image de marque forte et une identité visuelle propre.',
      'Notre objectif est de vous apporter un concept global, une ligne graphique homogène pour tous vos supports media (Web, Print, Médias).',
      'Nous offrons dans toutes nos prestations notre âme et notre amour du travail bien fait !',
    ],
    ctaOfficial: [
      'Si vous voulez que votre publicité accroche le regard, que votre dépliant se démarque ou que votre branding attire les foules, Confiez-nous le travail de conception et de réalisation.',
      'Notre société vous offre des solutions de communication visuelles innovantes alliant créativité et rentabilité en totale harmonie avec vos objectifs.',
    ],
    realisationPlaceholder: 'Photo de réalisation à ajouter',
    catalogFooterNote: 'Et bien d’autres produits sur demande.',
  },
  navigation: {
    main: [
      { label: 'Accueil', path: '/' },
      { label: 'Services', path: '/services' },
      { label: 'Catalogue', path: '/catalogue' },
      { label: 'Réalisations', path: '/realisations' },
      { label: 'À propos', path: '/a-propos' },
      { label: 'Contact', path: '/contact' },
    ] as NavItem[],
    legal: [
      { label: 'Mentions légales', path: '/mentions-legales' },
      { label: 'Politique de confidentialité', path: '/politique-de-confidentialite' },
    ] as NavItem[],
    quoteCtaLabel: 'Devis gratuit',
    quotePath: '/devis' as RoutePath,
  },
  processSteps: [
    {
      stepNumber: '01',
      title: 'Vous nous contactez',
      description: 'Par téléphone, e-mail, WhatsApp ou via notre demande de devis.',
    },
    {
      stepNumber: '02',
      title: 'Nous vous envoyons le devis',
      description: 'Étude de votre besoin selon les formats, supports et quantités.',
    },
    {
      stepNumber: '03',
      title: 'Nous concevons et imprimons',
      description: 'Création graphique ou traitement de vos fichiers et production.',
    },
    {
      stepNumber: '04',
      title: 'Livraison ou retrait',
      description: 'Mise à disposition à Ouagadougou selon le mode convenu.',
    },
  ],
  seoByRoute: {
    '/': {
      title: 'EC BURKINA – Imprimerie & Communication Visuelle à Ouagadougou',
      description:
        'Votre image de marque, de la conception à l’impression. Imprimerie numérique, imprimerie offset, gadgets publicitaires et fournitures de bureau à Ouagadougou.',
    },
    '/services': {
      title: 'Services – Imprimerie numérique, offset & gadgets | EC BURKINA',
      description:
        'Découvrez les quatre activités d’EC BURKINA à Ouagadougou : imprimerie numérique, imprimerie offset, gadgets publicitaires et fournitures de bureau.',
    },
    '/catalogue': {
      title: 'Catalogue – Nos produits imprimés et gadgets | EC BURKINA',
      description:
        'Consultez le catalogue EC BURKINA : cartes de visite, flyers, plaquettes, kakémonos, banderoles, polos, tasses, papeterie administrative et branding.',
    },
    '/realisations': {
      title: 'Réalisations – Galerie d’imprimerie et branding | EC BURKINA',
      description:
        'Espace dédié aux réalisations d’EC BURKINA à Ouagadougou en imprimerie, signalétique grand format et objets publicitaires.',
    },
    '/a-propos': {
      title: 'À propos – Pourquoi choisir EC BURKINA | Ouagadougou',
      description:
        'Savoir-faire, créativité, innovation et prix-délai : découvrez l’engagement d’EC BURKINA pour votre communication visuelle à Ouagadougou.',
    },
    '/devis': {
      title: 'Demander un devis gratuit – Imprimerie Ouagadougou | EC BURKINA',
      description:
        'Préparez votre demande de devis pour vos travaux d’imprimerie, kakémonos, cartes de visite ou gadgets publicitaires avec EC BURKINA.',
    },
    '/contact': {
      title: 'Contact – Téléphones, e-mail et localisation | EC BURKINA',
      description:
        'Contactez EC BURKINA à Ouagadougou, Burkina Faso par téléphone, WhatsApp ou e-mail (ecburkina@gmail.com).',
    },
    '/mentions-legales': {
      title: 'Mentions légales | EC BURKINA',
      description: 'Mentions légales du site officiel d’EC BURKINA à Ouagadougou.',
    },
    '/politique-de-confidentialite': {
      title: 'Politique de confidentialité | EC BURKINA',
      description: 'Politique de confidentialité et protection des données du site EC BURKINA.',
    },
  } as Record<RoutePath, { title: string; description: string }>,
} as const;
