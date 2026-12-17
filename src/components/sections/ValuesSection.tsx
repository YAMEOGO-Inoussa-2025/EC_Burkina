import { Award, Clock, Lightbulb, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

const VALUE_ICONS: Record<string, typeof Award> = {
  'savoir-faire': Award,
  creativite: Sparkles,
  innovation: Lightbulb,
  'prix-delai': Clock,
};

export function ValuesSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? 'py-12' : 'py-16 sm:py-20 bg-white'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#0A9FE0] mb-2">Engagements</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3E5566]">
            Nos valeurs
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SITE_CONFIG.values.map((value, index) => {
            const Icon = VALUE_ICONS[value.id] || Award;
            return (
              <div
                key={value.id}
                className="rounded-2xl border border-slate-200 bg-[#F4F8FB] p-6 flex flex-col justify-between transition-colors hover:border-[#0A9FE0]/50"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-[#0066B3]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display font-semibold text-sm text-slate-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#3E5566]">
                    {value.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{value.subtitle}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
