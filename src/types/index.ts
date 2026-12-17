export type RoutePath =
  | '/'
  | '/services'
  | '/catalogue'
  | '/realisations'
  | '/a-propos'
  | '/devis'
  | '/contact'
  | '/mentions-legales'
  | '/politique-de-confidentialite';

export type ProductFamilyId =
  | 'papeterie-administratif'
  | 'communication-imprimee'
  | 'grand-format-signaletique'
  | 'textile-gadgets'
  | 'branding-publicitaire'
  | 'fournitures-bureau';

export type ServiceId =
  | 'imprimerie-numerique'
  | 'imprimerie-offset'
  | 'gadgets-publicitaires'
  | 'fournitures-bureau';

export interface PhoneNumberConfig {
  id: string;
  label: string;
  display: string;
  telHref: string;
  isPrimary?: boolean;
}

export interface ProductFamily {
  id: ProductFamilyId;
  name: string;
  description: string;
  items: string[];
  toBeCompleted?: boolean;
}

export interface CatalogProduct {
  id: string;
  name: string;
  familyId: ProductFamilyId;
  familyName: string;
  serviceId: ServiceId;
  shortDescription: string;
  featuredOnHome?: boolean;
  homeOrder?: number;
  imageUrl?: string;
  imageFit?: 'cover' | 'contain';
  illustrationType:
    | 'cartes-visite'
    | 'carnets'
    | 'imprimes-admin'
    | 'flyers'
    | 'depliants'
    | 'plaquettes'
    | 'affiches'
    | 'kakemono'
    | 'banderole'
    | 'polos'
    | 'tasses'
    | 'identite-visuelle';
}

export interface ServiceItem {
  id: ServiceId;
  title: string;
  summary: string;
  description: string;
  associatedProducts: string[];
  toBeCompleted?: boolean;
}

export interface RealisationSlot {
  id: string;
  slotNumber: number;
  title: string;
  categoryId: ProductFamilyId | 'tous';
  categoryLabel: string;
  placeholderLabel: string;
  isAdded: boolean;
  imageUrl?: string;
}
