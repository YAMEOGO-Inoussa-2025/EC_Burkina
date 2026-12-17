import { CheckCircle2, MessageCircle, Upload } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { SITE_CONFIG } from '../config/siteConfig';
import { DEMO_CATALOG_PRODUCTS, PRODUCT_FAMILIES } from '../data/catalogue';
import { useRouter } from '../hooks/useRouter';
import { buildWhatsAppUrl } from '../utils/contact';

export function QuotePage() {
  const { queryParams } = useRouter();

  const initialFamily = queryParams.get('famille') || '';
  const initialProductId = queryParams.get('produit') || '';

  const matchedProduct = useMemo(
    () => DEMO_CATALOG_PRODUCTS.find((p) => p.id === initialProductId),
    [initialProductId]
  );

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsappReachable, setWhatsappReachable] = useState(true);
  const [email, setEmail] = useState('');

  const [selectedFamily, setSelectedFamily] = useState(
    matchedProduct?.familyId || initialFamily || ''
  );
  const [selectedProduct, setSelectedProduct] = useState(
    matchedProduct?.name || initialProductId || ''
  );
  const [quantity, setQuantity] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [material, setMaterial] = useState('');
  const [colorMode, setColorMode] = useState<'couleur' | 'noir-et-blanc'>('couleur');
  const [finishes, setFinishes] = useState('');

  const [desiredDeadline, setDesiredDeadline] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<'retrait' | 'livraison'>('retrait');
  const [description, setDescription] = useState('');
  const [designOption, setDesignOption] = useState<'fichier-pret' | 'creation-maquette'>(
    'fichier-pret'
  );
  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  useEffect(() => {
    if (matchedProduct) {
      setSelectedFamily(matchedProduct.familyId);
      setSelectedProduct(matchedProduct.name);
    } else if (initialFamily) {
      setSelectedFamily(initialFamily);
    }
  }, [matchedProduct, initialFamily]);

  const availableProducts = useMemo(() => {
    const family = PRODUCT_FAMILIES.find((f) => f.id === selectedFamily);
    if (family && family.items.length > 0) return family.items;
    return PRODUCT_FAMILIES.flatMap((f) => f.items);
  }, [selectedFamily]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPreviewSubmitted(true);
  };

  const whatsappSummaryMessage = useMemo(() => {
    const parts = [
      'Bonjour EC Burkina, je souhaite un devis :',
      selectedProduct ? `Produit : ${selectedProduct}` : null,
      quantity ? `Quantité : ${quantity}` : null,
      fullName ? `Nom : ${fullName}` : null,
      phone ? `Téléphone : ${phone}` : null,
    ].filter(Boolean);
    return parts.join(' | ');
  }, [selectedProduct, quantity, fullName, phone]);

  return (
    <div>
      <PageHeader
        kicker="Devis gratuit"
        title="Demander un devis"
        subtitle="Précisez votre besoin d’impression, de signalétique ou de gadgets publicitaires. Présentation visuelle du formulaire (le traitement automatisé sera activé à l’Étape 3)."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-2xl border border-[#0A9FE0]/30 bg-[#F4F8FB] p-4 sm:p-5 text-sm text-[#3E5566]">
            <strong>Aperçu Étape 1 :</strong> Ce formulaire présente la structure complète de
            demande de devis. L’enregistrement en base de données et le téléversement réel des
            fichiers seront déployés à l’Étape 3. En attendant, vous pouvez nous transmettre votre
            demande directement par WhatsApp, téléphone ou e-mail.
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 1. Informations personnelles */}
            <fieldset className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
              <legend className="px-2 font-display font-bold text-lg text-[#3E5566]">
                1. Informations personnelles
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="quote-fullname" className="block text-sm font-medium text-[#3E5566]">
                    Nom complet <span className="text-[#E31E24]">*</span>
                  </label>
                  <input
                    id="quote-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Votre nom et prénom"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-company" className="block text-sm font-medium text-[#3E5566]">
                    Entreprise (facultatif)
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nom de votre organisation"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-phone" className="block text-sm font-medium text-[#3E5566]">
                    Téléphone <span className="text-[#E31E24]">*</span>
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ex. (+226) 70 00 00 00"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-email" className="block text-sm font-medium text-[#3E5566]">
                    E-mail (facultatif)
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemple@entreprise.bf"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2.5 text-sm text-[#3E5566] cursor-pointer">
                <input
                  type="checkbox"
                  checked={whatsappReachable}
                  onChange={(e) => setWhatsappReachable(e.target.checked)}
                  className="w-4 h-4 accent-[#0A9FE0] rounded"
                />
                <span>Joignable sur WhatsApp</span>
              </label>
            </fieldset>

            {/* 2. Informations sur le produit */}
            <fieldset className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
              <legend className="px-2 font-display font-bold text-lg text-[#3E5566]">
                2. Informations sur le produit
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="quote-family" className="block text-sm font-medium text-[#3E5566]">
                    Famille
                  </label>
                  <select
                    id="quote-family"
                    value={selectedFamily}
                    onChange={(e) => {
                      setSelectedFamily(e.target.value);
                      setSelectedProduct('');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0A9FE0]"
                  >
                    <option value="">Sélectionner une famille</option>
                    {PRODUCT_FAMILIES.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-product" className="block text-sm font-medium text-[#3E5566]">
                    Produit
                  </label>
                  <select
                    id="quote-product"
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0A9FE0]"
                  >
                    <option value="">Sélectionner un produit</option>
                    {availableProducts.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                    <option value="Autre produit sur demande">Autre produit sur demande</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-quantity" className="block text-sm font-medium text-[#3E5566]">
                    Quantité
                  </label>
                  <input
                    id="quote-quantity"
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Ex. 100, 500, 1 000..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-dimensions" className="block text-sm font-medium text-[#3E5566]">
                    Format ou dimensions
                  </label>
                  <input
                    id="quote-dimensions"
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="Ex. A4, A3, 85 × 200 cm, standard..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-material" className="block text-sm font-medium text-[#3E5566]">
                    Papier ou matière
                  </label>
                  <input
                    id="quote-material"
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    placeholder="Ex. papier couché, bâche, coton, céramique..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-sm font-medium text-[#3E5566]">
                    Couleur ou noir et blanc
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setColorMode('couleur')}
                      className={`px-3 py-2.5 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
                        colorMode === 'couleur'
                          ? 'border-[#0A9FE0] bg-[#F4F8FB] text-[#0066B3]'
                          : 'border-slate-300 text-slate-600'
                      }`}
                    >
                      Couleur
                    </button>
                    <button
                      type="button"
                      onClick={() => setColorMode('noir-et-blanc')}
                      className={`px-3 py-2.5 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
                        colorMode === 'noir-et-blanc'
                          ? 'border-[#0A9FE0] bg-[#F4F8FB] text-[#0066B3]'
                          : 'border-slate-300 text-slate-600'
                      }`}
                    >
                      Noir et blanc
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="quote-finishes" className="block text-sm font-medium text-[#3E5566]">
                  Finitions
                </label>
                <input
                  id="quote-finishes"
                  type="text"
                  value={finishes}
                  onChange={(e) => setFinishes(e.target.value)}
                  placeholder="Ex. pelliculage, pliage, reliure, œillets, broderie..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                />
              </div>
            </fieldset>

            {/* 3. Informations complémentaires */}
            <fieldset className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
              <legend className="px-2 font-display font-bold text-lg text-[#3E5566]">
                3. Informations complémentaires
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="quote-deadline" className="block text-sm font-medium text-[#3E5566]">
                    Délai souhaité
                  </label>
                  <input
                    id="quote-deadline"
                    type="date"
                    value={desiredDeadline}
                    onChange={(e) => setDesiredDeadline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-sm font-medium text-[#3E5566]">
                    Mode de réception
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMode('retrait')}
                      className={`px-3 py-2.5 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
                        deliveryMode === 'retrait'
                          ? 'border-[#0A9FE0] bg-[#F4F8FB] text-[#0066B3]'
                          : 'border-slate-300 text-slate-600'
                      }`}
                    >
                      Retrait
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMode('livraison')}
                      className={`px-3 py-2.5 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
                        deliveryMode === 'livraison'
                          ? 'border-[#0A9FE0] bg-[#F4F8FB] text-[#0066B3]'
                          : 'border-slate-300 text-slate-600'
                      }`}
                    >
                      Livraison
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="quote-description" className="block text-sm font-medium text-[#3E5566]">
                  Description du besoin
                </label>
                <textarea
                  id="quote-description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Décrivez votre projet, vos contraintes techniques ou vos précisions..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0A9FE0]"
                />
              </div>
            </fieldset>

            {/* 4. Conception graphique & Fichiers */}
            <fieldset className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
              <legend className="px-2 font-display font-bold text-lg text-[#3E5566]">
                4. Conception graphique et fichiers
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                    designOption === 'fichier-pret'
                      ? 'border-[#0A9FE0] bg-[#F4F8FB]'
                      : 'border-slate-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="design-option"
                    checked={designOption === 'fichier-pret'}
                    onChange={() => setDesignOption('fichier-pret')}
                    className="mt-1 accent-[#0A9FE0]"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-[#3E5566]">
                      J’ai déjà mon fichier
                    </span>
                    <span className="block text-xs text-slate-500 mt-0.5">
                      Fichier prêt pour vérification et impression.
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                    designOption === 'creation-maquette'
                      ? 'border-[#0A9FE0] bg-[#F4F8FB]'
                      : 'border-slate-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="design-option"
                    checked={designOption === 'creation-maquette'}
                    onChange={() => setDesignOption('creation-maquette')}
                    className="mt-1 accent-[#0A9FE0]"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-[#3E5566]">
                      J’ai besoin que vous créiez la maquette
                    </span>
                    <span className="block text-xs text-slate-500 mt-0.5">
                      Conception graphique réalisée par EC BURKINA.
                    </span>
                  </div>
                </label>
              </div>

              {/* Zone visuelle de dépôt de fichiers */}
              <div className="space-y-2">
                <span className="block text-sm font-medium text-[#3E5566]">
                  Dépôt de fichiers (maquette, logo, cahier des charges)
                </span>
                <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-[#F4F8FB] hover:border-[#0A9FE0] p-6 sm:p-8 text-center cursor-pointer transition-colors">
                  <Upload className="w-7 h-7 text-[#0A9FE0] mb-2" />
                  <span className="text-sm font-semibold text-[#3E5566]">
                    {selectedFileName
                      ? `Fichier sélectionné : ${selectedFileName}`
                      : 'Sélectionner un fichier à joindre (aperçu visuel)'}
                  </span>
                  <span className="text-xs text-slate-500 mt-1">
                    Formats usuels : PDF, PNG, JPG, AI, EPS — Envoi effectif activé à l’Étape 3
                  </span>
                  <input
                    type="file"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      setSelectedFileName(file ? file.name : '');
                    }}
                  />
                </label>
              </div>
            </fieldset>

            {previewSubmitted && (
              <div
                role="status"
                className="rounded-2xl border border-[#0A9FE0]/40 bg-[#F4F8FB] p-5 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0066B3] shrink-0 mt-0.5" />
                <div className="space-y-2 text-sm text-[#3E5566]">
                  <p className="font-semibold">
                    Prévisualisation validée (Étape 1 — aucun enregistrement serveur actif).
                  </p>
                  <p className="text-slate-600">
                    Le système complet d’enregistrement et de notification des devis sera activé à
                    l’Étape 3. Vous pouvez dès maintenant envoyer votre demande via WhatsApp ou
                    nous appeler au {SITE_CONFIG.contact.phones[0].display}.
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-[#E31E24] hover:bg-[#B8151A] text-white font-semibold text-base transition-colors cursor-pointer"
              >
                Prévisualiser la demande de devis
              </button>

              <a
                href={buildWhatsAppUrl(whatsappSummaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#0A9FE0] text-[#0066B3] hover:bg-[#F4F8FB] font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#0A9FE0]" />
                <span>Envoyer par WhatsApp maintenant</span>
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
