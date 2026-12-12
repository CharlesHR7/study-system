'use client';

// Ilustração ORIGINAL do Hangar 101 — NOVA (decisão do dono 8; brief
// VB-AF-2 executado como desenho de casa): CORTE esquemático de um
// amortecedor óleo-pneumático (oleo strut). Desenho ORIGINAL nosso, no
// estilo esquemático da casa — NÃO é cópia nem traçado de figura de
// manual nenhum; representa a anatomia fielmente: cilindro externo,
// pistão/cilindro interno deslizante, câmara de óleo, câmara de ar
// (nitrogênio) — o gás é a mola —, pino dosador (metering pin) + placa de
// orifício — o óleo pelo orifício é o amortecimento —, válvula de recuo,
// vedações e eixo/munhão da roda. Sem valores de pressão nem dimensões.
import { useLang } from '@/lib/i18n';

const L = {
  en: {
    aria: 'Diagram: cutaway of an oleo-pneumatic landing gear strut — outer cylinder, sliding piston and inner cylinder, air (nitrogen) chamber acting as the spring, oil chamber, metering pin and orifice plate providing the damping, recoil valve, seals, and the axle with wheel stub',
    outer: 'Outer cylinder',
    air: 'Air (nitrogen) chamber',
    gasSpring: 'gas = spring',
    oil: 'Oil chamber',
    pin: 'Metering pin',
    piston: 'Piston / inner cylinder',
    orifice: 'Orifice plate',
    damping: 'oil through the orifice = damping',
    recoil: 'Recoil valve',
    seals: 'Seals',
    axle: 'Axle / wheel stub',
    compress: 'compression',
  },
  pt: {
    aria: 'Diagrama: corte de um amortecedor óleo-pneumático de trem de pouso — cilindro externo, pistão e cilindro interno deslizante, câmara de ar (nitrogênio) atuando como mola, câmara de óleo, pino dosador e placa de orifício fazendo o amortecimento, válvula de recuo, vedações e o eixo com munhão da roda',
    outer: 'Cilindro externo',
    air: 'Câmara de ar (nitrogênio)',
    gasSpring: 'gás = mola',
    oil: 'Câmara de óleo',
    pin: 'Pino dosador',
    piston: 'Pistão / cilindro interno',
    orifice: 'Placa de orifício',
    damping: 'óleo pelo orifício = amortecimento',
    recoil: 'Válvula de recuo',
    seals: 'Vedações',
    axle: 'Eixo / munhão da roda',
    compress: 'compressão',
  },
  es: {
    aria: 'Diagrama: corte de un amortiguador oleoneumático de tren de aterrizaje — cilindro externo, pistón y cilindro interno deslizante, cámara de aire (nitrógeno) actuando como resorte, cámara de aceite, pasador dosificador y placa de orificio haciendo la amortiguación, válvula de retroceso, sellos y el eje con muñón de rueda',
    outer: 'Cilindro externo',
    air: 'Cámara de aire (nitrógeno)',
    gasSpring: 'gas = resorte',
    oil: 'Cámara de aceite',
    pin: 'Pasador dosificador',
    piston: 'Pistón / cilindro interno',
    orifice: 'Placa de orificio',
    damping: 'aceite por el orificio = amortiguación',
    recoil: 'Válvula de retroceso',
    seals: 'Sellos',
    axle: 'Eje / muñón de rueda',
    compress: 'compresión',
  },
  fr: {
    aria: 'Diagramme : coupe d’un amortisseur oléopneumatique de train d’atterrissage — cylindre extérieur, piston et cylindre intérieur coulissant, chambre d’air (azote) jouant le rôle de ressort, chambre d’huile, tige de dosage et plaque à orifice assurant l’amortissement, clapet de recul, joints d’étanchéité, et l’essieu avec le tourillon de roue',
    outer: 'Cylindre extérieur',
    air: 'Chambre d’air (azote)',
    gasSpring: 'gaz = ressort',
    oil: 'Chambre d’huile',
    pin: 'Tige de dosage',
    piston: 'Piston / cylindre intérieur',
    orifice: 'Plaque à orifice',
    damping: 'huile par l’orifice = amortissement',
    recoil: 'Clapet de recul',
    seals: 'Joints d’étanchéité',
    axle: 'Essieu / tourillon de roue',
    compress: 'compression',
  },
} as const;

export default function OleoCutawayDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = L[lang];
  const navy = '#0d213f';
  const amber = '#d97706';

  // side 'left': rótulo à esquerda do amortecedor (texto ancorado no fim,
  // guia sai da direita do texto). side 'right': o inverso.
  const Label = ({ x, y, text, sub, side, lx, ly }: { x: number; y: number; text: string; sub?: string; side: 'left' | 'right'; lx: number; ly: number }) => (
    <g>
      <line x1={side === 'left' ? x + 6 : x - 6} y1={y - 4} x2={lx} y2={ly} stroke={navy} strokeWidth="1.5" />
      <circle cx={lx} cy={ly} r="3" fill={navy} />
      <text x={x} y={y} fontSize="12.5" fontWeight="700" fill={navy} textAnchor={side === 'left' ? 'end' : 'start'}>
        {text}
      </text>
      {sub && (
        <text x={x} y={y + 15} fontSize="10.5" fill={amber} fontWeight="600" textAnchor={side === 'left' ? 'end' : 'start'}>
          {sub}
        </text>
      )}
    </g>
  );

  return (
    <svg viewBox="0 0 640 470" className={className} role="img" aria-label={t.aria}>
      <defs>
        <marker id="olArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      <rect x="16" y="16" width="608" height="438" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* ===== CÂMARA DE AR (topo) e CÂMARA DE ÓLEO — interiores ===== */}
      <rect x="288" y="76" width="64" height="86" fill="#fef3c7" />
      <rect x="288" y="162" width="64" height="96" fill="#dbeafe" />
      <rect x="298" y="258" width="44" height="104" fill="#dbeafe" />

      {/* ===== CILINDRO EXTERNO (paredes em corte) ===== */}
      <rect x="268" y="56" width="104" height="18" fill="#eef1f5" stroke={navy} strokeWidth="2.5" />
      <rect x="268" y="74" width="18" height="212" fill="#eef1f5" stroke={navy} strokeWidth="2.5" />
      <rect x="354" y="74" width="18" height="212" fill="#eef1f5" stroke={navy} strokeWidth="2.5" />
      {/* Linha de corte tracejada no topo das paredes */}
      <line x1="268" y1="50" x2="286" y2="50" stroke={navy} strokeWidth="2" strokeDasharray="4 3" />
      <line x1="354" y1="50" x2="372" y2="50" stroke={navy} strokeWidth="2" strokeDasharray="4 3" />

      {/* ===== PLACA DE ORIFÍCIO (cabeça do pistão) + PINO DOSADOR ===== */}
      <rect x="292" y="252" width="56" height="10" fill={navy} />
      <circle cx="320" cy="257" r="4" fill="#f7f8fa" />
      {/* Pino dosador cônico, solidário ao fundo do cilindro interno */}
      <path d="M 314 262 L 326 262 L 322 348 L 318 348 Z" fill={amber} stroke={navy} strokeWidth="1.5" strokeLinejoin="round" />

      {/* ===== PISTÃO / CILINDRO INTERNO deslizante ===== */}
      <rect x="294" y="262" width="10" height="108" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <rect x="336" y="262" width="10" height="108" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <rect x="294" y="362" width="52" height="12" fill="#eef1f5" stroke={navy} strokeWidth="2.5" />

      {/* ===== VÁLVULA DE RECUO dentro do cilindro interno ===== */}
      <rect x="302" y="300" width="36" height="7" fill={navy} />
      <circle cx="311" cy="303.5" r="2" fill="#f7f8fa" />
      <circle cx="320" cy="303.5" r="2" fill="#f7f8fa" />
      <circle cx="329" cy="303.5" r="2" fill="#f7f8fa" />

      {/* ===== VEDAÇÕES na boca do cilindro externo ===== */}
      <rect x="282" y="272" width="14" height="14" fill={navy} />
      <rect x="344" y="272" width="14" height="14" fill={navy} />

      {/* ===== EIXO / MUNHÃO DA RODA ===== */}
      <line x1="320" y1="374" x2="320" y2="402" stroke={navy} strokeWidth="6" />
      <line x1="272" y1="410" x2="368" y2="410" stroke={navy} strokeWidth="6" strokeLinecap="round" />
      <circle cx="320" cy="410" r="17" fill="#ffffff" stroke={navy} strokeWidth="3" />
      <circle cx="320" cy="410" r="5" fill={navy} />
      {/* Chão */}
      <line x1="232" y1="430" x2="408" y2="430" stroke="#d7dee8" strokeWidth="3" />

      {/* Seta de compressão */}
      <line x1="600" y1="128" x2="600" y2="200" stroke={amber} strokeWidth="3" markerEnd="url(#olArrow)" />
      <text x="600" y="116" fontSize="11" fontWeight="600" fill={amber} textAnchor="end">
        {t.compress}
      </text>

      {/* ===== Rótulos com guias ===== */}
      <Label x={238} y={84} text={t.outer} side="left" lx={268} ly={110} />
      <Label x={238} y={140} text={t.air} sub={t.gasSpring} side="left" lx={288} ly={118} />
      <Label x={238} y={212} text={t.oil} side="left" lx={288} ly={206} />
      <Label x={238} y={330} text={t.pin} side="left" lx={314} ly={316} />
      <Label x={396} y={170} text={t.orifice} sub={t.damping} side="right" lx={348} ly={257} />
      <Label x={396} y={228} text={t.seals} side="right" lx={358} ly={279} />
      <Label x={396} y={282} text={t.recoil} side="right" lx={338} ly={303} />
      <Label x={396} y={336} text={t.piston} side="right" lx={346} ly={340} />
      <Label x={396} y={416} text={t.axle} side="right" lx={352} ly={410} />
    </svg>
  );
}
