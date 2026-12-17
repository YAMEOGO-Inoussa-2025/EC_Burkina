import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useRouter } from '../../hooks/useRouter';

export function CtaSection() {
  const { navigate } = useRouter();

  return (
    <section className="py-16 sm:py-20 bg-[#F4F8FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#3E5566] text-white px-6 py-12 sm:px-12 sm:py-16">
          {/* Courbe décorative rappelant la plaquette officielle */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 300"
            className="pointer-events-none absolute -right-12 -top-12 w-72 sm:w-96 opacity-25"
            fill="none"
          >
            <path
              d="M40 0C160 60 280 140 360 300"
              stroke="#0A9FE0"
              strokeWidth="28"
              strokeLinecap="round"
            />
            <path
              d="M110 -20C220 40 320 120 390 250"
              stroke="#E31E24"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative max-w-3xl space-y-5">
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight text-white">
              Confiez-nous la conception et la réalisation de vos supports
            </h2>
            {SITE_CONFIG.officialTexts.ctaOfficial.map((paragraph, idx) => (
              <p key={idx} className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {paragraph}
              </p>
            ))}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/devis')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E31E24] hover:bg-[#B8151A] text-white font-semibold text-base transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E31E24]"
              >
                <span>Demander un devis</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 text-white font-medium text-base transition-colors cursor-pointer"
              >
                <span>Nous contacter</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
