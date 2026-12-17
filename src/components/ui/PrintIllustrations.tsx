import { CatalogProduct, ServiceId } from '../../types';

export function HeroPrintComposition() {
  return (
    <div
      className="relative w-full h-full min-h-[340px] lg:min-h-[440px] rounded-2xl bg-[#F4F8FB] border border-[#0A9FE0]/15 overflow-hidden p-6 sm:p-8 flex items-center justify-center"
      aria-label="Illustration graphique de l’imprimerie et de la communication visuelle EC BURKINA"
    >
      <svg
        viewBox="0 0 560 440"
        className="w-full h-auto max-w-[540px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Composition vectorielle de supports imprimés, kakémono, cartes et nuancier"
      >
        <defs>
          <linearGradient id="ecBlueWave" x1="0" y1="0" x2="560" y2="440" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0A9FE0" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0066B3" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="ecCardShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3E5566" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#3E5566" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Formes courbes inspirées de l'identité graphique EC BURKINA */}
        <path
          d="M-20 350C120 270 280 390 580 230V460H-20V350Z"
          fill="url(#ecBlueWave)"
        />
        <path
          d="M350 20C430 60 510 150 560 260"
          stroke="#E31E24"
          strokeWidth="12"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
        <path
          d="M385 10C465 55 530 135 570 230"
          stroke="#0A9FE0"
          strokeWidth="6"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />

        {/* Repères de coupe et d'impression (traits de coupe techniques discrets) */}
        <g stroke="#3E5566" strokeOpacity="0.25" strokeWidth="1.5">
          <path d="M36 28V44M28 36H44" />
          <path d="M524 28V44M516 36H532" />
          <path d="M36 396V412M28 404H44" />
          <path d="M524 396V412M516 404H532" />
        </g>

        {/* Kakémono / Dérouleur sur pied (gauche) */}
        <g transform="translate(56, 78)">
          <rect x="0" y="0" width="118" height="252" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="10" y="12" width="98" height="72" rx="4" fill="#0A9FE0" />
          <path d="M10 66C38 48 76 80 108 56V84H10V66Z" fill="#0066B3" />
          <rect x="10" y="98" width="66" height="10" rx="3" fill="#3E5566" />
          <rect x="10" y="116" width="92" height="7" rx="3" fill="#94A3B8" />
          <rect x="10" y="130" width="78" height="7" rx="3" fill="#94A3B8" />
          <rect x="10" y="156" width="98" height="44" rx="4" fill="#F4F8FB" stroke="#E2E8F0" />
          <rect x="20" y="170" width="44" height="16" rx="3" fill="#E31E24" />
          {/* Base aluminium du dérouleur */}
          <rect x="-8" y="252" width="134" height="14" rx="7" fill="#3E5566" />
          <rect x="14" y="266" width="16" height="5" rx="2" fill="#64748B" />
          <rect x="88" y="266" width="16" height="5" rx="2" fill="#64748B" />
        </g>

        {/* Plaquette / Dépliant central */}
        <g transform="translate(198, 92)">
          <rect x="8" y="10" width="190" height="236" rx="8" fill="#3E5566" fillOpacity="0.08" />
          <rect x="0" y="0" width="190" height="236" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Pli du dépliant */}
          <line x1="95" y1="0" x2="95" y2="236" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Volet gauche */}
          <rect x="14" y="18" width="66" height="8" rx="3" fill="#E31E24" />
          <rect x="14" y="34" width="54" height="6" rx="2" fill="#3E5566" />
          <rect x="14" y="46" width="66" height="6" rx="2" fill="#94A3B8" />
          <rect x="14" y="58" width="48" height="6" rx="2" fill="#94A3B8" />
          <rect x="14" y="82" width="66" height="68" rx="4" fill="#F4F8FB" stroke="#0A9FE0" strokeOpacity="0.3" />
          <circle cx="47" cy="116" r="18" fill="#0A9FE0" fillOpacity="0.18" />
          <path d="M35 124L45 110L53 119L60 112L69 124H35Z" fill="#0A9FE0" />
          <rect x="14" y="166" width="66" height="6" rx="2" fill="#CBD5E1" />
          <rect x="14" y="178" width="52" height="6" rx="2" fill="#CBD5E1" />
          {/* Volet droit */}
          <path d="M108 18H176V96C150 78 130 108 108 92V18Z" fill="#0A9FE0" />
          <rect x="108" y="114" width="68" height="10" rx="3" fill="#3E5566" />
          <rect x="108" y="132" width="58" height="6" rx="2" fill="#94A3B8" />
          <rect x="108" y="144" width="64" height="6" rx="2" fill="#94A3B8" />
          <rect x="108" y="156" width="44" height="6" rx="2" fill="#94A3B8" />
          <rect x="108" y="182" width="68" height="32" rx="4" fill="#E31E24" />
        </g>

        {/* Cartes de visite empilées (droite haut) */}
        <g transform="translate(362, 184)">
          <rect x="16" y="16" width="140" height="84" rx="8" fill="#0066B3" />
          <rect x="8" y="8" width="140" height="84" rx="8" fill="#0A9FE0" />
          <rect x="0" y="0" width="140" height="84" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="14" y="16" width="32" height="12" rx="3" fill="#E31E24" />
          <rect x="14" y="42" width="76" height="7" rx="2" fill="#3E5566" />
          <rect x="14" y="55" width="96" height="5" rx="2" fill="#94A3B8" />
          <rect x="14" y="65" width="64" height="5" rx="2" fill="#94A3B8" />
          <path d="M116 0H140V84H124C120 56 122 24 116 0Z" fill="#0A9FE0" fillOpacity="0.14" />
        </g>

        {/* Nuancier d'imprimerie (droite bas) */}
        <g transform="translate(382, 294)">
          <rect x="0" y="28" width="110" height="32" rx="6" fill="#3E5566" transform="rotate(-14 0 28)" />
          <rect x="8" y="24" width="110" height="32" rx="6" fill="#0A9FE0" transform="rotate(-6 8 24)" />
          <rect x="14" y="22" width="110" height="32" rx="6" fill="#E31E24" />
          <circle cx="28" cy="38" r="4" fill="#FFFFFF" />
        </g>

        {/* Mug / Gadget publicitaire (bas centre-droit) */}
        <g transform="translate(274, 304)">
          <path d="M58 18H70C77 18 82 23 82 30V42C82 49 77 54 70 54H58" stroke="#3E5566" strokeWidth="5" />
          <rect x="8" y="8" width="52" height="62" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="18" y="26" width="32" height="22" rx="3" fill="#0A9FE0" fillOpacity="0.18" />
          <rect x="23" y="33" width="22" height="8" rx="2" fill="#E31E24" />
        </g>
      </svg>
    </div>
  );
}

export function ServiceIllustration({ serviceId }: { serviceId: ServiceId }) {
  switch (serviceId) {
    case 'imprimerie-numerique':
      return (
        <svg viewBox="0 0 280 180" className="w-full h-40" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="12" fill="#F4F8FB" />
          <rect x="44" y="36" width="84" height="110" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="54" y="48" width="64" height="40" rx="4" fill="#0A9FE0" />
          <rect x="54" y="98" width="44" height="8" rx="2" fill="#3E5566" />
          <rect x="54" y="112" width="58" height="6" rx="2" fill="#94A3B8" />
          <rect x="54" y="124" width="38" height="10" rx="3" fill="#E31E24" />
          <rect x="148" y="44" width="88" height="64" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M158 92L178 66L194 82L208 70L226 92H158Z" fill="#0A9FE0" fillOpacity="0.35" />
          <rect x="148" y="118" width="88" height="24" rx="6" fill="#3E5566" />
        </svg>
      );
    case 'imprimerie-offset':
      return (
        <svg viewBox="0 0 280 180" className="w-full h-40" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="12" fill="#F4F8FB" />
          <rect x="48" y="44" width="110" height="100" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="60" y="56" width="86" height="12" rx="3" fill="#3E5566" />
          <line x1="60" y1="82" x2="146" y2="82" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="60" y1="98" x2="146" y2="98" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="60" y1="114" x2="146" y2="114" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="60" y1="130" x2="118" y2="130" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="174" y="38" width="60" height="108" rx="6" fill="#0066B3" />
          <rect x="184" y="52" width="40" height="28" rx="4" fill="#FFFFFF" />
          <rect x="184" y="92" width="40" height="8" rx="2" fill="#0A9FE0" />
          <rect x="184" y="108" width="28" height="8" rx="2" fill="#E31E24" />
        </svg>
      );
    case 'gadgets-publicitaires':
      return (
        <svg viewBox="0 0 280 180" className="w-full h-40" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="12" fill="#F4F8FB" />
          {/* Polo simplifié */}
          <path d="M58 54L82 42H118L142 54L132 76L122 70V136H78V70L68 76L58 54Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M88 42L100 58L112 42" stroke="#E31E24" strokeWidth="3" strokeLinejoin="round" />
          <rect x="106" y="72" width="12" height="8" rx="2" fill="#0A9FE0" />
          {/* Tasse */}
          <rect x="164" y="68" width="54" height="68" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M218 82H228C234 82 238 86 238 92V104C238 110 234 114 228 114H218" stroke="#3E5566" strokeWidth="4" />
          <rect x="174" y="88" width="34" height="24" rx="4" fill="#0A9FE0" fillOpacity="0.2" />
          <rect x="180" y="96" width="22" height="8" rx="2" fill="#E31E24" />
        </svg>
      );
    case 'fournitures-bureau':
      return (
        <svg viewBox="0 0 280 180" className="w-full h-40" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="12" fill="#F4F8FB" />
          <rect x="64" y="42" width="52" height="98" rx="6" fill="#0066B3" />
          <rect x="74" y="56" width="32" height="16" rx="3" fill="#FFFFFF" />
          <circle cx="90" cy="118" r="6" fill="#FFFFFF" fillOpacity="0.7" />
          <rect x="124" y="48" width="52" height="92" rx="6" fill="#3E5566" />
          <rect x="134" y="62" width="32" height="14" rx="3" fill="#FFFFFF" />
          <rect x="184" y="56" width="38" height="84" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="192" y="68" width="22" height="6" rx="2" fill="#E31E24" />
          <rect x="192" y="82" width="22" height="6" rx="2" fill="#0A9FE0" />
        </svg>
      );
  }
}

export function ProductIllustration({ type }: { type: CatalogProduct['illustrationType'] }) {
  return (
    <div className="w-full h-44 bg-[#F4F8FB] rounded-xl flex items-center justify-center p-4 overflow-hidden border border-slate-200/70">
      <svg viewBox="0 0 220 140" className="w-full h-full max-w-[200px]" fill="none" aria-hidden="true">
        {type === 'cartes-visite' && (
          <g>
            <rect x="34" y="34" width="132" height="78" rx="8" fill="#0066B3" />
            <rect x="46" y="24" width="132" height="78" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="60" y="40" width="30" height="10" rx="2" fill="#E31E24" />
            <rect x="60" y="60" width="70" height="7" rx="2" fill="#3E5566" />
            <rect x="60" y="73" width="90" height="5" rx="2" fill="#94A3B8" />
            <rect x="60" y="83" width="56" height="5" rx="2" fill="#94A3B8" />
          </g>
        )}
        {type === 'carnets' && (
          <g>
            <rect x="52" y="18" width="116" height="104" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="52" y="18" width="116" height="18" rx="4" fill="#E31E24" />
            <line x1="66" y1="52" x2="154" y2="52" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="66" y1="68" x2="154" y2="68" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="66" y1="84" x2="154" y2="84" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="66" y1="100" x2="124" y2="100" stroke="#0A9FE0" strokeWidth="2" />
          </g>
        )}
        {type === 'imprimes-admin' && (
          <g>
            <rect x="48" y="16" width="108" height="108" rx="6" fill="#E2E8F0" />
            <rect x="58" y="22" width="108" height="104" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="72" y="34" width="44" height="8" rx="2" fill="#3E5566" />
            <rect x="128" y="34" width="24" height="14" rx="2" fill="#0A9FE0" />
            <rect x="72" y="54" width="80" height="20" rx="3" fill="#F4F8FB" stroke="#CBD5E1" />
            <rect x="72" y="82" width="80" height="28" rx="3" fill="#F4F8FB" stroke="#CBD5E1" />
          </g>
        )}
        {type === 'flyers' && (
          <g>
            <rect x="44" y="22" width="76" height="98" rx="5" fill="#0A9FE0" transform="rotate(-6 44 22)" />
            <rect x="78" y="18" width="84" height="104" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="88" y="28" width="64" height="36" rx="4" fill="#E31E24" />
            <rect x="88" y="72" width="52" height="7" rx="2" fill="#3E5566" />
            <rect x="88" y="85" width="64" height="5" rx="2" fill="#94A3B8" />
            <rect x="88" y="95" width="48" height="5" rx="2" fill="#94A3B8" />
          </g>
        )}
        {type === 'depliants' && (
          <g>
            <rect x="30" y="24" width="160" height="94" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="83" y1="24" x2="83" y2="118" stroke="#CBD5E1" strokeDasharray="3 3" />
            <line x1="137" y1="24" x2="137" y2="118" stroke="#CBD5E1" strokeDasharray="3 3" />
            <rect x="40" y="34" width="33" height="24" rx="3" fill="#0A9FE0" />
            <rect x="93" y="34" width="34" height="8" rx="2" fill="#E31E24" />
            <rect x="93" y="48" width="34" height="44" rx="3" fill="#F4F8FB" />
            <rect x="147" y="34" width="33" height="36" rx="3" fill="#3E5566" />
            <rect x="147" y="78" width="33" height="6" rx="2" fill="#94A3B8" />
          </g>
        )}
        {type === 'plaquettes' && (
          <g>
            <rect x="44" y="20" width="132" height="98" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="110" y1="20" x2="110" y2="118" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="54" y="32" width="46" height="44" rx="4" fill="#0066B3" />
            <rect x="54" y="84" width="36" height="7" rx="2" fill="#3E5566" />
            <rect x="120" y="32" width="44" height="8" rx="2" fill="#E31E24" />
            <rect x="120" y="48" width="44" height="6" rx="2" fill="#94A3B8" />
            <rect x="120" y="60" width="38" height="6" rx="2" fill="#94A3B8" />
            <rect x="120" y="76" width="44" height="28" rx="4" fill="#0A9FE0" fillOpacity="0.2" />
          </g>
        )}
        {type === 'affiches' && (
          <g>
            <rect x="64" y="14" width="92" height="114" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M64 14H156V66C130 52 94 82 64 62V14Z" fill="#0A9FE0" />
            <rect x="76" y="78" width="68" height="10" rx="2" fill="#3E5566" />
            <rect x="76" y="96" width="54" height="6" rx="2" fill="#94A3B8" />
            <rect x="76" y="108" width="42" height="10" rx="3" fill="#E31E24" />
          </g>
        )}
        {type === 'kakemono' && (
          <g>
            <rect x="80" y="12" width="60" height="106" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="86" y="18" width="48" height="36" rx="3" fill="#0A9FE0" />
            <rect x="86" y="62" width="34" height="7" rx="2" fill="#3E5566" />
            <rect x="86" y="74" width="44" height="5" rx="2" fill="#94A3B8" />
            <rect x="86" y="92" width="48" height="16" rx="3" fill="#E31E24" />
            <rect x="70" y="118" width="80" height="8" rx="4" fill="#3E5566" />
          </g>
        )}
        {type === 'banderole' && (
          <g>
            <rect x="24" y="34" width="172" height="72" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M24 34H196V64C152 50 76 80 24 62V34Z" fill="#E31E24" />
            <rect x="42" y="74" width="110" height="10" rx="3" fill="#3E5566" />
            <rect x="42" y="90" width="76" height="6" rx="2" fill="#0A9FE0" />
            <circle cx="34" cy="44" r="3" fill="#FFFFFF" />
            <circle cx="186" cy="44" r="3" fill="#FFFFFF" />
            <circle cx="34" cy="96" r="3" fill="#CBD5E1" />
            <circle cx="186" cy="96" r="3" fill="#CBD5E1" />
          </g>
        )}
        {type === 'polos' && (
          <g>
            <path d="M62 38L90 24H130L158 38L146 64L134 58V120H86V58L74 64L62 38Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M96 24L110 42L124 24" stroke="#E31E24" strokeWidth="3.5" strokeLinejoin="round" />
            <rect x="114" y="56" width="14" height="9" rx="2" fill="#0A9FE0" />
          </g>
        )}
        {type === 'tasses' && (
          <g>
            <rect x="74" y="28" width="66" height="84" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M140 46H152C160 46 166 52 166 60V76C166 84 160 90 152 90H140" stroke="#3E5566" strokeWidth="5" />
            <rect x="86" y="52" width="42" height="34" rx="4" fill="#0A9FE0" fillOpacity="0.18" />
            <rect x="94" y="64" width="26" height="10" rx="2" fill="#E31E24" />
          </g>
        )}
        {type === 'identite-visuelle' && (
          <g>
            <rect x="36" y="24" width="94" height="92" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="83" cy="64" r="24" fill="#0A9FE0" fillOpacity="0.18" />
            <path d="M68 70L83 48L98 70H68Z" fill="#E31E24" />
            <rect x="64" y="96" width="38" height="7" rx="2" fill="#3E5566" />
            <rect x="142" y="30" width="42" height="24" rx="4" fill="#E31E24" />
            <rect x="142" y="60" width="42" height="24" rx="4" fill="#0A9FE0" />
            <rect x="142" y="90" width="42" height="24" rx="4" fill="#3E5566" />
          </g>
        )}
      </svg>
    </div>
  );
}
