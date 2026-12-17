import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useRouter } from '../../hooks/useRouter';
import { RoutePath } from '../../types';

export function Header() {
  const { currentPath, navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (path: RoutePath) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1 : Logo officiel + nom de marque (sans badge ni sous-titre) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9FE0] rounded-lg"
        >
          <img
            src={SITE_CONFIG.logo.src}
            alt={SITE_CONFIG.logo.alt}
            className="h-10 sm:h-12 w-auto object-contain shrink-0"
          />
          <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#3E5566] whitespace-nowrap shrink-0">
            {SITE_CONFIG.company.name}
          </span>
        </a>

        {/* Zone 2 : Liens de navigation desktop */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {SITE_CONFIG.navigation.main.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9FE0] rounded ${
                  isActive
                    ? 'text-[#0066B3] font-semibold'
                    : 'text-[#3E5566] hover:text-[#0A9FE0]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#E31E24] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3 : Bouton d'action principal + déclencheur menu mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav(SITE_CONFIG.navigation.quotePath)}
            className="px-4 py-2 sm:px-5 sm:py-2.5 text-sm font-semibold text-white bg-[#E31E24] hover:bg-[#B8151A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E31E24]"
          >
            {SITE_CONFIG.navigation.quoteCtaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#3E5566] hover:bg-[#F4F8FB] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu responsive mobile */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col space-y-1">
            {SITE_CONFIG.navigation.main.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F4F8FB] text-[#0066B3] font-semibold'
                      : 'text-[#3E5566] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={SITE_CONFIG.contact.phones[0].telHref}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[#3E5566] bg-[#F4F8FB]"
            >
              <Phone className="w-4 h-4 text-[#0A9FE0]" />
              <span>{SITE_CONFIG.contact.phones[0].display}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
