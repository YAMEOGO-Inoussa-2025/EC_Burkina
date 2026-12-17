import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { CtaSection } from '../components/sections/CtaSection';
import { ValuesSection } from '../components/sections/ValuesSection';
import { ServiceIllustration } from '../components/ui/PrintIllustrations';
import { SERVICES_DATA } from '../data/services';
import { useRouter } from '../hooks/useRouter';

export function ServicesPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHeader
        kicker="Nos quatre activités"
        title="Des solutions complètes en imprimerie et communication visuelle"
        subtitle="EC BURKINA accompagne les entreprises, institutions et professionnels à Ouagadougou de la conception graphique jusqu’à l’impression et la personnalisation de supports."
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICES_DATA.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="rounded-2xl bg-[#F4F8FB] border border-slate-200/80 p-5">
                  <ServiceIllustration serviceId={service.id} />
                </div>
              </div>

              <div className={`lg:col-span-7 space-y-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-[#0A9FE0] tabular-nums">
                    0{index + 1}. Activité EC BURKINA
                  </p>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3E5566]">
                    {service.title}
                  </h2>
                </div>

                <p className="text-base text-slate-600 leading-relaxed">{service.description}</p>

                {service.toBeCompleted ? (
                  <div className="rounded-xl bg-[#F4F8FB] border border-slate-200 p-4 text-sm text-slate-600">
                    Liste détaillée des produits de cette catégorie : [À compléter ultérieurement].
                    Contactez-nous directement pour vos besoins en fournitures de bureau.
                  </div>
                ) : (
                  <div>
                    <h3 className="font-display font-semibold text-sm text-[#3E5566] mb-3">
                      Produits associés issus du catalogue :
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.associatedProducts.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check className="w-4 h-4 text-[#0A9FE0] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('/devis')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E31E24] hover:bg-[#B8151A] text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <span>Demander un devis</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/catalogue')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 hover:border-[#0A9FE0] text-[#3E5566] font-medium text-sm transition-colors cursor-pointer"
                  >
                    <span>Voir le catalogue</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ValuesSection />
      <CtaSection />
    </div>
  );
}
