import { ArrowRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { CtaSection } from '../components/sections/CtaSection';
import { ProductVisual } from '../components/ui/ProductVisual';
import { SITE_CONFIG } from '../config/siteConfig';
import { DEMO_CATALOG_PRODUCTS, PRODUCT_FAMILIES } from '../data/catalogue';
import { useRouter } from '../hooks/useRouter';
import { ProductFamilyId } from '../types';

export function CataloguePage() {
  const { navigate } = useRouter();
  const [selectedFamily, setSelectedFamily] = useState<ProductFamilyId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return DEMO_CATALOG_PRODUCTS.filter((product) => {
      const matchesFamily =
        selectedFamily === 'all' || product.familyId === selectedFamily;
      if (!matchesFamily) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.familyName.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query)
      );
    });
  }, [selectedFamily, searchQuery]);

  const activeFamilyMeta = useMemo(
    () => PRODUCT_FAMILIES.find((f) => f.id === selectedFamily),
    [selectedFamily]
  );

  return (
    <div>
      <PageHeader
        kicker="Catalogue provisoire · 6 familles de supports"
        title="Nos produits imprimés et gadgets"
        subtitle="Parcourez nos six familles de produits et sélectionnez un support pour préparer votre demande de devis personnalisé."
      />

      {/* Barre de recherche et filtres par famille */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un produit (ex. carte de visite, kakémono, polo)..."
                aria-label="Rechercher un produit dans le catalogue"
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 bg-[#F4F8FB] text-sm text-[#3E5566] placeholder:text-slate-400 focus:outline-none focus:border-[#0A9FE0] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Effacer la recherche"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <p className="text-sm text-slate-500 tabular-nums">
              {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} de
              démonstration affiché{filteredProducts.length > 1 ? 's' : ''}
            </p>
          </div>

          {/* Filtres par catégorie */}
          <div
            role="tablist"
            aria-label="Filtrer par famille de produits"
            className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F4F8FB] rounded-xl border border-slate-200/70"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedFamily === 'all'}
              onClick={() => setSelectedFamily('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedFamily === 'all'
                  ? 'bg-white text-[#0066B3] shadow-xs font-semibold'
                  : 'text-[#3E5566] hover:text-[#0066B3]'
              }`}
            >
              Toutes les familles
            </button>

            {PRODUCT_FAMILIES.map((family) => {
              const active = selectedFamily === family.id;
              return (
                <button
                  key={family.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFamily(family.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#0066B3] shadow-xs font-semibold'
                      : 'text-[#3E5566] hover:text-[#0066B3]'
                  }`}
                >
                  {family.name}
                </button>
              );
            })}
          </div>

          {/* Cas particulier Fournitures de bureau ou recherche vide */}
          {activeFamilyMeta?.toBeCompleted ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F4F8FB] p-8 sm:p-10 text-center space-y-4">
              <h2 className="font-display font-bold text-xl text-[#3E5566]">
                {activeFamilyMeta.name}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
                {activeFamilyMeta.description}
              </p>
              <button
                type="button"
                onClick={() =>
                  navigate('/devis', { famille: activeFamilyMeta.id })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E31E24] hover:bg-[#B8151A] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <span>Demander un devis pour cette catégorie</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-[#F4F8FB] p-8 sm:p-10 text-center space-y-3">
              <p className="font-display font-semibold text-lg text-[#3E5566]">
                Aucun produit de démonstration ne correspond à « {searchQuery} ».
              </p>
              <p className="text-sm text-slate-600">
                Vous pouvez réinitialiser la recherche ou nous préciser votre besoin dans le
                formulaire de devis.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedFamily('all');
                  }}
                  className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-[#3E5566] cursor-pointer"
                >
                  Réinitialiser les filtres
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/devis')}
                  className="px-4 py-2 rounded-lg bg-[#E31E24] text-white text-sm font-semibold cursor-pointer"
                >
                  Demander un devis sur mesure
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between transition-all hover:border-[#0A9FE0] hover:shadow-sm"
                >
                  <div>
                    <ProductVisual product={product} />
                    <div className="mt-4 space-y-1.5">
                      <p className="text-xs font-medium text-[#0A9FE0]">{product.familyName}</p>
                      <h2 className="font-display font-bold text-lg text-[#3E5566]">
                        {product.name}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {product.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">Sur devis</span>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/devis', { produit: product.id, famille: product.familyId })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E31E24] hover:bg-[#B8151A] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Demander un devis</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Vue complète des 6 familles officielles de la plaquette */}
          <div className="pt-10 border-t border-slate-200 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#0A9FE0] mb-1">Nomenclature officielle</p>
              <h2 className="font-display font-bold text-2xl text-[#3E5566]">
                Ensemble des six familles de produits
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCT_FAMILIES.map((family, idx) => (
                <div
                  key={family.id}
                  className="rounded-2xl border border-slate-200 bg-[#F4F8FB] p-6 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Famille 0{idx + 1}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#3E5566]">{family.name}</h3>
                  <p className="text-sm text-slate-600">{family.description}</p>
                  {family.items.length > 0 ? (
                    <ul className="pt-2 space-y-1.5 text-sm text-[#3E5566]">
                      {family.items.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0A9FE0] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="pt-2 text-xs font-medium text-slate-500">
                      Catégorie à compléter ultérieurement.
                    </p>
                  )}
                </div>
              ))}
            </div>

            <p className="text-center font-display font-semibold text-base sm:text-lg text-[#3E5566] pt-4">
              {SITE_CONFIG.officialTexts.catalogFooterNote}
            </p>
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
