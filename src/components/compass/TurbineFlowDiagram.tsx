'use client';

// Ilustração ORIGINAL do Hangar 101 — NOVA (VB-PP-2, decisão do dono 7):
// fluxo interno contínuo do motor a turbina, da esquerda pra direita —
// admissão → compressor → combustão → turbina → escapamento — como cinco
// zonas ligadas sobre UMA linha de eixo; o eixo é contínuo através do
// compressor e da turbina ("eixo comum / spool: a turbina aciona o
// compressor"), com seta curva de rotação. Sem valores de temperatura ou
// pressão, sem modelo de motor, sem contagem de pás apresentada como real.
// Validado contra a prosa aprovada do guia e FAA-H-8083-32B.
import { useLang } from '@/lib/i18n';

const L = {
  en: {
    aria: 'Diagram: the internal flow of a turbine engine from left to right — intake, compressor, combustion section, turbine and exhaust — over one continuous shaft, the spool, showing that the turbine drives the compressor',
    zones: ['Intake', 'Compressor', 'Combustion section', 'Turbine', 'Exhaust'],
    notes: ['', 'air squeezed', 'fuel burns — energy added', 'turbine takes part of the energy', 'the rest becomes thrust or shaft power'],
    shaft: 'Common shaft (spool): the turbine drives the compressor',
    airIn: 'air in',
    airOut: 'exhaust out',
  },
  pt: {
    aria: 'Diagrama: o fluxo interno do motor a turbina da esquerda para a direita — admissão, compressor, seção de combustão, turbina e escapamento — sobre um único eixo contínuo, o spool, mostrando que a turbina aciona o compressor',
    zones: ['Admissão', 'Compressor', 'Seção de combustão', 'Turbina', 'Escapamento'],
    notes: ['', 'ar comprimido', 'combustível queima — energia adicionada', 'a turbina retira parte da energia', 'o restante vira empuxo ou potência de eixo'],
    shaft: 'Eixo comum (spool): a turbina aciona o compressor',
    airIn: 'ar entra',
    airOut: 'gases saem',
  },
  es: {
    aria: 'Diagrama: el flujo interno del motor de turbina de izquierda a derecha — admisión, compresor, sección de combustión, turbina y escape — sobre un único eje continuo, el spool, mostrando que la turbina acciona el compresor',
    zones: ['Admisión', 'Compresor', 'Sección de combustión', 'Turbina', 'Escape'],
    notes: ['', 'aire comprimido', 'el combustible se quema — energía añadida', 'la turbina toma parte de la energía', 'el resto se convierte en empuje o potencia de eje'],
    shaft: 'Eje común (spool): la turbina acciona el compresor',
    airIn: 'entra aire',
    airOut: 'salen los gases',
  },
  fr: {
    aria: 'Diagramme : l’écoulement interne d’un moteur à turbine de gauche à droite — admission, compresseur, section de combustion, turbine et échappement — sur un seul arbre continu, le spool, montrant que la turbine entraîne le compresseur',
    zones: ['Admission', 'Compresseur', 'Section de combustion', 'Turbine', 'Échappement'],
    notes: ['', 'air comprimé', 'le carburant brûle — énergie ajoutée', 'la turbine prélève une partie de l’énergie', 'le reste devient poussée ou puissance d’arbre'],
    shaft: 'Arbre commun (spool) : la turbine entraîne le compresseur',
    airIn: 'entrée d’air',
    airOut: 'sortie des gaz',
  },
} as const;

export default function TurbineFlowDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = L[lang];
  const navy = '#0d213f';
  const amber = '#d97706';
  const cy = 150;
  // Zonas: [início, fim, centro do rótulo]
  const zones = [
    { x1: 70, x2: 150 },
    { x1: 150, x2: 262 },
    { x1: 262, x2: 366 },
    { x1: 366, x2: 472 },
    { x1: 472, x2: 578 },
  ];

  return (
    <svg viewBox="0 0 640 308" className={className} role="img" aria-label={t.aria}>
      <defs>
        <marker id="tfArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
        <marker id="tfArrowN" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={navy} />
        </marker>
      </defs>

      <rect x="16" y="16" width="608" height="276" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* Carcaça / tubo do motor */}
      <path
        d="M 70 108 L 262 100 L 366 104 L 472 110 L 578 128 L 578 172 L 472 190 L 366 196 L 262 200 L 70 192 Z"
        fill="#ffffff"
        stroke={navy}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Divisórias das zonas */}
      {zones.slice(1).map((z) => (
        <line key={z.x1} x1={z.x1} y1="102" x2={z.x1} y2="198" stroke="#d7dee8" strokeWidth="2" />
      ))}

      {/* Pás esquemáticas — compressor (muitas, finas) e turbina (maiores) */}
      {[168, 188, 208, 228, 246].map((x) => (
        <line key={x} x1={x} y1="112" x2={x - 8} y2="188" stroke={navy} strokeWidth="2.5" />
      ))}
      {[384, 408, 432, 454].map((x) => (
        <line key={x} x1={x} y1="114" x2={x - 10} y2="186" stroke={navy} strokeWidth="3.5" />
      ))}
      {/* Chama esquemática na combustão */}
      <path d="M 288 168 L 306 132 L 318 156 L 330 128 L 344 168 Z" fill={amber} opacity="0.85" stroke={amber} strokeWidth="1.5" strokeLinejoin="round" />

      {/* EIXO CONTÍNUO — compressor e turbina no mesmo spool */}
      <line x1="62" y1={cy} x2="586" y2={cy} stroke={navy} strokeWidth="6" strokeLinecap="round" />
      <circle cx="206" cy={cy} r="11" fill="#eef1f5" stroke={navy} strokeWidth="2.5" />
      <circle cx="419" cy={cy} r="11" fill="#eef1f5" stroke={navy} strokeWidth="2.5" />

      {/* Seta curva de rotação sobre o eixo (na turbina) */}
      <path d="M 396 118 A 34 34 0 1 1 442 118" fill="none" stroke={amber} strokeWidth="3" markerEnd="url(#tfArrow)" />

      {/* Setas de fluxo de ar */}
      <line x1="30" y1={cy - 26} x2="62" y2={cy - 26} stroke={amber} strokeWidth="3" markerEnd="url(#tfArrow)" />
      <line x1="586" y1={cy - 26} x2="612" y2={cy - 26} stroke={amber} strokeWidth="3" markerEnd="url(#tfArrow)" />
      {[110, 206, 314, 419, 520].map((x) => (
        <line key={x} x1={x - 12} y1={cy - 30} x2={x + 12} y2={cy - 30} stroke={amber} strokeWidth="2.5" markerEnd="url(#tfArrow)" />
      ))}
      <text x="30" y={cy - 36} fontSize="10.5" fill={amber} fontWeight="600">{t.airIn}</text>
      <text x="612" y={cy - 36} fontSize="10.5" fill={amber} fontWeight="600" textAnchor="end">{t.airOut}</text>

      {/* Rótulos das zonas (acima, com guia) */}
      {zones.map((z, i) => {
        const cxz = (z.x1 + z.x2) / 2;
        return (
          <g key={i}>
            <line x1={cxz} y1="98" x2={cxz} y2="76" stroke={navy} strokeWidth="1.5" />
            <text x={cxz} y="66" fontSize="12" fontWeight="700" fill={navy} textAnchor="middle">
              {t.zones[i]}
            </text>
            {t.notes[i] && (
              <text x={cxz} y={i % 2 === 0 ? 226 : 244} fontSize="10" fill="#64748b" textAnchor="middle">
                {t.notes[i]}
              </text>
            )}
          </g>
        );
      })}

      {/* Rótulo do eixo — guia pela zona da admissão, sem cruzar as notas */}
      <line x1="150" y1="158" x2="150" y2="258" stroke={navy} strokeWidth="1.5" />
      <text x="162" y="266" fontSize="12.5" fontWeight="700" fill={navy}>
        {t.shaft}
      </text>
    </svg>
  );
}
