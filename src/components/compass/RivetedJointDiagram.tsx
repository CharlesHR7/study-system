// Ilustração ORIGINAL do Hangar 101 (desenhada pra Bússola, 30/nov/2026):
// corte lateral de uma emenda rebitada (lap joint) — duas chapas
// sobrepostas ligadas por rebites, com o caminho de carga tracejado
// passando de uma chapa pra outra através dos rebites. É O conceito do
// assunto Structures: o reparo existe pra restaurar o caminho de carga.
// Nenhum material de manual foi copiado.
export default function RivetedJointDiagram({ className }: { className?: string }) {
  const navy = '#0d213f';
  const amber = '#d97706';

  const rivets = [262, 320, 378];

  return (
    <svg
      viewBox="0 0 640 320"
      className={className}
      role="img"
      aria-label="Diagram: side view of a riveted lap joint — two overlapping skin sheets joined by rivets, with the dashed load path stepping from one sheet through the rivets into the next sheet"
    >
      <defs>
        <marker
          id="rjArrow"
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

      <rect x="40" y="46" width="560" height="224" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* Chapa de baixo (vai da esquerda até o meio da emenda) */}
      <rect x="90" y="176" width="340" height="20" fill="#eef1f5" stroke={navy} strokeWidth="2.5" />
      {/* Chapa de cima (sobrepõe a de baixo e segue pra direita) */}
      <rect x="210" y="148" width="340" height="20" fill="#ffffff" stroke={navy} strokeWidth="2.5" />

      {/* Caminho de carga (tracejado): entra pela chapa de baixo, sobe
          pelos rebites e sai pela chapa de cima */}
      <path
        d="M 96 186 L 236 186 L 268 158 L 420 158"
        fill="none"
        stroke={amber}
        strokeWidth="3"
        strokeDasharray="7 5"
      />
      <line x1="58" y1="186" x2="92" y2="186" stroke={amber} strokeWidth="3.5" markerEnd="url(#rjArrow)" />
      <line x1="424" y1="158" x2="582" y2="158" stroke={amber} strokeWidth="3.5" markerEnd="url(#rjArrow)" />

      {/* Rebites na sobreposição */}
      {rivets.map((cx) => (
        <g key={cx}>
          <rect x={cx - 11} y="137" width="22" height="11" rx="5" fill="#cbd5e1" stroke={navy} strokeWidth="2" />
          <rect x={cx - 5} y="148" width="10" height="48" fill="#e2e8f0" stroke={navy} strokeWidth="2" />
          <rect x={cx - 10} y="196" width="20" height="9" rx="3" fill="#cbd5e1" stroke={navy} strokeWidth="2" />
        </g>
      ))}

      {/* Rótulos */}
      <text x="320" y="106" textAnchor="middle" fontSize="14" fontWeight="600" fill={navy}>
        Rivets
      </text>
      <line x1="320" y1="112" x2="320" y2="132" stroke="#64748b" strokeWidth="1.5" />
      <text x="130" y="238" textAnchor="middle" fontSize="14" fontWeight="600" fill={navy}>
        Skin sheets
      </text>
      <text x="492" y="140" textAnchor="middle" fontSize="13" fontWeight="600" fill={amber}>
        load path
      </text>

      <text x="320" y="298" textAnchor="middle" fontSize="13" fill="#64748b">
        A splice hands the load from one sheet to the next — a repair must restore the full path.
      </text>
    </svg>
  );
}
