'use client';

// Ilustração ORIGINAL do Hangar 101 — CORRIGIDA + ROTULADA (VB-PP-1):
// ciclo de quatro tempos. A CORREÇÃO: no painel 3 (potência) o pistão está
// NO TOPO (PMS) no momento da faísca — nunca já descido com a câmara cheia.
// O painel 2 (compressão) termina com a faísca no topo. Cada painel:
// válvulas rotuladas IN/EX, vela, pistão, círculo do virabrequim sob a
// biela mostrando a posição da manivela, setas de fluxo nos pórticos e
// COR DE CARGA por fase (mistura fresca → comprimida → em combustão →
// escapamento), com legenda. Régua de rotação 0°–720° sob os painéis:
// duas voltas completas = um ciclo.
import { useLang } from '@/lib/i18n';

const L = {
  en: {
    aria: 'Diagram: the four strokes of a piston engine — intake, compression, power and exhaust — with the spark firing with the piston at the top in the power panel, labelled intake and exhaust valves, a crank circle under each panel and a 0 to 720 degree crank rotation ruler showing two full turns per cycle',
    titles: ['1 · Intake', '2 · Compression', '3 · Power', '4 · Exhaust'],
    plug: 'plug',
    legend: ['Fresh mixture', 'Compressed charge', 'Burning gases', 'Exhaust gases'],
    ruler: 'two full turns = one cycle',
  },
  pt: {
    aria: 'Diagrama: os quatro tempos do motor a pistão — admissão, compressão, expansão e escapamento — com a faísca ocorrendo com o pistão no topo no painel do tempo motor, válvulas de admissão e escapamento rotuladas, um círculo do virabrequim sob cada painel e uma régua de rotação de 0 a 720 graus mostrando duas voltas completas por ciclo',
    titles: ['1 · Admissão', '2 · Compressão', '3 · Expansão', '4 · Escapamento'],
    plug: 'vela',
    legend: ['Mistura fresca', 'Carga comprimida', 'Gases em combustão', 'Gases de escapamento'],
    ruler: 'duas voltas completas = um ciclo',
  },
  es: {
    aria: 'Diagrama: los cuatro tiempos del motor de pistón — admisión, compresión, expansión y escape — con la chispa ocurriendo con el pistón arriba en el panel del tiempo motor, válvulas de admisión y escape rotuladas, un círculo del cigüeñal bajo cada panel y una regla de rotación de 0 a 720 grados que muestra dos vueltas completas por ciclo',
    titles: ['1 · Admisión', '2 · Compresión', '3 · Expansión', '4 · Escape'],
    plug: 'bujía',
    legend: ['Mezcla fresca', 'Carga comprimida', 'Gases en combustión', 'Gases de escape'],
    ruler: 'dos vueltas completas = un ciclo',
  },
  fr: {
    aria: 'Diagramme : les quatre temps d’un moteur à pistons — admission, compression, détente et échappement — avec l’étincelle se produisant piston en haut dans le panneau du temps moteur, soupapes d’admission et d’échappement étiquetées, un cercle de vilebrequin sous chaque panneau et une règle de rotation du vilebrequin de 0 à 720 degrés montrant deux tours complets par cycle',
    titles: ['1 · Admission', '2 · Compression', '3 · Détente', '4 · Échappement'],
    plug: 'bougie',
    legend: ['Mélange frais', 'Charge comprimée', 'Gaz en combustion', 'Gaz d’échappement'],
    ruler: 'deux tours complets = un cycle',
  },
} as const;

export default function FourStrokeDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = L[lang];
  const navy = '#0d213f';
  const amber = '#d97706';

  // pistonY: 120 = topo (PMS) · 150 = meio · 178 = descendo
  // crank: ângulo do pino da manivela em graus (0 = topo)
  const panels = [
    { x: 30, pistonY: 168, intakeOpen: true, exhaustOpen: false, spark: false, fill: '#dbeafe', crank: 140, flowIn: true, flowOut: false, down: true },
    { x: 186, pistonY: 122, intakeOpen: false, exhaustOpen: false, spark: true, fill: '#fef3c7', crank: 350, flowIn: false, flowOut: false, down: false },
    { x: 342, pistonY: 122, intakeOpen: false, exhaustOpen: false, spark: true, fill: '#fecaca', crank: 10, flowIn: false, flowOut: false, down: true },
    { x: 498, pistonY: 148, intakeOpen: false, exhaustOpen: true, spark: false, fill: '#e5e7eb', crank: 230, flowIn: false, flowOut: true, down: false },
  ];

  return (
    <svg viewBox="0 0 640 392" className={className} role="img" aria-label={t.aria}>
      <defs>
        <marker id="fs4Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      <rect x="16" y="16" width="608" height="360" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {panels.map((p, i) => {
        const cx = p.x + 56;
        const pinX = cx + 15 * Math.sin((p.crank * Math.PI) / 180);
        const pinY = 292 - 15 * Math.cos((p.crank * Math.PI) / 180);
        return (
          <g key={i}>
            <text x={cx} y="52" fontSize="13.5" fill={navy} fontWeight="700" textAnchor="middle">
              {t.titles[i]}
            </text>
            {/* Cilindro */}
            <rect x={p.x + 8} y="96" width="96" height="138" rx="8" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
            {/* Carga — cor por fase */}
            <rect x={p.x + 12} y="100" width="88" height={Math.max(p.pistonY - 100, 4)} fill={p.fill} />
            {/* Válvulas rotuladas */}
            <text x={p.x + 26} y="78" fontSize="10.5" fontWeight="700" fill={navy} textAnchor="middle">IN</text>
            <text x={p.x + 86} y="78" fontSize="10.5" fontWeight="700" fill={navy} textAnchor="middle">EX</text>
            <text x={cx} y="78" fontSize="9.5" fill="#64748b" textAnchor="middle">{t.plug}</text>
            <line x1={p.x + 26} y1="96" x2={p.intakeOpen ? p.x + 36 : p.x + 28} y2={p.intakeOpen ? 112 : 102} stroke={amber} strokeWidth="5" strokeLinecap="round" />
            <line x1={p.x + 86} y1="96" x2={p.exhaustOpen ? p.x + 76 : p.x + 84} y2={p.exhaustOpen ? 112 : 102} stroke={amber} strokeWidth="5" strokeLinecap="round" />
            {/* Vela */}
            <line x1={cx} y1="88" x2={cx} y2="102" stroke={navy} strokeWidth="4" strokeLinecap="round" />
            {p.spark && (
              <path d={`M ${cx - 7} 106 L ${cx + 1} 118 L ${cx - 3} 118 L ${cx + 7} 130`} fill="none" stroke={amber} strokeWidth="3" strokeLinejoin="round" />
            )}
            {/* Fluxo nos pórticos */}
            {p.flowIn && <line x1={p.x + 26} y1="58" x2={p.x + 30} y2="88" stroke={amber} strokeWidth="2.5" markerEnd="url(#fs4Arrow)" />}
            {p.flowOut && <line x1={p.x + 82} y1="88" x2={p.x + 86} y2="58" stroke={amber} strokeWidth="2.5" markerEnd="url(#fs4Arrow)" />}
            {/* Pistão */}
            <rect x={p.x + 14} y={p.pistonY} width="84" height="20" rx="4" fill={navy} />
            {/* Biela até o pino da manivela */}
            <line x1={cx} y1={p.pistonY + 20} x2={pinX} y2={pinY} stroke={navy} strokeWidth="4.5" />
            {/* Seta do movimento do pistão */}
            <line
              x1={p.x + 122}
              y1={p.down ? 128 : 196}
              x2={p.x + 122}
              y2={p.down ? 196 : 128}
              stroke={amber}
              strokeWidth="3"
              markerEnd="url(#fs4Arrow)"
            />
            {/* Círculo do virabrequim */}
            <circle cx={cx} cy="292" r="17" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
            <circle cx={pinX} cy={pinY} r="4.5" fill={amber} />
            <circle cx={cx} cy="292" r="3" fill={navy} />
          </g>
        );
      })}

      {/* Legenda das cores da carga */}
      {panels.map((p, i) => (
        <g key={`lg-${i}`}>
          <rect x={26 + i * 150} y="326" width="14" height="14" fill={p.fill} stroke="#d7dee8" strokeWidth="1" />
          <text x={46 + i * 150} y="337" fontSize="10" fill={navy}>
            {t.legend[i]}
          </text>
        </g>
      ))}

      {/* Régua de rotação 0°–720° */}
      <line x1="48" y1="360" x2="592" y2="360" stroke={navy} strokeWidth="2" />
      {[0, 180, 360, 540, 720].map((deg) => {
        const x = 48 + (deg / 720) * 544;
        return (
          <g key={deg}>
            <line x1={x} y1="354" x2={x} y2="366" stroke={navy} strokeWidth="2" />
            <text x={x} y="380" fontSize="10" fill={navy} textAnchor="middle">
              {deg}°
            </text>
          </g>
        );
      })}
      <text x="320" y="352" fontSize="10.5" fill="#64748b" textAnchor="middle" dy="-6">
        {t.ruler}
      </text>
    </svg>
  );
}
