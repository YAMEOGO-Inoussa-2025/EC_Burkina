import {
  ArrowRight,
  Briefcase,
  Gift,
  Image as ImageIcon,
  Layers,
  MessageCircle,
  Printer,
} from 'lucide-react';
import { useState } from 'react';
import { CtaSection } from '../components/sections/CtaSection';
import { ValuesSection } from '../components/sections/ValuesSection';
import { HeroPrintComposition } from '../components/ui/PrintIllustrations';
import { ProductVisual } from '../components/ui/ProductVisual';
import { SITE_CONFIG } from '../config/siteConfig';
import { DEMO_CATALOG_PRODUCTS } from '../data/catalogue';
import { REALISATION_SLOTS } from '../data/realisations';
import { SERVICES_DATA } from '../data/services';
import { useRouter } from '../hooks/useRouter';
import { ServiceId } from '../types';
import { buildWhatsAppUrl } from '../utils/contact';

const SERVICE_ICONS: Record<ServiceId, typeof Printer> = {
  'imprimerie-numerique': Printer,
  'imprimerie-offset': Layers,
  'gadgets-publicitaires': Gift,
  'fournitures-bureau': Briefcase,
};

export function HomePage() {
  const { navigate } = useRouter();
  const [heroImageError, setHeroImageError] = useState(false);
  const featuredProducts = DEMO_CATALOG_PRODUCTS.filter((p) => p.featuredOnHome)
    .sort((a, b) => (a.homeOrder ?? 99) - (b.homeOrder ?? 99))
    .slice(0, 6);

  return (
    <div>
      {/* B. Hero section */}
      <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold text-[#0A9FE0]">
                EC BURKINA · Ouagadougou, Burkina Faso
              </p>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[46px] text-[#3E5566] leading-[1.15] tracking-tight">
                {SITE_CONFIG.officialTexts.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {SITE_CONFIG.officialTexts.heroSubtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/devis')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E31E24] hover:bg-[#B8151A] text-white font-semibold text-base transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E31E24]"
                >
                  <span>Demander un devis</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#0A9FE0] text-[#0066B3] hover:bg-[#F4F8FB] font-semibold text-base transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0A9FE0]"
                >
                  <MessageCircle className="w-4 h-4 text-[#0A9FE0]" />
                  <span>Écrire sur WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              {heroImageError ? (
                <HeroPrintComposition />
              ) : (
                <div className="relative w-full h-full min-h-[320px] lg:min-h-[430px] rounded-3xl overflow-hidden border border-slate-200 bg-[#F4F8FB] shadow-sm">
                  <img
                    src={SITE_CONFIG.heroImage.src}
                    alt={SITE_CONFIG.heroImage.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="w-full h-full lg:h-full object-cover object-top"
                  />
                  {/* Courbe discrète aux couleurs EC BURKINA */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 120"
                    className="pointer-events-none absolute -bottom-1 -right-1 w-40 sm:w-52"
                    fill="none"
                  >
                    <path
                      d="M40 120C110 96 180 56 240 0V120H40Z"
                      fill="#0A9FE0"
                      fillOpacity="0.88"
                    />
                    <path
                      d="M12 120C95 98 175 56 240 0"
                      stroke="#E31E24"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* C. Nos activités */}
      <section className="py-16 sm:py-20 bg-[#F4F8FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-sm font-semibold text-[#0A9FE0] mb-2">Savoir-faire</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3E5566]">
                Nos activités
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066B3] hover:text-[#E31E24] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Voir le détail des services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_DATA.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              return (
                <article
                  key={service.id}
                  className="rounded-2xl bg-white border border-slate-200/90 p-6 flex flex-col justify-between transition-all hover:border-[#0A9FE0] hover:shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F4F8FB] border border-[#0A9FE0]/20 flex items-center justify-center text-[#0066B3]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#3E5566]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-100">
                    <a
                      href="/services"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('/services');
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066B3] hover:text-[#E31E24] transition-colors"
                    >
                      <span>Découvrir le service</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Produits phares */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-sm font-semibold text-[#0A9FE0] mb-2">Aperçu du catalogue</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3E5566]">
                Produits phares
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/catalogue')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066B3] hover:text-[#E31E24] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Explorer tout le catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() =>
                  navigate('/devis', { produit: product.id, famille: product.familyId })
                }
                className="group text-left rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-[#0A9FE0] hover:shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9FE0]"
              >
                <ProductVisual product={product} />
                <div className="mt-4 space-y-1.5">
                  <p className="text-xs font-medium text-[#0A9FE0]">{product.familyName}</p>
                  <h3 className="font-display font-bold text-lg text-[#3E5566] group-hover:text-[#0066B3] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {product.shortDescription}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[#E31E24]">
                  <span>Demander un devis</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* E. Nos valeurs */}
      <ValuesSection />

      {/* F. Pourquoi EC BURKINA ? */}
      <section className="py-16 sm:py-20 bg-[#F4F8FB] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-semibold text-[#0A9FE0]">Identité & vision</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#3E5566]">
                {SITE_CONFIG.officialTexts.whyHeading}
              </h2>
              <button
                type="button"
                onClick={() => navigate('/a-propos')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066B3] hover:text-[#E31E24] transition-colors cursor-pointer pt-1"
              >
                <span>En savoir plus sur EC BURKINA</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
              {SITE_CONFIG.officialTexts.whyParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === SITE_CONFIG.officialTexts.whyParagraphs.length - 1
                      ? 'text-base sm:text-lg font-semibold text-[#0066B3] leading-relaxed pt-1'
                      : 'text-base text-slate-700 leading-relaxed'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* G. Nos réalisations (6 emplacements) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-sm font-semibold text-[#0A9FE0] mb-2">Portfolio</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3E5566]">
                Nos réalisations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/realisations')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066B3] hover:text-[#E31E24] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Ouvrir la galerie</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {REALISATION_SLOTS.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => navigate('/realisations')}
                className="group text-left rounded-2xl border border-dashed border-slate-300 bg-[#F4F8FB] p-6 flex flex-col justify-between min-h-[220px] transition-colors hover:border-[#0A9FE0] cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{slot.categoryLabel}</span>
                  <span className="tabular-nums">0{slot.slotNumber}</span>
                </div>

                <div className="my-6 flex flex-col items-center justify-center text-center space-y-2">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0A9FE0]">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold text-[#3E5566]">{slot.placeholderLabel}</p>
                </div>

                <p className="font-display font-semibold text-sm text-[#0066B3] group-hover:text-[#E31E24] transition-colors">
                  {slot.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* H. Comment ça marche ? */}
      <section className="py-16 sm:py-20 bg-[#F4F8FB] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-sm font-semibold text-[#0A9FE0] mb-2">Accompagnement</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3E5566]">
              Comment ça marche ?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SITE_CONFIG.processSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3"
              >
                <span className="inline-block font-display font-bold text-2xl text-[#E31E24] tabular-nums">
                  {step.stepNumber}
                </span>
                <h3 className="font-display font-bold text-lg text-[#3E5566]">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. Appel à l'action final */}
      <CtaSection />
    </div>
  );
}
