'use client';

// Ilustração ORIGINAL do Hangar 101 — REDESENHO (Brief V8-A, revisao-B
// §8.4): UM nível conceitual só — todos os ramais são BARRAS. O gerador
// chega à barra principal ATRAVÉS de regulação/contator (nunca direto); a
// bateria alimenta pelo seu caminho próprio (barra da bateria), de onde o
// caminho essencial pode ser rastreado; geração AC com seu bloco de
// regulação; símbolo de disjuntor reconhecível em série num ramal, como
// legenda de todos; linha de retorno à massa (estrutura) até o símbolo de
// terra. Sem valores nem classificações. Rótulos trilíngues via useLang.
import { useLang, type Lang } from '@/lib/i18n';

type L3 = Record<Lang, string>;

const LB = {
  generator: { en: 'GENERATOR', pt: 'GERADOR', es: 'GENERADOR', fr: 'GÉNÉRATEUR' },
  acGeneration: { en: 'AC GENERATION', pt: 'GERAÇÃO AC', es: 'GENERACIÓN AC', fr: 'GÉNÉRATION AC' },
  battery: { en: 'BATTERY', pt: 'BATERIA', es: 'BATERÍA', fr: 'BATTERIE' },
  batteryBus: { en: 'BATTERY BUS', pt: 'BARRA DA BATERIA', es: 'BARRA DE BATERÍA', fr: 'BARRE BATTERIE' },
  regulation: { en: 'REGULATION', pt: 'REGULAÇÃO', es: 'REGULACIÓN', fr: 'RÉGULATION' },
  contactor: { en: 'CONTACTOR', pt: 'CONTATOR', es: 'CONTACTOR', fr: 'CONTACTEUR' },
  mainBus: { en: 'MAIN BUS', pt: 'BARRA PRINCIPAL', es: 'BARRA PRINCIPAL', fr: 'BARRE PRINCIPALE' },
  avionicsBus: { en: 'AVIONICS BUS', pt: 'BARRA DE AVIÔNICA', es: 'BARRA DE AVIÓNICA', fr: 'BARRE AVIONIQUE' },
  nonEssentialBus: { en: 'NON-ESSENTIAL BUS', pt: 'BARRA NÃO ESSENCIAL', es: 'BARRA NO ESENCIAL', fr: 'BARRE NON ESSENTIELLE' },
  essentialBus: { en: 'ESSENTIAL BUS', pt: 'BARRA ESSENCIAL', es: 'BARRA ESENCIAL', fr: 'BARRE ESSENTIELLE' },
  breaker: {
    en: 'CIRCUIT BREAKER (TYPICAL — EVERY BRANCH PROTECTED)',
    pt: 'DISJUNTOR (TÍPICO — TODO RAMAL PROTEGIDO)',
    es: 'DISYUNTOR (TÍPICO — TODA RAMA PROTEGIDA)',
    fr: 'DISJONCTEUR (TYPE — CHAQUE BRANCHE PROTÉGÉE)',
  },
  groundReturn: {
    en: 'GROUND RETURN (AIRFRAME)',
    pt: 'RETORNO À MASSA (ESTRUTURA)',
    es: 'RETORNO A MASA (ESTRUCTURA)',
    fr: 'RETOUR À LA MASSE (CELLULE)',
  },
  caption: {
    en: 'Generation reaches the main bus through regulation and contactors, the battery feeds its own path — and every circuit returns to the airframe.',
    pt: 'A geração chega à barra principal por regulação e contatores, a bateria alimenta pelo seu caminho — e todo circuito retorna à estrutura.',
    es: 'La generación llega a la barra principal por regulación y contactores, la batería alimenta por su ruta — y todo circuito retorna a la estructura.',
    fr: 'La génération atteint la barre principale par la régulation et les contacteurs, la batterie alimente par son propre chemin — et chaque circuit retourne à la cellule.',
  },
  aria: {
    en: 'Diagram: DC electrical distribution, simplified — the generator and AC generation reach the main bus through regulation and contactor blocks, the battery feeds through the battery bus with the essential bus traceable from it, each sub-bus branch carries a circuit breaker, and a ground return line runs back to the airframe',
    pt: 'Diagrama: distribuição elétrica DC, simplificada — o gerador e a geração AC chegam à barra principal por blocos de regulação e contator, a bateria alimenta pela barra da bateria com a barra essencial rastreável a partir dela, cada ramal de sub-barra tem um disjuntor, e uma linha de retorno à massa volta à estrutura',
    es: 'Diagrama: distribución eléctrica DC, simplificada — el generador y la generación AC llegan a la barra principal por bloques de regulación y contactor, la batería alimenta por la barra de batería con la barra esencial trazable desde ella, cada rama de sub-barra lleva un disyuntor, y una línea de retorno a masa vuelve a la estructura',
    fr: 'Diagramme : distribution électrique DC, simplifiée — le générateur et la génération AC atteignent la barre principale par des blocs de régulation et de contacteur, la batterie alimente par la barre batterie, la barre essentielle pouvant être retracée depuis celle-ci, chaque branche de sous-barre porte un disjoncteur, et une ligne de retour à la masse revient à la cellule',
  },
} satisfies Record<string, L3>;

// Símbolo de disjuntor em série: contato aberto com lâmina inclinada —
// reconhecível, nunca um círculo simples.
function BreakerSymbol({ x, y, navy }: { x: number; y: number; navy: string }) {
  return (
    <g>
      <rect x={x - 13} y={y - 10} width="26" height="20" rx="3" fill="#ffffff" stroke={navy} strokeWidth="2" />
      <line x1={x - 9} y1={y + 5} x2={x + 7} y2={y - 6} stroke={navy} strokeWidth="2.2" />
      <circle cx={x - 9} cy={y + 5} r="2.4" fill={navy} />
      <circle cx={x + 9} cy={y + 5} r="2.4" fill={navy} />
    </g>
  );
}

export default function ElectricalDistributionDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = (r: L3) => r[lang];
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';

  const subBuses: { y: number; rec: L3 }[] = [
    { y: 66, rec: LB.avionicsBus },
    { y: 140, rec: LB.nonEssentialBus },
    { y: 214, rec: LB.essentialBus },
  ];

  return (
    <svg viewBox="0 0 640 400" className={className} role="img" aria-label={t(LB.aria)}>
      <defs>
        <marker id="edArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      <rect x="8" y="30" width="624" height="300" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* FONTES */}
      <rect x="30" y="62" width="128" height="46" rx="10" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <text x="94" y="90" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={navy}>
        {t(LB.generator)}
      </text>
      <rect x="30" y="140" width="128" height="46" rx="10" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <text x="94" y="168" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={navy}>
        {t(LB.acGeneration)}
      </text>
      <rect x="30" y="218" width="128" height="46" rx="10" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <text x="94" y="246" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={navy}>
        {t(LB.battery)}
      </text>

      {/* REGULAÇÃO / CONTATOR — nada entra direto na barra principal */}
      <rect x="192" y="62" width="104" height="46" rx="10" fill={steel} stroke={navy} strokeWidth="2.5" />
      <text x="244" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.regulation)}
      </text>
      <text x="244" y="97" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.contactor)}
      </text>
      <rect x="192" y="140" width="104" height="46" rx="10" fill={steel} stroke={navy} strokeWidth="2.5" />
      <text x="244" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.regulation)}
      </text>
      <text x="244" y="175" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.contactor)}
      </text>
      {/* Barra da bateria — caminho próprio da bateria */}
      <rect x="192" y="218" width="104" height="46" rx="10" fill={steel} stroke={navy} strokeWidth="2.5" />
      <text x="244" y="238" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.batteryBus).split(' ')[0]} {t(LB.batteryBus).split(' ')[1] ?? ''}
      </text>
      <text x="244" y="253" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.batteryBus).split(' ').slice(2).join(' ')}
      </text>

      <line x1="160" y1="85" x2="190" y2="85" stroke={amber} strokeWidth="3" markerEnd="url(#edArrow)" />
      <line x1="160" y1="163" x2="190" y2="163" stroke={amber} strokeWidth="3" markerEnd="url(#edArrow)" />
      <line x1="160" y1="241" x2="190" y2="241" stroke={amber} strokeWidth="3" markerEnd="url(#edArrow)" />

      {/* BARRA PRINCIPAL */}
      <rect x="330" y="56" width="24" height="196" rx="6" fill={steel} stroke={navy} strokeWidth="2.5" />
      <line x1="298" y1="85" x2="328" y2="85" stroke={amber} strokeWidth="3" markerEnd="url(#edArrow)" />
      <line x1="298" y1="163" x2="328" y2="163" stroke={amber} strokeWidth="3" markerEnd="url(#edArrow)" />
      <line x1="298" y1="241" x2="328" y2="241" stroke={amber} strokeWidth="3" markerEnd="url(#edArrow)" />
      <text x="342" y="272" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={navy}>
        {t(LB.mainBus)}
      </text>

      {/* RAMAIS — todos barras, todos com disjuntor em série */}
      {subBuses.map((b) => (
        <g key={b.rec.en}>
          <line x1="356" y1={b.y + 23} x2="452" y2={b.y + 23} stroke={amber} strokeWidth="3" markerEnd="url(#edArrow)" />
          <BreakerSymbol x={404} y={b.y + 23} navy={navy} />
          <rect x="456" y={b.y} width="158" height="46" rx="10" fill="#ffffff" stroke={navy} strokeWidth="2" />
          <text x="535" y={b.y + 28} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={navy}>
            {t(b.rec)}
          </text>
        </g>
      ))}

      {/* Caminho essencial rastreável desde a bateria (tracejado, por baixo) */}
      <path d="M 244 266 L 244 306 L 535 306 L 535 262" fill="none" stroke={amber} strokeWidth="2.4" strokeDasharray="6 4" />

      {/* RETORNO À MASSA — da barra principal à estrutura */}
      <line x1="342" y1="282" x2="342" y2="316" stroke={navy} strokeWidth="2.5" />
      <line x1="326" y1="316" x2="358" y2="316" stroke={navy} strokeWidth="2.5" />
      <line x1="331" y1="322" x2="353" y2="322" stroke={navy} strokeWidth="2.5" />
      <line x1="337" y1="328" x2="347" y2="328" stroke={navy} strokeWidth="2.5" />
      <text x="368" y="320" fontSize="11" fontWeight="700" fill={navy}>
        {t(LB.groundReturn)}
      </text>

      {/* Legenda do disjuntor */}
      <BreakerSymbol x={52} y={352} navy={navy} />
      <text x="74" y="357" fontSize="11" fontWeight="700" fill={navy}>
        {t(LB.breaker)}
      </text>

      <text x="320" y="382" textAnchor="middle" fontSize="12" fill="#64748b">
        {t(LB.caption)}
      </text>
    </svg>
  );
}
