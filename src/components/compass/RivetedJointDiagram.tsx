'use client';

// Ilustração ORIGINAL do Hangar 101 — REDESENHO (Briefs V7-A + V7-B,
// revisao-B §7.4 + correção pós-revisão C7-a): UMA emenda só — fileira
// ÚNICA de 3 rebites nas duas vistas. Vista lateral (V7-A): a carga sai da
// chapa 1 progressivamente, rebite a rebite (segmentos tracejados que
// afinam), enquanto cresce na chapa 2; cada rebite com cabeça fabricada e
// contra-cabeça (bucktail). Vista de planta + painel de modos de falha
// (V7-B): passo (pitch), distância de borda (edge distance), fileira (row)
// e os três ícones — cisalhamento do rebite, esmagamento (bearing) e
// rasgamento pela margem (tear-out). Sem valores: o projeto da emenda vem
// do SRM. Rótulos trilíngues via useLang.
import { useLang, type Lang } from '@/lib/i18n';

type L3 = Record<Lang, string>;

const LB = {
  manufacturedHead: { en: 'MANUFACTURED HEAD', pt: 'CABEÇA FABRICADA', es: 'CABEZA FABRICADA', fr: 'TÊTE FABRIQUÉE' },
  bucktail: { en: 'BUCKTAIL', pt: 'CONTRA-CABEÇA (BUCKTAIL)', es: 'COLA REMACHADA (BUCKTAIL)', fr: 'TÊTE FORMÉE (BUCKTAIL)' },
  sheet1: { en: 'SHEET 1 — TENSION', pt: 'CHAPA 1 — TRAÇÃO', es: 'CHAPA 1 — TRACCIÓN', fr: 'TÔLE 1 — TRACTION' },
  sheet2: { en: 'TENSION — SHEET 2', pt: 'TRAÇÃO — CHAPA 2', es: 'TRACCIÓN — CHAPA 2', fr: 'TRACTION — TÔLE 2' },
  transferred: {
    en: 'LOAD TRANSFERRED AT EACH RIVET',
    pt: 'CARGA TRANSFERIDA EM CADA REBITE',
    es: 'CARGA TRANSFERIDA EN CADA REMACHE',
    fr: 'CHARGE TRANSFÉRÉE À CHAQUE RIVET',
  },
  schematic: {
    en: 'SCHEMATIC ONLY — SPLICE DESIGN COMES FROM THE SRM',
    pt: 'SOMENTE ESQUEMÁTICO — O PROJETO DA EMENDA VEM DO SRM',
    es: 'SOLO ESQUEMÁTICO — EL DISEÑO DEL EMPALME VIENE DEL SRM',
    fr: 'SCHÉMATIQUE SEULEMENT — LA CONCEPTION DU JOINT VIENT DU SRM',
  },
  sideView: { en: 'SIDE VIEW', pt: 'VISTA LATERAL', es: 'VISTA LATERAL', fr: 'VUE DE CÔTÉ' },
  planView: { en: 'PLAN VIEW — SAME JOINT', pt: 'VISTA DE PLANTA — A MESMA EMENDA', es: 'VISTA EN PLANTA — EL MISMO EMPALME', fr: 'VUE DE DESSUS — LE MÊME JOINT' },
  pitch: { en: 'PITCH', pt: 'PASSO (PITCH)', es: 'PASO (PITCH)', fr: 'PAS (PITCH)' },
  edgeDistance: { en: 'EDGE DISTANCE', pt: 'DISTÂNCIA DE BORDA', es: 'DISTANCIA AL BORDE', fr: 'DISTANCE AU BORD' },
  row: { en: 'ROW', pt: 'FILEIRA (ROW)', es: 'FILA (ROW)', fr: 'RANGÉE (ROW)' },
  failures: { en: 'HOW IT CAN FAIL', pt: 'COMO PODE FALHAR', es: 'CÓMO PUEDE FALLAR', fr: 'COMMENT IL PEUT CÉDER' },
  rivetShear: { en: 'RIVET SHEAR', pt: 'CISALHAMENTO DO REBITE', es: 'CORTADURA DEL REMACHE', fr: 'CISAILLEMENT DU RIVET' },
  bearingCrush: { en: 'BEARING CRUSH', pt: 'ESMAGAMENTO (BEARING)', es: 'APLASTAMIENTO (BEARING)', fr: 'MATAGE (BEARING)' },
  tearOut: { en: 'TEAR-OUT', pt: 'RASGAMENTO (TEAR-OUT)', es: 'DESGARRO (TEAR-OUT)', fr: 'DÉCHIREMENT (TEAR-OUT)' },
  caption: {
    en: 'One splice, two views: the load leaves sheet 1 rivet by rivet — pitch, edge distance and rows are the SRM answers to the three failure modes.',
    pt: 'Uma emenda, duas vistas: a carga sai da chapa 1 rebite a rebite — passo, distância de borda e fileiras são as respostas do SRM aos três modos de falha.',
    es: 'Un empalme, dos vistas: la carga sale de la chapa 1 remache a remache — paso, distancia al borde y filas son las respuestas del SRM a los tres modos de falla.',
    fr: 'Un joint, deux vues : la charge quitte la tôle 1 rivet par rivet — le pas, la distance au bord et les rangées sont les réponses du SRM aux trois modes de rupture.',
  },
  aria: {
    en: 'Diagram: a riveted lap splice in two views of the same single-row, three-rivet joint — side view showing load transferring progressively at each rivet from sheet 1 to sheet 2, plan view marking pitch, edge distance and the row, plus three failure icons: rivet shear, bearing crush and tear-out',
    pt: 'Diagrama: uma emenda rebitada sobreposta em duas vistas da mesma junta de fileira única com três rebites — vista lateral mostrando a carga transferida progressivamente em cada rebite da chapa 1 para a chapa 2, vista de planta marcando passo, distância de borda e a fileira, e três ícones de falha: cisalhamento do rebite, esmagamento e rasgamento',
    es: 'Diagrama: un empalme remachado solapado en dos vistas de la misma unión de fila única con tres remaches — vista lateral con la carga transferida progresivamente en cada remache de la chapa 1 a la chapa 2, vista en planta marcando paso, distancia al borde y la fila, y tres iconos de falla: cortadura del remache, aplastamiento y desgarro',
    fr: 'Diagramme : un joint riveté à recouvrement en deux vues du même assemblage à rangée unique de trois rivets — vue de côté montrant la charge transférée progressivement à chaque rivet de la tôle 1 à la tôle 2, vue de dessus indiquant le pas, la distance au bord et la rangée, et trois icônes de rupture : cisaillement du rivet, matage et déchirement',
  },
} satisfies Record<string, L3>;

export default function RivetedJointDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = (r: L3) => r[lang];
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';
  const leader = '#94a3b8';

  const rivets = [262, 320, 378];

  return (
    <svg viewBox="0 0 640 560" className={className} role="img" aria-label={t(LB.aria)}>
      <defs>
        <marker id="rjArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
        <marker id="rjDim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={navy} />
        </marker>
      </defs>

      <rect x="8" y="8" width="624" height="544" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* ============ VISTA LATERAL (V7-A) ============ */}
      <text x="40" y="42" fontSize="11" fontWeight="700" fill="#64748b">
        {t(LB.sideView)}
      </text>

      {/* Chapa 1 (embaixo, vem da esquerda) e Chapa 2 (em cima, sai pra direita) */}
      <rect x="90" y="176" width="340" height="20" fill={steel} stroke={navy} strokeWidth="2.5" />
      <rect x="210" y="148" width="340" height="20" fill="#ffffff" stroke={navy} strokeWidth="2.5" />

      {/* Caminho de carga progressivo: na chapa 1 os segmentos AFINAM a cada
          rebite; na chapa 2 eles ENGROSSAM — nunca um salto único. */}
      <line x1="98" y1="186" x2="256" y2="186" stroke={amber} strokeWidth="5.5" strokeDasharray="8 5" />
      <line x1="268" y1="186" x2="314" y2="186" stroke={amber} strokeWidth="3.8" strokeDasharray="8 5" />
      <line x1="326" y1="186" x2="372" y2="186" stroke={amber} strokeWidth="2.2" strokeDasharray="8 5" />
      <line x1="268" y1="158" x2="314" y2="158" stroke={amber} strokeWidth="2.2" strokeDasharray="8 5" />
      <line x1="326" y1="158" x2="372" y2="158" stroke={amber} strokeWidth="3.8" strokeDasharray="8 5" />
      <line x1="384" y1="158" x2="540" y2="158" stroke={amber} strokeWidth="5.5" strokeDasharray="8 5" />
      {rivets.map((cx) => (
        <line key={cx} x1={cx} y1="186" x2={cx} y2="158" stroke={amber} strokeWidth="2.4" strokeDasharray="4 3" />
      ))}

      {/* Setas de tração terminando nas pontas das chapas */}
      <line x1="52" y1="186" x2="88" y2="186" stroke={amber} strokeWidth="3.5" markerEnd="url(#rjArrow)" />
      <line x1="552" y1="158" x2="588" y2="158" stroke={amber} strokeWidth="3.5" markerEnd="url(#rjArrow)" />
      <text x="52" y="216" fontSize="11.5" fontWeight="700" fill={navy}>
        {t(LB.sheet1)} →
      </text>
      <text x="588" y="140" textAnchor="end" fontSize="11.5" fontWeight="700" fill={navy}>
        ← {t(LB.sheet2)}
      </text>

      {/* Rebites: cabeça fabricada (cima) + fuste + contra-cabeça (baixo) */}
      {rivets.map((cx) => (
        <g key={cx}>
          <rect x={cx - 11} y="137" width="22" height="11" rx="5" fill="#cbd5e1" stroke={navy} strokeWidth="2" />
          <rect x={cx - 5} y="148" width="10" height="48" fill="#e2e8f0" stroke={navy} strokeWidth="2" />
          <rect x={cx - 10} y="196" width="20" height="9" rx="3" fill="#cbd5e1" stroke={navy} strokeWidth="2" />
        </g>
      ))}
      <line x1="262" y1="132" x2="200" y2="86" stroke={leader} strokeWidth="1.5" />
      <circle cx="262" cy="140" r="3" fill={amber} />
      <text x="196" y="80" textAnchor="end" fontSize="11" fontWeight="700" fill={navy}>
        {t(LB.manufacturedHead)}
      </text>
      <line x1="378" y1="208" x2="440" y2="238" stroke={leader} strokeWidth="1.5" />
      <circle cx="378" cy="201" r="3" fill={amber} />
      <text x="446" y="243" fontSize="11" fontWeight="700" fill={navy}>
        {t(LB.bucktail)}
      </text>
      <text x="90" y="243" fontSize="11" fontWeight="700" fill={amber}>
        {t(LB.transferred)}
      </text>

      {/* ============ VISTA DE PLANTA (V7-B) ============ */}
      <text x="40" y="292" fontSize="11" fontWeight="700" fill="#64748b">
        {t(LB.planView)}
      </text>
      <rect x="70" y="330" width="300" height="104" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <rect x="70" y="330" width="300" height="104" fill={steel} opacity="0.35" />
      {/* fileira única de 3 furos — os mesmos 3 rebites da vista lateral */}
      {[150, 220, 290].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="382" r="11" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
          <circle cx={cx} cy="382" r="3.5" fill={navy} />
        </g>
      ))}
      {/* PASSO (pitch): entre centros de furos vizinhos */}
      <line x1="150" y1="352" x2="220" y2="352" stroke={navy} strokeWidth="1.8" markerStart="url(#rjDim)" markerEnd="url(#rjDim)" />
      <text x="185" y="344" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.pitch)}
      </text>
      {/* DISTÂNCIA DE BORDA: do centro do furo à borda da chapa */}
      <line x1="330" y1="382" x2="330" y2="330" stroke={navy} strokeWidth="1.8" markerStart="url(#rjDim)" markerEnd="url(#rjDim)" />
      <text x="324" y="360" textAnchor="end" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.edgeDistance)}
      </text>
      {/* FILEIRA (row) ao longo da linha de furos */}
      <line x1="96" y1="412" x2="344" y2="412" stroke={amber} strokeWidth="2" strokeDasharray="6 4" />
      <text x="220" y="426" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={amber}>
        {t(LB.row)}
      </text>

      {/* ============ MODOS DE FALHA (V7-B) ============ */}
      <rect x="396" y="312" width="216" height="140" rx="10" fill="#ffffff" stroke="#d7dee8" strokeWidth="1.5" />
      <text x="504" y="334" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">
        {t(LB.failures)}
      </text>
      {/* (i) rebite cisalhado em dois */}
      <rect x="424" y="352" width="12" height="20" fill={steel} stroke={navy} strokeWidth="2" />
      <rect x="430" y="374" width="12" height="20" fill={steel} stroke={navy} strokeWidth="2" />
      <text x="433" y="416" textAnchor="middle" fontSize="9" fontWeight="700" fill={navy}>
        {t(LB.rivetShear).split(' ')[0]}
      </text>
      <text x="433" y="428" textAnchor="middle" fontSize="9" fontWeight="700" fill={navy}>
        {t(LB.rivetShear).split(' ').slice(1).join(' ')}
      </text>
      {/* (ii) furo ovalado — esmagamento (bearing) */}
      <ellipse cx="504" cy="373" rx="17" ry="11" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <circle cx="504" cy="373" r="4" fill={navy} />
      <text x="504" y="416" textAnchor="middle" fontSize="9" fontWeight="700" fill={navy}>
        {t(LB.bearingCrush).split(' ')[0]}
      </text>
      <text x="504" y="428" textAnchor="middle" fontSize="9" fontWeight="700" fill={navy}>
        {t(LB.bearingCrush).split(' ').slice(1).join(' ')}
      </text>
      {/* (iii) rasgo do furo até a margem */}
      <rect x="556" y="348" width="40" height="50" fill={steel} stroke={navy} strokeWidth="2" />
      <circle cx="576" cy="373" r="7" fill="#ffffff" stroke={navy} strokeWidth="2" />
      <path d="M 570 368 L 562 348 M 582 368 L 590 348" stroke={amber} strokeWidth="2.5" />
      <text x="576" y="416" textAnchor="middle" fontSize="9" fontWeight="700" fill={navy}>
        {t(LB.tearOut)}
      </text>

      <text x="320" y="486" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={navy}>
        {t(LB.schematic)}
      </text>
      <text x="320" y="516" textAnchor="middle" fontSize="12" fill="#64748b">
        {t(LB.caption)}
      </text>
    </svg>
  );
}
