// Ilustração ORIGINAL do Hangar 101 (desenhada pra Bússola, 30/nov/2026):
// a hierarquia de três níveis do sistema regulatório canadense —
// Aeronautics Act → CARs → Standards — com a divisão de trabalho que é
// a ideia central do assunto CARs: o regulamento diz O QUE e QUEM; o
// padrão diz COMO, e obriga igual. Nenhum material oficial foi copiado.
export default function CarsHierarchyDiagram({ className }: { className?: string }) {
  const navy = '#0d213f';
  const amber = '#d97706';

  return (
    <svg
      viewBox="0 0 640 300"
      className={className}
      role="img"
      aria-label="Diagram: the three levels of the Canadian regulatory system — the Aeronautics Act creates the power, the Canadian Aviation Regulations state what must be done and who is responsible, and the Standards state how compliance is achieved and are equally mandatory"
    >
      <defs>
        <marker
          id="chArrow"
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

      <rect x="20" y="20" width="600" height="260" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* Nível 1 — a lei (estatuto) */}
      <rect x="195" y="42" width="250" height="46" rx="10" fill={navy} />
      <text x="320" y="63" fontSize="15" fill="#ffffff" fontWeight="700" textAnchor="middle">
        AERONAUTICS ACT
      </text>
      <text x="320" y="79" fontSize="10.5" fill="#cbd5e1" textAnchor="middle">
        the statute — creates the power to regulate
      </text>

      <line x1="320" y1="88" x2="320" y2="106" stroke={amber} strokeWidth="3" markerEnd="url(#chArrow)" />

      {/* Nível 2 — os regulamentos */}
      <rect x="110" y="108" width="420" height="54" rx="10" fill="#ffffff" stroke={navy} strokeWidth="3" />
      <text x="320" y="132" fontSize="14.5" fill={navy} fontWeight="700" textAnchor="middle">
        CANADIAN AVIATION REGULATIONS (CARs)
      </text>
      <text x="320" y="151" fontSize="11" fill="#64748b" textAnchor="middle">
        the regulations — WHAT must be done · WHO is responsible
      </text>

      <line x1="320" y1="162" x2="320" y2="180" stroke={amber} strokeWidth="3" markerEnd="url(#chArrow)" />

      {/* Nível 3 — os padrões */}
      <rect x="110" y="182" width="420" height="54" rx="10" fill="#fef3c7" stroke={amber} strokeWidth="2.5" />
      <text x="320" y="206" fontSize="15" fill={navy} fontWeight="700" textAnchor="middle">
        STANDARDS
      </text>
      <text x="320" y="225" fontSize="11" fill="#92400e" textAnchor="middle">
        the method — HOW compliance is achieved · equally mandatory
      </text>

      <text x="320" y="264" fontSize="11.5" fill={navy} textAnchor="middle" fontStyle="italic">
        Incorporated by reference: a standard named in a regulation has the force of law.
      </text>
    </svg>
  );
}
