import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contact';

export function ContactPage() {
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        kicker="Contact"
        title="Contacter EC BURKINA à Ouagadougou"
        subtitle="Joignez notre équipe par téléphone, WhatsApp ou e-mail pour toute question ou demande de renseignements."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Coordonnées directes */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-[#F4F8FB] p-6 space-y-5">
              <h2 className="font-display font-bold text-xl text-[#3E5566]">
                Coordonnées officielles
              </h2>

              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-500">Téléphones</p>
                {SITE_CONFIG.contact.phones.map((phone) => (
                  <a
                    key={phone.id}
                    href={phone.telHref}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-[#0A9FE0] text-[#3E5566] transition-colors"
                  >
                    <div>
                      <span className="block font-semibold text-sm tabular-nums">
                        {phone.display}
                      </span>
                      <span className="block text-xs text-slate-500">{phone.label}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E31E24]">
                      <Phone className="w-4 h-4" />
                      <span>Appeler</span>
                    </span>
                  </a>
                ))}
              </div>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-semibold text-slate-500">Messagerie instantanée</p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-[#0A9FE0] hover:bg-[#0066B3] text-white font-semibold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Écrire sur WhatsApp</span>
                </a>
                <p className="text-xs text-slate-500">
                  Numéro WhatsApp : {SITE_CONFIG.contact.whatsapp.display}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200 text-sm text-[#3E5566]">
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#0A9FE0] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs text-slate-500">E-mail</span>
                    <a href={buildMailtoUrl()} className="font-medium hover:text-[#0066B3]">
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs text-slate-500">Localisation</span>
                    <span className="font-medium block">{SITE_CONFIG.company.locationDisplay}</span>
                    <span className="text-xs text-slate-500">
                      Adresse précise : {SITE_CONFIG.company.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0A9FE0] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs text-slate-500">Horaires</span>
                    <span className="text-slate-600">{SITE_CONFIG.company.hours}</span>
                  </div>
                </div>

                <div className="pt-2 text-xs text-slate-600">
                  Facebook : {SITE_CONFIG.contact.social.facebookStatus}
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire visuel de contact + Emplacement Google Maps */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="font-display font-bold text-xl text-[#3E5566]">
                  Envoyer un message
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Formulaire de contact visuel (Étape 1 — envoi automatisé à venir).
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#3E5566]">
                      Nom complet
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Votre nom"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#3E5566]">
                      Téléphone ou e-mail
                    </label>
                    <input
                      id="contact-phone"
                      type="text"
                      required
                      placeholder="Votre numéro ou adresse e-mail"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-[#3E5566]">
                    Objet
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder="Objet de votre message"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#3E5566]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Votre message pour EC BURKINA..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                  />
                </div>

                {contactSubmitted && (
                  <p role="status" className="text-sm font-medium text-[#0066B3] bg-[#F4F8FB] p-3 rounded-xl">
                    Aperçu visuel validé. Pour une réponse immédiate, utilisez nos numéros de
                    téléphone, WhatsApp ou l’adresse {SITE_CONFIG.contact.email}.
                  </p>
                )}

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#E31E24] hover:bg-[#B8151A] text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  Envoyer le message
                </button>
              </form>
            </div>

            {/* Emplacement Google Maps */}
            <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F4F8FB] p-8 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#E31E24]">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#3E5566]">
                Emplacement Google Maps — {SITE_CONFIG.company.locationDisplay}
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Carte interactive à intégrer dès que l’adresse exacte et les coordonnées GPS
                seront renseignées : {SITE_CONFIG.company.address}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
