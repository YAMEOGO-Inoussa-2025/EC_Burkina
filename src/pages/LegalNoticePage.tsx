import { PageHeader } from '../components/layout/PageHeader';
import { SITE_CONFIG } from '../config/siteConfig';

export function LegalNoticePage() {
  return (
    <div>
      <PageHeader
        kicker="Informations réglementaires · Modèle à compléter"
        title="Mentions légales"
        subtitle="Modèle structuré de mentions légales pour le site officiel d’EC BURKINA."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F8FB] p-5 text-sm text-[#3E5566]">
            Les champs marqués <strong>[À compléter]</strong> doivent être renseignés avec les
            informations juridiques officielles de l’entreprise avant la mise en production finale.
          </div>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[#3E5566]">1. Éditeur du site</h2>
            <p>
              <strong>Nom de l’entreprise :</strong> {SITE_CONFIG.company.name}
            </p>
            <p>
              <strong>Activité :</strong> {SITE_CONFIG.company.sector}
            </p>
            <p>
              <strong>Forme juridique :</strong> [À compléter]
            </p>
            <p>
              <strong>Numéro RCCM / IFU :</strong> [À compléter]
            </p>
            <p>
              <strong>Siège / Adresse :</strong> {SITE_CONFIG.company.locationDisplay} —{' '}
              {SITE_CONFIG.company.address}
            </p>
            <p>
              <strong>Responsable de publication :</strong> [À compléter]
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[#3E5566]">2. Coordonnées</h2>
            <p>
              <strong>Téléphones :</strong>{' '}
              {SITE_CONFIG.contact.phones.map((p) => p.display).join(' / ')}
            </p>
            <p>
              <strong>E-mail :</strong> {SITE_CONFIG.contact.email}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[#3E5566]">3. Hébergement</h2>
            <p>
              <strong>Hébergeur :</strong> [À compléter lors du déploiement final — Firebase
              Hosting ou Cloud Run]
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[#3E5566]">
              4. Propriété intellectuelle
            </h2>
            <p>
              Le logo officiel EC BURKINA, les textes institutionnels et les contenus visuels du
              présent site sont la propriété d’EC BURKINA ou utilisés avec son autorisation. Toute
              reproduction non autorisée est interdite. [À compléter selon les besoins juridiques].
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
