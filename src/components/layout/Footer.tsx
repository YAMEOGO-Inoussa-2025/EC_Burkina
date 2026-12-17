import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useRouter } from '../../hooks/useRouter';
import { RoutePath } from '../../types';
import { buildMailtoUrl, buildWhatsAppUrl } from '../../utils/contact';

export function Footer() {
  const { navigate } = useRouter();

  const handleNav = (path: RoutePath) => {
    navigate(path);
  };

  return (
    <footer className="bg-[#3E5566] text-white border-t border-[#2E4250]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Colonne 1 : Logo sur badge blanc (préservation du fond blanc original) & présentation */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 bg-white rounded-xl p-2.5 pr-4 shadow-sm">
              <img
                src={SITE_CONFIG.logo.src}
                alt={SITE_CONFIG.logo.alt}
                className="h-11 w-auto object-contain"
              />
              <span className="font-display font-bold text-base text-[#3E5566] whitespace-nowrap">
                {SITE_CONFIG.company.name}
              </span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Imprimerie numérique, imprimerie offset, gadgets publicitaires et fournitures de
              bureau à Ouagadougou, Burkina Faso.
            </p>
            <p className="text-xs text-slate-300">
              Savoir-faire · Créativité · Innovation · Prix - Délai
            </p>
          </div>

          {/* Colonne 2 : Navigation */}
          <div>
            <h2 className="font-display font-semibold text-base text-white mb-4">Navigation</h2>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.main.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.path);
                    }}
                    className="text-slate-200 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/devis"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('/devis');
                  }}
                  className="text-[#7DD3FC] hover:text-white font-medium transition-colors"
                >
                  Demander un devis
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Coordonnées officielles */}
          <div>
            <h2 className="font-display font-semibold text-base text-white mb-4">Coordonnées</h2>
            <ul className="space-y-3 text-sm text-slate-200">
              {SITE_CONFIG.contact.phones.map((phone) => (
                <li key={phone.id} className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#0A9FE0] shrink-0 mt-0.5" />
                  <a href={phone.telHref} className="hover:text-white transition-colors tabular-nums">
                    {phone.display}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#0A9FE0] shrink-0 mt-0.5" />
                <a href={buildMailtoUrl()} className="hover:text-white transition-colors break-all">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0A9FE0] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.company.locationDisplay}</span>
              </li>
              <li className="text-xs text-slate-300 pt-1">
                Adresse précise : {SITE_CONFIG.company.address}
              </li>
              <li className="text-xs text-slate-300">
                Horaires : {SITE_CONFIG.company.hours}
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Réseaux & Mentions légales */}
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-semibold text-base text-white mb-4">
                Réseaux & Contact direct
              </h2>
              <div className="space-y-2.5 text-sm">
                <div>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#7DD3FC] hover:text-white font-medium transition-colors"
                  >
                    Écrire sur WhatsApp
                  </a>
                </div>
                <p className="text-slate-300">
                  {SITE_CONFIG.contact.social.facebookLabel} : {SITE_CONFIG.contact.social.facebookStatus}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display font-semibold text-base text-white mb-3">
                Informations légales
              </h2>
              <ul className="space-y-2 text-sm">
                {SITE_CONFIG.navigation.legal.map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.path);
                      }}
                      className="text-slate-200 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.company.name} — {SITE_CONFIG.company.locationDisplay}.
          </p>
          <p>Imprimerie numérique, offset, gadgets publicitaires et fournitures de bureau.</p>
        </div>
      </div>
    </footer>
  );
}
