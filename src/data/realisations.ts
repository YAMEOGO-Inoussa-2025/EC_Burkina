import { SITE_CONFIG } from '../config/siteConfig';
import { RealisationSlot } from '../types';

export const REALISATION_SLOTS: RealisationSlot[] = [
  {
    id: 'realisation-1',
    slotNumber: 1,
    title: 'Identité visuelle & papeterie',
    categoryId: 'papeterie-administratif',
    categoryLabel: 'Papeterie et administratif',
    placeholderLabel: SITE_CONFIG.officialTexts.realisationPlaceholder,
    isAdded: false,
  },
  {
    id: 'realisation-2',
    slotNumber: 2,
    title: 'Affiches, flyers & dépliants',
    categoryId: 'communication-imprimee',
    categoryLabel: 'Communication imprimée',
    placeholderLabel: SITE_CONFIG.officialTexts.realisationPlaceholder,
    isAdded: false,
  },
  {
    id: 'realisation-3',
    slotNumber: 3,
    title: 'Kakémonos et dérouleurs',
    categoryId: 'grand-format-signaletique',
    categoryLabel: 'Grand format et signalétique',
    placeholderLabel: SITE_CONFIG.officialTexts.realisationPlaceholder,
    isAdded: false,
  },
  {
    id: 'realisation-4',
    slotNumber: 4,
    title: 'Banderoles, enseignes et totems',
    categoryId: 'grand-format-signaletique',
    categoryLabel: 'Grand format et signalétique',
    placeholderLabel: SITE_CONFIG.officialTexts.realisationPlaceholder,
    isAdded: false,
  },
  {
    id: 'realisation-5',
    slotNumber: 5,
    title: 'Textiles et gadgets publicitaires',
    categoryId: 'textile-gadgets',
    categoryLabel: 'Textile et gadgets publicitaires',
    placeholderLabel: SITE_CONFIG.officialTexts.realisationPlaceholder,
    isAdded: false,
  },
  {
    id: 'realisation-6',
    slotNumber: 6,
    title: 'Branding publicitaire global',
    categoryId: 'branding-publicitaire',
    categoryLabel: 'Branding publicitaire',
    placeholderLabel: SITE_CONFIG.officialTexts.realisationPlaceholder,
    isAdded: false,
  },
];
