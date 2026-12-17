import { MapPin } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { CtaSection } from '../components/sections/CtaSection';
import { ValuesSection } from '../components/sections/ValuesSection';
import { SITE_CONFIG } from '../config/siteConfig';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        kicker="À propos"
        title="EC BURKINA, votre partenaire en imprimerie et communication visuelle"
        subtitle="Basée à Ouagadougou au Burkina Faso, notre entreprise conçoit et réalise vos supports de communication."
      />

      {/* Pourquoi EC BURKINA ? */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3E5566]">
                {SITE_CONFIG.officialTexts.whyHeading}
              </h2>

              <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                <p>{SITE_CONFIG.officialTexts.whyParagraphs[0]}</p>
                <p>{SITE_CONFIG.officialTexts.whyParagraphs[1]}</p>
              </div>

              <div className="rounded-2xl bg-[#F4F8FB] border border-[#0A9FE0]/25 p-6 sm:p-8">
                <p className="font-display font-bold text-lg sm:text-xl text-[#0066B3] leading-relaxed">
                  « {SITE_CONFIG.officialTexts.whyParagraphs[2]} »
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#F4F8FB] p-6 sm:p-8 space-y-5">
              <h3 className="font-display font-bold text-lg text-[#3E5566]">
                Fiche d’entreprise
              </h3>

              <dl className="space-y-4 text-sm">
                <div className="flex flex-col gap-1 pb-3 border-b border-slate-200">
                  <dt className="text-slate-500">Raison sociale</dt>
                  <dd className="font-semibold text-[#3E5566]">{SITE_CONFIG.company.name}</dd>
                </div>

                <div className="flex flex-col gap-1 pb-3 border-b border-slate-200">
                  <dt className="text-slate-500">Secteur d’activité</dt>
                  <dd className="font-semibold text-[#3E5566]">{SITE_CONFIG.company.sector}</dd>
                </div>

                <div className="flex flex-col gap-1 pb-3 border-b border-slate-200">
                  <dt className="text-slate-500">Localisation</dt>
                  <dd className="font-semibold text-[#3E5566] inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#E31E24]" />
                    <span>{SITE_CONFIG.company.locationDisplay}</span>
                  </dd>
                </div>

                <div className="flex flex-col gap-1 pb-3 border-b border-slate-200">
                  <dt className="text-slate-500">Informations complémentaires</dt>
                  <dd className="font-medium text-slate-600">
                    [À compléter : année de création, équipe]
                  </dd>
                </div>

                <div className="flex flex-col gap-1">
                  <dt className="text-slate-500">Adresse précise & horaires</dt>
                  <dd className="font-medium text-slate-600">
                    Adresse : {SITE_CONFIG.company.address} · Horaires : {SITE_CONFIG.company.hours}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <ValuesSection />
      <CtaSection />
    </div>
  );
}
