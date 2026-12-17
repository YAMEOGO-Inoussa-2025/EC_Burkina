import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'imprimerie-numerique',
    title: 'Imprimerie numérique',
    summary: 'Supports de communication, grand format et tirages personnalisés.',
    description:
      'Production de vos supports de communication visuelle et de signalétique, des formats standards aux affichages grand format, avec une ligne graphique homogène.',
    associatedProducts: [
      'Cartes de visite',
      'Affiches',
      'Flyers',
      'Plaquettes',
      'Dépliants',
      'Cartes d’invitation',
      'Autocollants',
      'Étiquettes',
      'Kakémonos et dérouleurs',
      'Banderoles sur bâche',
      'Boîtes à images',
      'Enseignes, panneaux et totems',
    ],
  },
  {
    id: 'imprimerie-offset',
    title: 'Imprimerie offset',
    summary: 'Documents administratifs, médicaux et papeterie professionnelle.',
    description:
      'Réalisation de vos imprimés professionnels, documents de gestion quotidienne et supports institutionnels destinés aux entreprises, organisations et établissements.',
    associatedProducts: [
      'Imprimés administratifs',
      'Imprimés médicaux',
      'Carnets autocopiants',
      'Blocs-notes',
      'Agendas',
      'Calendriers',
      'Plaquettes et dépliants',
      'Cartes de visite',
    ],
  },
  {
    id: 'gadgets-publicitaires',
    title: 'Gadgets publicitaires',
    summary: 'Objets promotionnels, textiles marqués et branding publicitaire.',
    description:
      'Personnalisation de textiles et d’objets promotionnels à l’image de votre organisation pour renforcer votre visibilité lors de vos campagnes et événements.',
    associatedProducts: [
      'Polos',
      'T-shirts',
      'Casquettes',
      'Tasses',
      'Porte-clés',
      'Stylos publicitaires',
      'Clés USB personnalisées',
      'Badges',
      'Branding publicitaire',
    ],
  },
  {
    id: 'fournitures-bureau',
    title: 'Fournitures de bureau',
    summary: 'Catégorie à compléter ultérieurement.',
    description:
      'EC BURKINA propose une offre dédiée aux fournitures de bureau pour accompagner l’équipement quotidien des entreprises et administrations à Ouagadougou.',
    associatedProducts: [],
    toBeCompleted: true,
  },
];
