import { ArrowRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { CtaSection } from '../components/sections/CtaSection';
import { REALISATION_SLOTS } from '../data/realisations';
import { useRouter } from '../hooks/useRouter';
import { ProductFamilyId, RealisationSlot } from '../types';

const FILTER_OPTIONS: { id: ProductFamilyId | 'all'; label: string }[] = [
  { id: 'all', label: 'Toutes les catégories' },
  { id: 'papeterie-administratif', label: 'Papeterie et administratif' },
  { id: 'communication-imprimee', label: 'Communication imprimée' },
  { id: 'grand-format-signaletique', label: 'Grand format et signalétique' },
  { id: 'textile-gadgets', label: 'Textile et gadgets publicitaires' },
  { id: 'branding-publicitaire', label: 'Branding publicitaire' },
];

export function RealisationsPage() {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<ProductFamilyId | 'all'>('all');
  const [activeSlot, setActiveSlot] = useState<RealisationSlot | null>(null);

  const filteredSlots = useMemo(() => {
    if (selectedCategory === 'all') return REALISATION_SLOTS;
    return REALISATION_SLOTS.filter((slot) => slot.categoryId === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <PageHeader
        kicker="Galerie de réalisations"
        title="Nos réalisations d’impression et de communication visuelle"
        subtitle="Cet espace est structuré pour accueillir prochainement les photographies réelles des productions EC BURKINA."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Filtres par catégorie */}
          <div
            role="tablist"
            aria-label="Filtrer les réalisations par catégorie"
            className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F4F8FB] rounded-xl border border-slate-200/70"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = selectedCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(option.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#0066B3] shadow-xs font-semibold'
                      : 'text-[#3E5566] hover:text-[#0066B3]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* Grille des 6 emplacements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSlots.map((slot) => (
              <article
                key={slot.id}
                className="rounded-2xl border border-dashed border-slate-300 bg-[#F4F8FB] p-6 flex flex-col justify-between min-h-[280px] transition-colors hover:border-[#0A9FE0]"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{slot.categoryLabel}</span>
                  <span className="tabular-nums">Emplacement 0{slot.slotNumber}</span>
                </div>

                <div className="my-8 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#0A9FE0]">
                    <ImageIcon className="w-7 h-7" />
                  </div>
                  <p className="text-sm font-semibold text-[#3E5566]">{slot.placeholderLabel}</p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <h2 className="font-display font-semibold text-sm text-[#3E5566]">
                    {slot.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveSlot(slot)}
                    aria-label={`Agrandir ${slot.title}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#0A9FE0] text-xs font-medium text-[#0066B3] transition-colors cursor-pointer shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Aperçu</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fenêtre d'agrandissement (Lightbox) */}
      {activeSlot && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setActiveSlot(null)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#0A9FE0]">{activeSlot.categoryLabel}</p>
                <h2 id="lightbox-title" className="font-display font-bold text-lg text-[#3E5566]">
                  {activeSlot.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveSlot(null)}
                aria-label="Fermer l'aperçu"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 bg-[#F4F8FB] flex flex-col items-center justify-center text-center min-h-[260px] space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#0A9FE0]">
                <ImageIcon className="w-8 h-8" />
              </div>
              <p className="font-display font-semibold text-base text-[#3E5566]">
                {activeSlot.placeholderLabel}
              </p>
              <p className="text-xs text-slate-500 max-w-sm">
                Emplacement réservé pour l’ajout dynamique de photographies via l’espace
                d’administration (Étape 2).
              </p>
            </div>

            <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Emplacement 0{activeSlot.slotNumber}
              </span>
              <button
                type="button"
                onClick={() => {
                  const category =
                    activeSlot.categoryId === 'tous' ? undefined : activeSlot.categoryId;
                  setActiveSlot(null);
                  navigate('/devis', category ? { famille: category } : undefined);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E31E24] hover:bg-[#B8151A] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Demander un devis similaire</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <CtaSection />
    </div>
  );
}
