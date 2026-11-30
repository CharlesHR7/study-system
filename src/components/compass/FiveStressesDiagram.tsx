// Ilustração ORIGINAL do Hangar 101 (desenhada pra Bússola, 30/nov/2026):
// os cinco esforços básicos que agem sobre qualquer membro estrutural —
// tração, compressão, flexão, torção e cisalhamento — cada um num painel
// esquemático com o membro e as setas da carga. É O conceito de abertura
// das Práticas Padrão da Licença S (conceitos estruturais básicos e
// cargas). Nenhum material de manual foi copiado.
export default function FiveStressesDiagram({ className }: { className?: string }) {
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';

  const panels = [
    { x: 20, label: 'TENSION' },
    { x: 142, label: 'COMPRESSION' },
    { x: 264, label: 'BENDING' },
    { x: 386, label: 'TORSION' },
    { x: 508, label: 'SHEAR' },
  ];

  return (
    <svg
      viewBox="0 0 640 320"
      className={className}
      role="img"
      aria-label="Diagram: the five basic stresses on a structural member — tension pulls it apart, compression pushes it together, bending curves it, torsion twists it, and shear slides one part past another"
    >
      <defs>
        <marker
          id="fsArrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      <rect x="8" y="40" width="624" height="220" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {panels.map((p) => (
        <g key={p.label}>
          <rect x={p.x} y="58" width="112" height="184" rx="10" fill="#ffffff" stroke="#d7dee8" strokeWidth="1.5" />
          <text x={p.x + 56} y="222" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={navy}>
            {p.label}
          </text>
        </g>
      ))}

      {/* TRAÇÃO — setas puxando pra fora */}
      <rect x="36" y="132" width="80" height="16" fill={steel} stroke={navy} strokeWidth="2.5" />
      <line x1="34" y1="140" x2="24" y2="140" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />
      <line x1="118" y1="140" x2="128" y2="140" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />

      {/* COMPRESSÃO — setas empurrando pra dentro */}
      <rect x="158" y="132" width="80" height="16" fill={steel} stroke={navy} strokeWidth="2.5" />
      <line x1="146" y1="140" x2="156" y2="140" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />
      <line x1="250" y1="140" x2="240" y2="140" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />

      {/* FLEXÃO — carga no meio, apoios nas pontas, membro curvado */}
      <path d="M 280 132 Q 320 150 360 132" fill="none" stroke={navy} strokeWidth="3.5" />
      <line x1="320" y1="96" x2="320" y2="122" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />
      <line x1="288" y1="166" x2="288" y2="146" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />
      <line x1="352" y1="166" x2="352" y2="146" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />

      {/* TORÇÃO — barra com a face da ponta girando */}
      <rect x="402" y="132" width="66" height="16" fill={steel} stroke={navy} strokeWidth="2.5" />
      <line x1="404" y1="147" x2="466" y2="135" stroke={navy} strokeWidth="1.5" strokeDasharray="4 3" />
      <ellipse cx="472" cy="140" rx="7" ry="16" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <path d="M 458 112 A 30 30 0 1 1 452 152" fill="none" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />

      {/* CISALHAMENTO — duas camadas deslizando em sentidos opostos */}
      <rect x="532" y="116" width="76" height="15" fill={steel} stroke={navy} strokeWidth="2.5" />
      <rect x="524" y="139" width="76" height="15" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <line x1="540" y1="102" x2="596" y2="102" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />
      <line x1="592" y1="170" x2="536" y2="170" stroke={amber} strokeWidth="3" markerEnd="url(#fsArrow)" />

      <text x="320" y="292" textAnchor="middle" fontSize="13" fill="#64748b">
        Five stresses act on every structural member — often at the same time.
      </text>
    </svg>
  );
}
