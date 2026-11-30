// Ilustração ORIGINAL do Hangar 101 (desenhada pra Bússola, 30/nov/2026):
// arame de frenagem (safety wire) entre dois parafusos, instalado de forma
// a puxar cada parafuso no sentido do APERTO. Nenhum material de manual
// foi copiado — o desenho é nosso, no estilo esquemático dos diagramas
// de práticas padrão.
export default function SafetyWireDiagram({ className }: { className?: string }) {
  const navy = '#0d213f';
  const wire = '#d97706';
  return (
    <svg
      viewBox="0 0 640 320"
      className={className}
      role="img"
      aria-label="Diagram: safety wire installed between two bolts, pulling each bolt toward tightening"
    >
      <defs>
        <marker
          id="cpArrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={navy} />
        </marker>
      </defs>

      {/* Placa de montagem */}
      <rect x="40" y="60" width="560" height="200" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* Setas de aperto (sentido horário) sobre cada parafuso */}
      <path d="M 158 84 A 62 62 0 1 1 242 84" fill="none" stroke={navy} strokeWidth="3" markerEnd="url(#cpArrow)" />
      <path d="M 398 84 A 62 62 0 1 1 482 84" fill="none" stroke={navy} strokeWidth="3" markerEnd="url(#cpArrow)" />

      {/* Parafuso A */}
      <polygon
        points="255,150 227.5,197.6 172.5,197.6 145,150 172.5,102.4 227.5,102.4"
        fill="#ffffff"
        stroke={navy}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="200" cy="150" r="22" fill="#eef1f5" stroke={navy} strokeWidth="3" />

      {/* Parafuso B */}
      <polygon
        points="495,150 467.5,197.6 412.5,197.6 385,150 412.5,102.4 467.5,102.4"
        fill="#ffffff"
        stroke={navy}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="440" cy="150" r="22" fill="#eef1f5" stroke={navy} strokeWidth="3" />

      {/* Arame: ponta ancorada (laço) → furo do parafuso A */}
      <path
        d="M 118 150 L 131 141 L 144 152"
        fill="none"
        stroke={wire}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="106" cy="150" r="9" fill="none" stroke={wire} strokeWidth="4" />

      {/* Arame torcido entre os dois parafusos (o torcido puxa pro aperto) */}
      <path
        d="M 252 150 L 265 140 L 278 160 L 291 140 L 304 160 L 317 140 L 330 160 L 343 140 L 356 160 L 369 140 L 388 150"
        fill="none"
        stroke={wire}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Rabicho (pigtail) depois do parafuso B, dobrado pra dentro */}
      <path
        d="M 492 150 L 505 140 L 518 160 L 531 140 L 544 158 C 556 168, 566 160, 562 148"
        fill="none"
        stroke={wire}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Furos do arame nas cabeças */}
      <circle cx="250" cy="150" r="5" fill={wire} />
      <circle cx="390" cy="150" r="5" fill={wire} />
      <circle cx="490" cy="150" r="5" fill={wire} />

      {/* Rótulos */}
      <text x="200" y="238" textAnchor="middle" fontSize="15" fontWeight="600" fill={navy}>
        Bolt A
      </text>
      <text x="440" y="238" textAnchor="middle" fontSize="15" fontWeight="600" fill={navy}>
        Bolt B
      </text>
      <text x="320" y="112" textAnchor="middle" fontSize="14" fontWeight="600" fill={wire}>
        Safety wire
      </text>
      <text x="320" y="292" textAnchor="middle" fontSize="13" fill="#64748b">
        The wire pulls both bolts toward tightening — never toward loosening.
      </text>
    </svg>
  );
}
