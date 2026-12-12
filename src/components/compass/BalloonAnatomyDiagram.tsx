'use client';

// Ilustração ORIGINAL do Hangar 101 — REDESENHO COMPLETO (Brief V10-A,
// revisao-B §10.4). Correção CRÍTICA: válvula paraquedas (parachute top) e
// painel de rasgo (rip panel) são projetos ALTERNATIVOS de deflação —
// NUNCA coexistem no mesmo envelope. A figura principal traz UM painel de
// deflação vedando a abertura da coroa (parachute top); os dois projetos
// aparecem como detalhes variantes (insets) embaixo. Caminho de carga
// legível num olhar: cesto → cabos → fitas (horizontais E verticais) →
// anel de carga da coroa. Saia (skirt/scoop) = painel resistente ao fogo
// na base do envelope, distinto da boca/garganta; mangueira de propano de
// UM cilindro ATÉ o queimador (nunca entre cilindros); queimador montado
// na sua armação. Validado contra FAA-H-8083-11B Cap. 2 + Glossário e
// Cameron MM §2.6.5.2. Rótulos trilíngues via useLang.
import { useLang, type Lang } from '@/lib/i18n';

type L3 = Record<Lang, string>;

const LB = {
  envelope: { en: 'ENVELOPE (GORES)', pt: 'ENVELOPE (GORES)', es: 'ENVOLVENTE (GORES)', fr: 'ENVELOPPE (FUSEAUX)' },
  loadTapes: {
    en: 'LOAD TAPES',
    pt: 'FITAS DE CARGA',
    es: 'CINTAS DE CARGA',
    fr: 'SANGLES DE CHARGE',
  },
  loadTapesSub: {
    en: '— HORIZONTAL & VERTICAL',
    pt: '— HORIZONTAIS E VERTICAIS',
    es: '— HORIZONTALES Y VERTICALES',
    fr: '— HORIZONTALES ET VERTICALES',
  },
  loadRing: { en: 'LOAD RING', pt: 'ANEL DE CARGA', es: 'ANILLO DE CARGA', fr: 'ANNEAU DE CHARGE' },
  deflation: {
    en: 'DEFLATION PORT',
    pt: 'ABERTURA DE DEFLAÇÃO',
    es: 'PUERTO DE DESINFLADO',
    fr: 'OUVERTURE DE DÉGONFLAGE',
  },
  deflationSub: {
    en: '+ PARACHUTE TOP',
    pt: '+ PARACHUTE TOP',
    es: '+ PARACHUTE TOP',
    fr: '+ PARACHUTE TOP',
  },
  crownLine: { en: 'CROWN LINE', pt: 'CABO DA COROA', es: 'CUERDA DE CORONA', fr: 'CORDE DE COURONNE' },
  crownLineSub: { en: '', pt: '(CROWN LINE)', es: '(CROWN LINE)', fr: '(CROWN LINE)' },
  turningVent: { en: 'TURNING VENT', pt: 'VENTILAÇÃO DE ROTAÇÃO', es: 'VENTILA DE GIRO', fr: 'ÉVENT DE ROTATION' },
  mouth: { en: 'MOUTH – THROAT', pt: 'BOCA – GARGANTA', es: 'BOCA – GARGANTA', fr: 'BOUCHE – GORGE' },
  skirt: {
    en: 'SKIRT (SCOOP)',
    pt: 'SAIA (SKIRT/SCOOP)',
    es: 'FALDÓN (SKIRT/SCOOP)',
    fr: 'JUPE (SKIRT/SCOOP)',
  },
  skirtSub: {
    en: '— FIRE-RESISTANT PANEL',
    pt: '— PAINEL RESISTENTE AO FOGO',
    es: '— PANEL RESISTENTE AL FUEGO',
    fr: '— PANNEAU RÉSISTANT AU FEU',
  },
  none: { en: '', pt: '', es: '', fr: '' },
  cables: { en: 'SUSPENSION CABLES', pt: 'CABOS DE SUSPENSÃO', es: 'CABLES DE SUSPENSIÓN', fr: 'CÂBLES DE SUSPENSION' },
  burner: { en: 'BURNER (ON FRAME)', pt: 'QUEIMADOR (NA ARMAÇÃO)', es: 'QUEMADOR (EN EL BASTIDOR)', fr: 'BRÛLEUR (SUR LE CADRE)' },
  hose: { en: 'PROPANE HOSE', pt: 'MANGUEIRA DE PROPANO', es: 'MANGUERA DE PROPANO', fr: 'TUYAU DE PROPANE' },
  cylinders: { en: 'PROPANE CYLINDERS', pt: 'CILINDROS DE PROPANO', es: 'CILINDROS DE PROPANO', fr: 'BOUTEILLES DE PROPANE' },
  basket: { en: 'WICKER BASKET', pt: 'CESTO DE VIME', es: 'CESTA DE MIMBRE', fr: 'NACELLE EN OSIER' },
  insetParaTitle: { en: 'PARACHUTE TOP', pt: 'PARACHUTE TOP', es: 'PARACHUTE TOP', fr: 'PARACHUTE TOP' },
  insetParaSub: {
    en: 'MOST MODERN BALLOONS',
    pt: 'A MAIORIA DOS BALÕES MODERNOS',
    es: 'LA MAYORÍA DE LOS GLOBOS MODERNOS',
    fr: 'LA PLUPART DES BALLONS MODERNES',
  },
  insetParaFn1: {
    en: 'VENT TO COOL',
    pt: 'ABRE POUCO PARA ESFRIAR',
    es: 'ABRE POCO PARA ENFRIAR',
    fr: 'S’ENTROUVRE POUR REFROIDIR',
  },
  insetParaFn2: {
    en: 'OPEN FULLY TO DEFLATE',
    pt: 'ABRE TOTAL PARA ESVAZIAR',
    es: 'ABRE TOTAL PARA DESINFLAR',
    fr: 'S’OUVRE ENTIÈREMENT POUR DÉGONFLER',
  },
  insetRipTitle: { en: 'RIP PANEL', pt: 'RIP PANEL', es: 'RIP PANEL', fr: 'RIP PANEL' },
  insetRipSub: {
    en: 'OTHER DESIGNS',
    pt: 'OUTROS PROJETOS',
    es: 'OTROS DISEÑOS',
    fr: 'AUTRES MODÈLES',
  },
  insetRipFn: {
    en: 'ALTERNATIVE DEFLATION PANEL',
    pt: 'PAINEL DE DEFLAÇÃO ALTERNATIVO',
    es: 'PANEL DE DESINFLADO ALTERNATIVO',
    fr: 'PANNEAU DE DÉGONFLAGE ALTERNATIF',
  },
  variantsCaption: {
    en: "SOME ENVELOPES COMBINE THE TWO — SEE THE BALLOON'S MANUAL",
    pt: 'ALGUNS ENVELOPES COMBINAM OS DOIS — CONSULTE O MANUAL DO BALÃO',
    es: 'ALGUNAS ENVOLVENTES COMBINAN LOS DOS — CONSULTE EL MANUAL DEL GLOBO',
    fr: 'CERTAINES ENVELOPPES COMBINENT LES DEUX — VOIR LE MANUEL DU BALLON',
  },
  caption: {
    en: 'One envelope, one deflation panel: the two deflation designs are alternatives by manufacturer — never two fittings on one balloon.',
    pt: 'Um envelope, um painel de deflação: os dois projetos de deflação são alternativas por fabricante — nunca duas peças no mesmo balão.',
    es: 'Una envolvente, un panel de desinflado: los dos diseños de desinflado son alternativas por fabricante — nunca dos piezas en un mismo globo.',
    fr: 'Une enveloppe, un seul panneau de dégonflage : les deux modèles de dégonflage sont des alternatives selon le fabricant — jamais deux dispositifs sur un même ballon.',
  },
  aria: {
    en: 'Diagram: anatomy of a hot air balloon — envelope of gores with horizontal and vertical load tapes converging at the crown load ring, one deflation port sealed by a parachute top, crown line, turning vent, mouth and throat with a separate fire-resistant skirt, suspension cables to the wicker basket, burner on its frame with a propane hose rising from one cylinder; two variant insets show the parachute top and the alternative rip panel deflation designs',
    pt: 'Diagrama: anatomia de um balão de ar quente — envelope de gores com fitas de carga horizontais e verticais convergindo no anel de carga da coroa, uma abertura de deflação vedada por um parachute top, cabo da coroa, ventilação de rotação, boca e garganta com uma saia resistente ao fogo separada, cabos de suspensão até o cesto de vime, queimador na armação com mangueira de propano subindo de um cilindro; dois detalhes variantes mostram o parachute top e o rip panel alternativo',
    es: 'Diagrama: anatomía de un globo de aire caliente — envolvente de gores con cintas de carga horizontales y verticales que convergen en el anillo de carga de la corona, un puerto de desinflado sellado por un parachute top, cuerda de corona, ventila de giro, boca y garganta con un faldón resistente al fuego separado, cables de suspensión hasta la cesta de mimbre, quemador en el bastidor con manguera de propano que sube de un cilindro; dos detalles variantes muestran el parachute top y el rip panel alternativo',
    fr: 'Diagramme : anatomie d’un ballon à air chaud — enveloppe de fuseaux avec sangles de charge horizontales et verticales convergeant vers l’anneau de charge de la couronne, une ouverture de dégonflage scellée par un parachute top, corde de couronne, évent de rotation, bouche et gorge avec une jupe séparée résistante au feu, câbles de suspension jusqu’à la nacelle en osier, brûleur sur son cadre avec un tuyau de propane montant d’une bouteille ; deux encarts de variantes montrent le parachute top et le rip panel, l’autre modèle de dégonflage',
  },
} satisfies Record<string, L3>;

export default function BalloonAnatomyDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = (r: L3) => r[lang];
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';
  const leader = '#94a3b8';

  const labels: { rec: L3; sub: L3; tx: number; ty: number; y: number }[] = [
    { rec: LB.deflation, sub: LB.deflationSub, tx: 262, ty: 58, y: 46 },
    { rec: LB.loadRing, sub: LB.none, tx: 226, ty: 50, y: 78 },
    { rec: LB.crownLine, sub: LB.crownLineSub, tx: 120, ty: 34, y: 100 },
    { rec: LB.envelope, sub: LB.none, tx: 168, ty: 120, y: 132 },
    { rec: LB.loadTapes, sub: LB.loadTapesSub, tx: 330, ty: 168, y: 154 },
    { rec: LB.turningVent, sub: LB.none, tx: 356, ty: 148, y: 186 },
    { rec: LB.skirt, sub: LB.skirtSub, tx: 300, ty: 252, y: 208 },
    { rec: LB.mouth, sub: LB.none, tx: 282, ty: 274, y: 240 },
    { rec: LB.cables, sub: LB.none, tx: 214, ty: 306, y: 264 },
    { rec: LB.burner, sub: LB.none, tx: 258, ty: 298, y: 288 },
    { rec: LB.hose, sub: LB.none, tx: 288, ty: 322, y: 312 },
    { rec: LB.cylinders, sub: LB.none, tx: 240, ty: 348, y: 336 },
    { rec: LB.basket, sub: LB.none, tx: 292, ty: 356, y: 360 },
  ];

  return (
    <svg viewBox="0 0 640 540" className={className} role="img" aria-label={t(LB.aria)}>
      <rect x="8" y="8" width="624" height="524" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* CABO DA COROA — sai da coroa pro lado */}
      <path d="M 240 48 C 190 30, 140 28, 96 34" fill="none" stroke={navy} strokeWidth="2" />

      {/* ENVELOPE */}
      <path
        d="M255,52 C330,52 382,100 380,158 C378,208 322,238 294,262 L216,262 C188,238 132,208 130,158 C128,100 180,52 255,52 Z"
        fill="#ffffff"
        stroke={navy}
        strokeWidth="2.5"
      />
      {/* costuras dos gores (faint) */}
      <path d="M214,60 C182,116 180,196 206,256" fill="none" stroke={navy} strokeWidth="1.2" opacity="0.25" />
      <path d="M296,60 C328,116 330,196 304,256" fill="none" stroke={navy} strokeWidth="1.2" opacity="0.25" />

      {/* FITAS DE CARGA horizontais — contínuas sobre o envelope */}
      <path d="M146,116 C200,100 310,100 364,116" fill="none" stroke={navy} strokeWidth="2" opacity="0.55" />
      <path d="M132,164 C195,148 315,148 378,164" fill="none" stroke={navy} strokeWidth="2" opacity="0.55" />
      <path d="M152,214 C205,200 305,200 358,214" fill="none" stroke={navy} strokeWidth="2" opacity="0.55" />
      {/* FITAS verticais — convergem pro anel da coroa, SEM atravessar o painel */}
      <path d="M222,64 C176,120 172,196 198,258" fill="none" stroke={navy} strokeWidth="2.4" opacity="0.7" />
      <path d="M288,64 C334,120 338,196 312,258" fill="none" stroke={navy} strokeWidth="2.4" opacity="0.7" />

      {/* ABERTURA DE DEFLAÇÃO vedada por UM painel (parachute top):
          disco DENTRO da abertura da coroa */}
      <ellipse cx="255" cy="60" rx="37" ry="12" fill={steel} stroke={amber} strokeWidth="3" />
      {/* ANEL DE CARGA da coroa — as fitas convergem nele */}
      <circle cx="255" cy="48" r="7" fill="#ffffff" stroke={navy} strokeWidth="2.5" />

      {/* VENTILAÇÃO DE ROTAÇÃO na lateral do envelope */}
      <rect x="346" y="138" width="20" height="14" rx="3" fill={steel} stroke={amber} strokeWidth="2.5" transform="rotate(24 356 145)" />

      {/* SAIA (SKIRT/SCOOP) — faixa distinta de painel resistente ao fogo
          na base do envelope, separada da boca */}
      <path d="M206,240 L304,240 L294,262 L216,262 Z" fill="#fde68a" stroke={amber} strokeWidth="2.5" opacity="0.85" />
      {/* BOCA – GARGANTA — a abertura embaixo da saia */}
      <path d="M216,262 L294,262 L288,284 L222,284 Z" fill="#ffffff" stroke={navy} strokeWidth="2.5" />

      {/* CHAMA do queimador — dentro da garganta, NUNCA dentro da saia */}
      <path d="M255,268 C262,276 262,284 255,288 C248,284 248,276 255,268 Z" fill={amber} />

      {/* CABOS DE SUSPENSÃO — da base do envelope aos cantos do cesto */}
      <line x1="222" y1="284" x2="218" y2="330" stroke={navy} strokeWidth="2.2" />
      <line x1="288" y1="284" x2="292" y2="330" stroke={navy} strokeWidth="2.2" />

      {/* QUEIMADOR montado na armação (postes de suporte) */}
      <line x1="228" y1="330" x2="242" y2="302" stroke={navy} strokeWidth="2.5" />
      <line x1="282" y1="330" x2="268" y2="302" stroke={navy} strokeWidth="2.5" />
      <rect x="238" y="290" width="34" height="13" rx="3" fill={navy} />

      {/* MANGUEIRA DE PROPANO — de UM cilindro, subindo até o queimador */}
      <path d="M 236 336 C 292 330, 292 312, 274 300" fill="none" stroke={navy} strokeWidth="2.4" />

      {/* CESTO DE VIME com trama */}
      <rect x="212" y="330" width="86" height="42" rx="5" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <line x1="212" y1="344" x2="298" y2="344" stroke="#d7dee8" strokeWidth="2" />
      <line x1="212" y1="358" x2="298" y2="358" stroke="#d7dee8" strokeWidth="2" />
      <line x1="240" y1="330" x2="240" y2="372" stroke="#d7dee8" strokeWidth="2" />
      <line x1="270" y1="330" x2="270" y2="372" stroke="#d7dee8" strokeWidth="2" />
      {/* CILINDROS DE PROPANO dentro do cesto */}
      <rect x="222" y="336" width="15" height="30" rx="6" fill={steel} stroke={navy} strokeWidth="2" />
      <rect x="258" y="336" width="15" height="30" rx="6" fill={steel} stroke={navy} strokeWidth="2" />

      {/* RÓTULOS com linhas-guia */}
      {labels.map((l) => (
        <g key={l.rec.en}>
          <line x1={l.tx} y1={l.ty} x2="404" y2={l.y} stroke={leader} strokeWidth="1.5" />
          <circle cx={l.tx} cy={l.ty} r="3" fill={amber} />
          <text x="412" y={l.y + 4} fontSize="10.5" fontWeight="700" fill={navy}>
            {t(l.rec)}
          </text>
          {t(l.sub) ? (
            <text x="412" y={l.y + 16} fontSize="8.5" fill="#64748b">
              {t(l.sub)}
            </text>
          ) : null}
        </g>
      ))}

      {/* ===== INSETS VARIANTES — projetos ALTERNATIVOS de deflação ===== */}
      <rect x="24" y="404" width="288" height="76" rx="10" fill="#ffffff" stroke="#d7dee8" strokeWidth="1.5" />
      <path d="M 52 448 C 66 424, 102 424, 116 448" fill="none" stroke={navy} strokeWidth="2.5" />
      <ellipse cx="84" cy="446" rx="26" ry="8" fill={steel} stroke={amber} strokeWidth="2.5" />
      <text x="128" y="430" fontSize="9.5" fontWeight="700" fill={navy}>
        {t(LB.insetParaTitle)}
      </text>
      <text x="128" y="444" fontSize="8.5" fill="#64748b">
        {t(LB.insetParaSub)}
      </text>
      <text x="128" y="457" fontSize="8.5" fill="#64748b">
        {t(LB.insetParaFn1)}
      </text>
      <text x="128" y="470" fontSize="8.5" fill="#64748b">
        {t(LB.insetParaFn2)}
      </text>

      <rect x="328" y="404" width="288" height="76" rx="10" fill="#ffffff" stroke="#d7dee8" strokeWidth="1.5" />
      <path d="M 356 448 C 370 424, 406 424, 420 448" fill="none" stroke={navy} strokeWidth="2.5" />
      <path d="M 366 442 L 402 442 L 396 430 L 372 430 Z" fill={steel} stroke={amber} strokeWidth="2.5" />
      <text x="432" y="430" fontSize="9.5" fontWeight="700" fill={navy}>
        {t(LB.insetRipTitle)}
      </text>
      <text x="432" y="444" fontSize="8.5" fill="#64748b">
        {t(LB.insetRipSub)}
      </text>
      <text x="432" y="457" fontSize="8.5" fill="#64748b">
        {t(LB.insetRipFn)}
      </text>

      <text x="320" y="500" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.variantsCaption)}
      </text>
      <text x="320" y="522" textAnchor="middle" fontSize="11.5" fill="#64748b">
        {t(LB.caption)}
      </text>
    </svg>
  );
}
