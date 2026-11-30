// Ilustração ORIGINAL do Hangar 101 (desenhada pra Bússola, 30/nov/2026):
// o caminho da distribuição elétrica da aeronave — geração (gerador
// acionado pelo motor) e reserva (bateria) alimentando a barra
// principal, que distribui por circuitos protegidos (disjuntores) pras
// barras e cargas. É O conceito de abertura do núcleo elétrico das
// Práticas Padrão da Licença E (eletricidade básica + fiação +
// distribuição). Nenhum material de manual foi copiado.
export default function ElectricalDistributionDiagram({ className }: { className?: string }) {
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';

  const branches = [
    { y: 84, label: 'AVIONICS BUS' },
    { y: 150, label: 'INSTRUMENTS' },
    { y: 216, label: 'LIGHTS & MOTORS' },
  ];

  return (
    <svg
      viewBox="0 0 640 320"
      className={className}
      role="img"
      aria-label="Diagram: aircraft electrical distribution — an engine-driven generator and a battery feed the main bus, which distributes power through circuit breakers to the avionics bus, the instruments and the lights and motors"
    >
      <defs>
        <marker
          id="edArrow"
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

      {/* FONTES — gerador e bateria */}
      <rect x="36" y="76" width="150" height="52" rx="10" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <text x="111" y="99" textAnchor="middle" fontSize="13" fontWeight="700" fill={navy}>
        GENERATOR
      </text>
      <text x="111" y="117" textAnchor="middle" fontSize="10.5" fill="#64748b">
        engine-driven
      </text>
      <rect x="36" y="172" width="150" height="52" rx="10" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <text x="111" y="195" textAnchor="middle" fontSize="13" fontWeight="700" fill={navy}>
        BATTERY
      </text>
      <text x="111" y="213" textAnchor="middle" fontSize="10.5" fill="#64748b">
        stored power
      </text>

      {/* setas das fontes pra barra */}
      <line x1="188" y1="102" x2="238" y2="140" stroke={amber} strokeWidth="3" markerEnd="url(#edArrow)" />
      <line x1="188" y1="198" x2="238" y2="162" stroke={amber} strokeWidth="3" markerEnd="url(#edArrow)" />

      {/* BARRA PRINCIPAL */}
      <rect x="252" y="66" width="26" height="168" rx="6" fill={steel} stroke={navy} strokeWidth="2.5" />
      <text x="265" y="256" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={navy}>
        MAIN BUS
      </text>

      {/* RAMAIS PROTEGIDOS — disjuntor (círculo) e carga */}
      {branches.map((b) => (
        <g key={b.label}>
          <line x1="280" y1={b.y + 16} x2="352" y2={b.y + 16} stroke={amber} strokeWidth="3" markerEnd="url(#edArrow)" />
          <circle cx="330" cy={b.y + 16} r="9" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
          <rect x="392" y={b.y} width="196" height="34" rx="8" fill="#ffffff" stroke={navy} strokeWidth="2" />
          <text x="490" y={b.y + 22} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={navy}>
            {b.label}
          </text>
        </g>
      ))}

      <text x="320" y="292" textAnchor="middle" fontSize="13" fill="#64748b">
        Power is generated, stored, distributed — and every branch is protected.
      </text>
    </svg>
  );
}
