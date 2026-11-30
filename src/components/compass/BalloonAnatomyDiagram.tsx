// Ilustração ORIGINAL do Hangar 101 (desenhada pra Bússola, 30/nov/2026):
// a anatomia de um balão de ar quente — envelope com topo de paraquedas,
// painel de rasgo (rip panel) e fitas de carga (load tapes), a boca com
// scoop, o queimador e os cilindros de propano, e o cesto de vime.
// É o conceito central do assunto Balloons: o banco testa a máquina
// parte por parte (10 das 40 questões são componentes e sistemas), e
// quem nunca trabalhou com balão precisa primeiro VER onde cada parte
// mora. Nenhum material de manual foi copiado.
export default function BalloonAnatomyDiagram({ className }: { className?: string }) {
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';
  const leader = '#94a3b8';

  const labels = [
    { y: 66, label: 'PARACHUTE TOP', tx: 282, ty: 62 },
    { y: 110, label: 'ENVELOPE', tx: 372, ty: 128 },
    { y: 154, label: 'LOAD TAPES', tx: 330, ty: 178 },
    { y: 198, label: 'RIP PANEL', tx: 340, ty: 224 },
    { y: 242, label: 'SCOOP (MOUTH)', tx: 306, ty: 272 },
    { y: 282, label: 'BURNER', tx: 274, ty: 299 },
    { y: 322, label: 'PROPANE TANKS', tx: 272, ty: 336 },
    { y: 356, label: 'WICKER BASKET', tx: 296, ty: 344 },
  ];

  return (
    <svg
      viewBox="0 0 640 400"
      className={className}
      role="img"
      aria-label="Diagram: anatomy of a hot air balloon — the envelope with its parachute top at the crown, the rip panel and the load tapes, the scoop at the mouth, the burner and the propane tanks, and the wicker basket below"
    >
      <rect x="8" y="8" width="624" height="384" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* ENVELOPE */}
      <path
        d="M255,52 C330,52 382,100 380,158 C378,208 322,238 294,262 L216,262 C188,238 132,208 130,158 C128,100 180,52 255,52 Z"
        fill="#ffffff"
        stroke={navy}
        strokeWidth="2.5"
      />

      {/* FITAS DE CARGA (load tapes) — o esqueleto do envelope */}
      <path d="M196,66 C168,120 166,190 208,256" fill="none" stroke={navy} strokeWidth="2" opacity="0.5" />
      <path d="M255,86 L255,262" fill="none" stroke={navy} strokeWidth="2" opacity="0.5" />
      <path d="M314,66 C342,120 344,190 302,256" fill="none" stroke={navy} strokeWidth="2" opacity="0.5" />

      {/* PAINEL DE RASGO (rip panel) — linha tracejada da coroa à lateral */}
      <path
        d="M294,64 C332,108 346,168 340,234"
        fill="none"
        stroke={amber}
        strokeWidth="2.5"
        strokeDasharray="7 5"
      />

      {/* TOPO DE PARAQUEDAS (parachute top) — a tampa da coroa */}
      <path
        d="M212,78 Q255,42 298,78 L298,88 Q255,60 212,88 Z"
        fill={steel}
        stroke={amber}
        strokeWidth="2.5"
      />

      {/* BOCA COM SCOOP */}
      <path d="M208,262 L302,262 L314,282 L196,282 Z" fill={steel} stroke={navy} strokeWidth="2.5" />

      {/* CHAMA DO QUEIMADOR */}
      <path d="M255,266 C263,277 263,288 255,293 C247,288 247,277 255,266 Z" fill={amber} />

      {/* LINHAS DE SUSPENSÃO */}
      <line x1="206" y1="282" x2="220" y2="318" stroke={navy} strokeWidth="2" />
      <line x1="304" y1="282" x2="290" y2="318" stroke={navy} strokeWidth="2" />
      <line x1="238" y1="306" x2="226" y2="318" stroke={navy} strokeWidth="2" />
      <line x1="272" y1="306" x2="284" y2="318" stroke={navy} strokeWidth="2" />

      {/* QUEIMADOR */}
      <rect x="238" y="293" width="34" height="13" rx="3" fill={navy} />

      {/* CESTO DE VIME com trama */}
      <rect x="212" y="318" width="86" height="38" rx="5" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <line x1="212" y1="330" x2="298" y2="330" stroke="#d7dee8" strokeWidth="2" />
      <line x1="212" y1="343" x2="298" y2="343" stroke="#d7dee8" strokeWidth="2" />

      {/* CILINDROS DE PROPANO dentro do cesto */}
      <rect x="224" y="323" width="16" height="29" rx="6" fill={steel} stroke={navy} strokeWidth="2" />
      <rect x="262" y="323" width="16" height="29" rx="6" fill={steel} stroke={navy} strokeWidth="2" />
      <line x1="240" y1="337" x2="262" y2="337" stroke={navy} strokeWidth="2" opacity="0.5" />

      {/* RÓTULOS com linhas-guia */}
      {labels.map((l) => (
        <g key={l.label}>
          <line x1={l.tx} y1={l.ty} x2="428" y2={l.y} stroke={leader} strokeWidth="1.5" />
          <circle cx={l.tx} cy={l.ty} r="3" fill={amber} />
          <text x="438" y={l.y + 4} fontSize="12" fontWeight="700" fill={navy}>
            {l.label}
          </text>
        </g>
      ))}

      <text x="320" y="382" textAnchor="middle" fontSize="13" fill="#64748b">
        No engine and no wings — heat, fabric and tapes carry everything.
      </text>
    </svg>
  );
}
