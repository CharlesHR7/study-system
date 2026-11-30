// Ilustração ORIGINAL do Hangar 101 (desenhada pra Bússola, 30/nov/2026):
// a arquitetura de barramento de dados da aviônica moderna — as fontes
// (dados do ar, atitude, navegação) publicam seus dados UMA vez no
// barramento digital, e cada usuário (telas EFIS, piloto automático,
// gravador de voo) assina o que precisa. É O conceito central da
// habilitação de Aviônica: a integração digital que substituiu a
// fiação ponto a ponto entre cada sensor e cada instrumento.
// Nenhum material de manual foi copiado.
export default function DataBusDiagram({ className }: { className?: string }) {
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';

  const sources = [
    { x: 36, label: 'AIR DATA' },
    { x: 232, label: 'ATTITUDE' },
    { x: 428, label: 'GPS / RADIO NAV' },
  ];
  const users = [
    { x: 36, label: 'EFIS DISPLAYS' },
    { x: 232, label: 'AUTOPILOT' },
    { x: 428, label: 'FLIGHT RECORDER' },
  ];

  return (
    <svg
      viewBox="0 0 640 320"
      className={className}
      role="img"
      aria-label="Diagram: the avionics data bus — air data, attitude and navigation sources publish their data once on a digital bus, and the EFIS displays, the autopilot and the flight recorder each subscribe to the data they need"
    >
      <defs>
        <marker
          id="dbArrow"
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

      {/* FONTES — publicam no barramento */}
      {sources.map((s) => (
        <g key={s.label}>
          <rect x={s.x} y="62" width="176" height="40" rx="9" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
          <text x={s.x + 88} y="88" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={navy}>
            {s.label}
          </text>
          <line x1={s.x + 88} y1="104" x2={s.x + 88} y2="132" stroke={amber} strokeWidth="3" markerEnd="url(#dbArrow)" />
        </g>
      ))}

      {/* BARRAMENTO DE DADOS */}
      <rect x="36" y="140" width="568" height="22" rx="7" fill={steel} stroke={navy} strokeWidth="2.5" />
      <text x="320" y="155.5" textAnchor="middle" fontSize="12" fontWeight="700" fill={navy}>
        DATA BUS
      </text>

      {/* USUÁRIOS — assinam do barramento */}
      {users.map((u) => (
        <g key={u.label}>
          <line x1={u.x + 88} y1="164" x2={u.x + 88} y2="192" stroke={amber} strokeWidth="3" markerEnd="url(#dbArrow)" />
          <rect x={u.x} y="200" width="176" height="40" rx="9" fill="#ffffff" stroke={navy} strokeWidth="2" />
          <text x={u.x + 88} y="226" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={navy}>
            {u.label}
          </text>
        </g>
      ))}

      <text x="320" y="292" textAnchor="middle" fontSize="13" fill="#64748b">
        One source publishes once on the bus — every user subscribes.
      </text>
    </svg>
  );
}
