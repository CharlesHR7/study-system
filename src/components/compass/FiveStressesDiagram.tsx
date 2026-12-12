'use client';

// Ilustração ORIGINAL do Hangar 101 — REDESENHO (Brief V6-A, revisao-B §6.4):
// os cinco esforços básicos. FLEXÃO mostra as zonas: compressão no lado
// interno da curva, tração no lado externo e o eixo neutro tracejado entre
// elas — flexão É tração + compressão combinadas. TORÇÃO: setas opostas nas
// DUAS pontas e a linha de referência longitudinal deformando em hélice ao
// longo do membro. TRAÇÃO/COMPRESSÃO: membro deformado vs. contorno fantasma
// do membro sem deformação. CISALHAMENTO: painel aprovado, mantido.
// Validado contra FAA-H-8083-31B Cap. 1. Rótulos trilíngues via useLang.
import { useLang, type Lang } from '@/lib/i18n';

type L3 = Record<Lang, string>;

const LB = {
  tension: { en: 'TENSION', pt: 'TRAÇÃO', es: 'TRACCIÓN', fr: 'TRACTION' },
  compression: { en: 'COMPRESSION', pt: 'COMPRESSÃO', es: 'COMPRESIÓN', fr: 'COMPRESSION' },
  bending: { en: 'BENDING', pt: 'FLEXÃO', es: 'FLEXIÓN', fr: 'FLEXION' },
  torsion: { en: 'TORSION', pt: 'TORÇÃO', es: 'TORSIÓN', fr: 'TORSION' },
  shear: { en: 'SHEAR', pt: 'CISALHAMENTO', es: 'CIZALLAMIENTO', fr: 'CISAILLEMENT' },
  compressionInside: {
    en: 'COMPRESSION (inside of bend)',
    pt: 'COMPRESSÃO (lado interno da curva)',
    es: 'COMPRESIÓN (lado interior de la curva)',
    fr: 'COMPRESSION (côté intérieur du coude)',
  },
  tensionOutside: {
    en: 'TENSION (outside of bend)',
    pt: 'TRAÇÃO (lado externo da curva)',
    es: 'TRACCIÓN (lado exterior de la curva)',
    fr: 'TRACTION (côté extérieur du coude)',
  },
  neutralAxis: { en: 'NEUTRAL AXIS', pt: 'EIXO NEUTRO', es: 'EJE NEUTRO', fr: 'AXE NEUTRE' },
  caption: {
    en: 'Bending is tension and compression at once — the other four act on every member too, often combined.',
    pt: 'Flexão é tração e compressão ao mesmo tempo — os outros quatro também agem em todo membro, muitas vezes combinados.',
    es: 'La flexión es tracción y compresión a la vez — los otros cuatro también actúan en todo miembro, a menudo combinados.',
    fr: 'La flexion est à la fois traction et compression — les quatre autres agissent aussi sur chaque élément, souvent combinées.',
  },
  aria: {
    en: 'Diagram: the five basic stresses — tension pulls a member longer, compression shortens and thickens it, bending combines compression on the inside of the bend with tension on the outside and a neutral axis between, torsion twists it along its length, and shear slides one part past another',
    pt: 'Diagrama: os cinco esforços básicos — a tração alonga o membro, a compressão o encurta e engrossa, a flexão combina compressão no lado interno da curva com tração no lado externo e um eixo neutro entre eles, a torção o torce ao longo do comprimento, e o cisalhamento desliza uma parte sobre a outra',
    es: 'Diagrama: los cinco esfuerzos básicos — la tracción alarga el miembro, la compresión lo acorta y engrosa, la flexión combina compresión en el lado interior de la curva con tracción en el exterior y un eje neutro entre ellos, la torsión lo retuerce a lo largo, y el cizallamiento desliza una parte sobre otra',
    fr: 'Diagramme : les cinq contraintes de base — la traction allonge un élément, la compression le raccourcit et l’épaissit, la flexion combine la compression du côté intérieur du coude avec la traction du côté extérieur et un axe neutre entre les deux, la torsion le tord sur sa longueur, et le cisaillement fait glisser une partie par rapport à l’autre',
  },
} satisfies Record<string, L3>;

export default function FiveStressesDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = (r: L3) => r[lang];
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';
  const faint = '#b6c2d2';

  const panels = [
    { x: 20, label: LB.tension },
    { x: 142, label: LB.compression },
    { x: 264, label: LB.bending },
    { x: 386, label: LB.torsion },
    { x: 508, label: LB.shear },
  ];

  return (
    <svg viewBox="0 0 640 330" className={className} role="img" aria-label={t(LB.aria)}>
      <defs>
        <marker id="fsArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      <rect x="8" y="30" width="624" height="240" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {panels.map((p) => (
        <g key={p.label.en}>
          <rect x={p.x} y="48" width="112" height="204" rx="10" fill="#ffffff" stroke="#d7dee8" strokeWidth="1.5" />
          <text x={p.x + 56} y="238" textAnchor="middle" fontSize="12" fontWeight="700" fill={navy}>
            {t(p.label)}
          </text>
        </g>
      ))}

      {/* TRAÇÃO — membro alongado vs. contorno fantasma sem deformação */}
      <rect x="44" y="126" width="64" height="14" fill="none" stroke={faint} strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="32" y="128" width="88" height="10" fill={steel} stroke={navy} strokeWidth="2.5" />
      <line x1="30" y1="133" x2="22" y2="133" stroke={amber} strokeWidth="3.5" markerEnd="url(#fsArrow)" />
      <line x1="122" y1="133" x2="130" y2="133" stroke={amber} strokeWidth="3.5" markerEnd="url(#fsArrow)" />

      {/* COMPRESSÃO — membro encurtado e espessado vs. contorno fantasma */}
      <rect x="162" y="122" width="88" height="10" fill="none" stroke={faint} strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="178" y="120" width="56" height="16" fill={steel} stroke={navy} strokeWidth="2.5" />
      <line x1="152" y1="128" x2="174" y2="128" stroke={amber} strokeWidth="3.5" markerEnd="url(#fsArrow)" />
      <line x1="260" y1="128" x2="238" y2="128" stroke={amber} strokeWidth="3.5" markerEnd="url(#fsArrow)" />

      {/* FLEXÃO — viga apoiada, carga central; zona interna = compressão,
          zona externa = tração, eixo neutro tracejado no meio da espessura */}
      <path d="M 282 118 Q 320 138 358 118 L 358 134 Q 320 154 282 134 Z" fill={steel} stroke={navy} strokeWidth="2.5" />
      <path d="M 282 126 Q 320 146 358 126" fill="none" stroke={amber} strokeWidth="2" strokeDasharray="5 4" />
      <line x1="320" y1="86" x2="320" y2="112" stroke={amber} strokeWidth="3.5" markerEnd="url(#fsArrow)" />
      <path d="M 282 140 L 274 156 L 290 156 Z" fill={navy} />
      <path d="M 358 140 L 350 156 L 366 156 Z" fill={navy} />
      <text x="320" y="176" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={navy}>
        {t(LB.compressionInside).split(' (')[0]}
      </text>
      <text x="320" y="187" textAnchor="middle" fontSize="8.2" fill="#64748b">
        ({t(LB.compressionInside).split(' (')[1]}
      </text>
      <text x="320" y="201" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={navy}>
        {t(LB.tensionOutside).split(' (')[0]}
      </text>
      <text x="320" y="212" textAnchor="middle" fontSize="8.2" fill="#64748b">
        ({t(LB.tensionOutside).split(' (')[1]}
      </text>
      <line x1="330" y1="140" x2="348" y2="214" stroke={faint} strokeWidth="1.2" strokeDasharray="3 3" />
      <text x="320" y="221" textAnchor="middle" fontSize="8.2" fontWeight="700" fill={amber}>
        {t(LB.neutralAxis)}
      </text>

      {/* TORÇÃO — setas de torção opostas nas duas pontas; a linha de
          referência longitudinal vira hélice ao longo do membro */}
      <rect x="404" y="124" width="76" height="16" fill={steel} stroke={navy} strokeWidth="2.5" />
      <path d="M 404 132 C 416 118, 428 146, 442 132 C 454 120, 466 144, 480 132" fill="none" stroke={amber} strokeWidth="2.2" />
      <path d="M 398 104 A 22 22 0 1 0 414 96" fill="none" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />
      <path d="M 486 160 A 22 22 0 1 0 470 168" fill="none" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />

      {/* CISALHAMENTO — painel aprovado, mantido como estava */}
      <rect x="532" y="110" width="76" height="15" fill={steel} stroke={navy} strokeWidth="2.5" />
      <rect x="524" y="133" width="76" height="15" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <line x1="540" y1="98" x2="596" y2="98" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />
      <line x1="592" y1="162" x2="536" y2="162" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />

      <text x="320" y="300" textAnchor="middle" fontSize="12.5" fill="#64748b">
        {t(LB.caption)}
      </text>
    </svg>
  );
}
