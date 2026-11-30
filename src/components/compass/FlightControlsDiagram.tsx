// Ilustração ORIGINAL do Hangar 101 (desenhada pra Bússola, 30/nov/2026):
// os três eixos da aeronave e as superfícies primárias que controlam cada
// um — ailerons (rolagem/longitudinal), profundor (arfagem/lateral) e leme
// (guinada/vertical). Nenhum material de manual foi copiado — desenho nosso,
// vista esquemática de três quartos em traço simples.
export default function FlightControlsDiagram({ className }: { className?: string }) {
  const navy = '#0d213f';
  const amber = '#d97706';
  const soft = '#eef1f5';
  return (
    <svg
      viewBox="0 0 640 340"
      className={className}
      role="img"
      aria-label="Diagram: the three axes of an aircraft and the primary flight controls — ailerons for roll, elevator for pitch, rudder for yaw"
    >
      <defs>
        <marker
          id="fcArrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={navy} />
        </marker>
        <marker
          id="fcArrowAmber"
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

      <rect x="20" y="20" width="600" height="300" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* Eixo vertical (guinada) */}
      <line x1="320" y1="52" x2="320" y2="288" stroke={navy} strokeWidth="2" strokeDasharray="7 6" markerEnd="url(#fcArrow)" />
      {/* Eixo lateral (arfagem) */}
      <line x1="96" y1="196" x2="544" y2="196" stroke={navy} strokeWidth="2" strokeDasharray="7 6" markerEnd="url(#fcArrow)" />
      {/* Eixo longitudinal (rolagem) */}
      <line x1="212" y1="272" x2="470" y2="120" stroke={navy} strokeWidth="2" strokeDasharray="7 6" markerEnd="url(#fcArrow)" />

      {/* Fuselagem */}
      <path
        d="M 168 236 C 240 210 330 176 430 128 C 452 118 470 112 478 118 C 484 124 474 138 448 152 C 360 200 268 240 196 254 C 178 257 162 246 168 236 Z"
        fill="#ffffff"
        stroke={navy}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Nariz */}
      <circle cx="466" cy="126" r="5" fill={navy} />
      {/* Asa */}
      <path
        d="M 268 210 L 196 288 L 236 292 L 322 226 Z"
        fill={soft}
        stroke={navy}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M 330 178 L 428 96 L 452 118 L 366 196 Z"
        fill={soft}
        stroke={navy}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Ailerons (destaque âmbar) */}
      <path d="M 210 276 L 196 288 L 236 292 L 252 272 Z" fill={amber} opacity="0.85" />
      <path d="M 414 110 L 428 96 L 452 118 L 436 132 Z" fill={amber} opacity="0.85" />
      {/* Estabilizador horizontal + profundor */}
      <path
        d="M 176 240 L 128 214 L 118 232 L 168 256 Z"
        fill={soft}
        stroke={navy}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M 138 222 L 128 214 L 118 232 L 130 238 Z" fill={amber} opacity="0.85" />
      {/* Estabilizador vertical + leme */}
      <path
        d="M 190 232 L 168 168 L 196 160 L 214 224 Z"
        fill={soft}
        stroke={navy}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M 172 178 L 168 168 L 196 160 L 200 176 Z" fill={amber} opacity="0.85" />

      {/* Rótulos dos eixos */}
      <text x="330" y="66" fontSize="14" fill={navy} fontWeight="600">Yaw · vertical axis</text>
      <text x="392" y="186" fontSize="14" fill={navy} fontWeight="600">Pitch · lateral axis</text>
      <text x="196" y="300" fontSize="14" fill={navy} fontWeight="600">Roll · longitudinal axis</text>

      {/* Rótulos das superfícies */}
      <text x="428" y="86" fontSize="13" fill={amber} fontWeight="700">AILERON</text>
      <text x="66" y="196" fontSize="13" fill={amber} fontWeight="700">ELEVATOR</text>
      <text x="120" y="140" fontSize="13" fill={amber} fontWeight="700">RUDDER</text>
    </svg>
  );
}
