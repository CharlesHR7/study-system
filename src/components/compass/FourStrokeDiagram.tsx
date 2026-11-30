// Ilustração ORIGINAL do Hangar 101 (desenhada pra Bússola, 30/nov/2026):
// o ciclo de quatro tempos do motor a pistão — admissão, compressão,
// explosão (potência) e escapamento — em quatro painéis esquemáticos de
// cilindro e pistão. Nenhum material de manual foi copiado — desenho nosso.
export default function FourStrokeDiagram({ className }: { className?: string }) {
  const navy = '#0d213f';
  const amber = '#d97706';
  const soft = '#eef1f5';

  // Um painel do ciclo: posição do pistão (0=sobe/1=desce), válvulas e faísca.
  const Panel = ({
    x,
    title,
    pistonDown,
    intakeOpen,
    exhaustOpen,
    spark,
    arrowDown,
  }: {
    x: number;
    title: string;
    pistonDown: boolean;
    intakeOpen: boolean;
    exhaustOpen: boolean;
    spark: boolean;
    arrowDown: boolean;
  }) => {
    const pistonY = pistonDown ? 196 : 158;
    return (
      <g>
        <text x={x + 66} y="66" fontSize="14" fill={navy} fontWeight="700" textAnchor="middle">
          {title}
        </text>
        {/* Cilindro */}
        <rect x={x + 18} y="86" width="96" height="140" rx="8" fill="#ffffff" stroke={navy} strokeWidth="3" />
        {/* Válvula de admissão */}
        <line
          x1={x + 38}
          y1="86"
          x2={intakeOpen ? x + 48 : x + 40}
          y2={intakeOpen ? 104 : 92}
          stroke={amber}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Válvula de escapamento */}
        <line
          x1={x + 94}
          y1="86"
          x2={exhaustOpen ? x + 84 : x + 92}
          y2={exhaustOpen ? 104 : 92}
          stroke={amber}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Vela de ignição */}
        <line x1={x + 66} y1="80" x2={x + 66} y2="94" stroke={navy} strokeWidth="4" strokeLinecap="round" />
        {spark && (
          <path
            d={`M ${x + 58} 100 L ${x + 66} 112 L ${x + 62} 112 L ${x + 72} 126`}
            fill="none"
            stroke={amber}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        )}
        {/* Mistura / gases */}
        <rect x={x + 22} y="90" width="88" height={pistonY - 94} fill={soft} opacity="0.8" />
        {/* Pistão */}
        <rect x={x + 24} y={pistonY} width="84" height="22" rx="4" fill={navy} />
        {/* Biela */}
        <line x1={x + 66} y1={pistonY + 22} x2={x + 66} y2="238" stroke={navy} strokeWidth="5" />
        {/* Seta do movimento */}
        <line
          x1={x + 128}
          y1={arrowDown ? 130 : 200}
          x2={x + 128}
          y2={arrowDown ? 200 : 130}
          stroke={amber}
          strokeWidth="3"
          markerEnd="url(#fsArrow)"
        />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 640 280"
      className={className}
      role="img"
      aria-label="Diagram: the four strokes of a piston engine cycle — intake, compression, power and exhaust"
    >
      <defs>
        <marker
          id="fsArrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      <rect x="20" y="20" width="600" height="240" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      <Panel x={36} title="1 · INTAKE" pistonDown intakeOpen={true} exhaustOpen={false} spark={false} arrowDown />
      <Panel x={192} title="2 · COMPRESSION" pistonDown={false} intakeOpen={false} exhaustOpen={false} spark={false} arrowDown={false} />
      <Panel x={348} title="3 · POWER" pistonDown intakeOpen={false} exhaustOpen={false} spark arrowDown />
      <Panel x={504} title="4 · EXHAUST" pistonDown={false} intakeOpen={false} exhaustOpen spark={false} arrowDown={false} />
    </svg>
  );
}
