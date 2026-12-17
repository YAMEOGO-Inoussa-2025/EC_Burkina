import { DEMO_CATALOG_PRODUCTS, PRODUCT_FAMILIES } from '../data/catalogue';
import { REALISATION_SLOTS } from '../data/realisations';
import { SERVICES_DATA } from '../data/services';
import { CatalogProduct, ProductFamily, RealisationSlot, ServiceItem } from '../types';

/**
 * Couche d'abstraction des données (Étape 1 : données locales provisoires).
 * Préparée pour être raccordée à Firebase Firestore lors de l'Étape 2.
 */
export interface PublicDataRepository {
  getServices(): Promise<ServiceItem[]>;
  getProductFamilies(): Promise<ProductFamily[]>;
  getCatalogProducts(): Promise<CatalogProduct[]>;
  getRealisationSlots(): Promise<RealisationSlot[]>;
}

export const localDataRepository: PublicDataRepository = {
  async getServices() {
    return SERVICES_DATA;
  },
  async getProductFamilies() {
    return PRODUCT_FAMILIES;
  },
  async getCatalogProducts() {
    return DEMO_CATALOG_PRODUCTS;
  },
  async getRealisationSlots() {
    return REALISATION_SLOTS;
  },
};
