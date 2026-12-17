import { MessageCircle, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { buildWhatsAppUrl } from '../../utils/contact';

export function FloatingActions() {
  const [phoneModalOpen, setPhoneModalOpen] = useState(false);

  return (
    <>
      {/* Boutons flottants en bas d'écran */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
        {/* Bouton Appeler sur mobile uniquement pour choisir parmi les 3 numéros */}
        <button
          type="button"
          onClick={() => setPhoneModalOpen(true)}
          aria-label="Appeler EC BURKINA"
          className="md:hidden inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#3E5566] hover:bg-[#2F4352] text-white text-sm font-semibold shadow-lg transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3E5566]"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Appeler</span>
        </button>

        {/* Bouton WhatsApp flottant sur toutes les pages */}
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Écrire à EC BURKINA sur WhatsApp"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0A9FE0] hover:bg-[#0066B3] text-white text-sm font-semibold shadow-lg transition-transform hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0A9FE0]"
        >
          <MessageCircle className="w-5 h-5 shrink-0" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>

      {/* Sélecteur des 3 numéros officiels sur mobile */}
      {phoneModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="phone-selector-title"
          onClick={() => setPhoneModalOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 shadow-xl p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h2 id="phone-selector-title" className="font-display font-bold text-lg text-[#3E5566]">
                Appeler EC BURKINA
              </h2>
              <button
                type="button"
                onClick={() => setPhoneModalOpen(false)}
                aria-label="Fermer la fenêtre d'appel"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600">
              Choisissez un numéro pour appeler directement notre équipe à Ouagadougou :
            </p>

            <div className="space-y-2.5">
              {SITE_CONFIG.contact.phones.map((phone) => (
                <a
                  key={phone.id}
                  href={phone.telHref}
                  onClick={() => setPhoneModalOpen(false)}
                  className="flex items-center justify-between gap-3 w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#F4F8FB] hover:border-[#0A9FE0] text-[#3E5566] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-base tabular-nums">{phone.display}</div>
                    <div className="text-xs text-slate-500">{phone.label}</div>
                  </div>
                  <Phone className="w-5 h-5 text-[#E31E24] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
