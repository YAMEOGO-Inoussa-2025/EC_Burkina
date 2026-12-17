import { PageHeader } from '../components/layout/PageHeader';
import { SITE_CONFIG } from '../config/siteConfig';

export function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        kicker="Protection des données · Modèle à compléter"
        title="Politique de confidentialité"
        subtitle="Modèle de politique de confidentialité relatif à l’utilisation du site EC BURKINA."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F8FB] p-5 text-sm text-[#3E5566]">
            Ce document est un modèle à compléter avant la mise en ligne définitive et
            l’activation des formulaires connectés.
          </div>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[#3E5566]">
              1. Responsable du traitement
            </h2>
            <p>
              {SITE_CONFIG.company.name}, {SITE_CONFIG.company.locationDisplay} (
              {SITE_CONFIG.contact.email}). [À compléter avec le nom du représentant légal].
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[#3E5566]">
              2. Données collectées
            </h2>
            <p>
              À l’Étape 1 (site public vitrine), aucune donnée saisie dans les aperçus de
              formulaires n’est transmise ni stockée sur un serveur. Lors de l’activation du
              système de devis (Étape 3), seules les informations nécessaires à l’établissement de
              votre devis (nom, téléphone, entreprise, e-mail, caractéristiques du support et
              fichiers fournis) seront recueillies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[#3E5566]">
              3. Finalité et conservation
            </h2>
            <p>
              Les données transmises serviront exclusivement au traitement des demandes de devis et
              au suivi des commandes. Durée de conservation : [À compléter].
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[#3E5566]">4. Vos droits</h2>
            <p>
              Pour toute question relative à vos données personnelles, vous pouvez contacter{' '}
              {SITE_CONFIG.company.name} à l’adresse {SITE_CONFIG.contact.email}. [À compléter
              selon la réglementation applicable].
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
