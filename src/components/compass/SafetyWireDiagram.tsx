'use client';

// Ilustração ORIGINAL do Hangar 101 — REDESENHADA (VB-SP-1 + VB-SP-2):
// arame de frenagem entre dois parafusos, caminho ÚNICO e rastreável:
// (1) pelo furo da cabeça do parafuso A e laço BAIXO em volta da cabeça,
// (2) par torcido de furo a furo (deslocado dos centros), (3) laço em
// volta do parafuso B e rabicho (pigtail) de 3–6 torções dobrado pra trás.
// O arame PUXA cada parafuso no sentido do APERTO (horário, rosca direita).
// Painel 2: a instalação ERRADA — o arame puxa no sentido do afrouxamento.
// Validado contra FAA-H-8083-30B Cap. 7 (regras de frenagem recuperadas
// pelo Auditor-A). NENHUMA marcação de cabeça de parafuso é desenhada:
// os símbolos do VB-SP-3 só podem ser copiados da figura oficial; sem
// verificação, omitem-se em vez de inventar.
import { useLang } from '@/lib/i18n';

const L = {
  en: {
    aria: 'Diagram with two panels: correct safety wire installation between two bolts — wire through the first bolt hole, looped low around its head, twisted pair hole to hole, loop around the second bolt and a pigtail bent back, pulling each bolt toward tightening — and the wrong installation, where the wire pulls toward loosening',
    boltA: 'Bolt A',
    boltB: 'Bolt B',
    wire: 'Safety wire',
    tighten: 'tighten (clockwise, RH thread)',
    loosen: 'loosen (counter-clockwise)',
    correct: '✓ CORRECT — the wire pulls toward tightening',
    wrong: '✗ WRONG — the wire pulls toward loosening',
    step1: '1 · Through the hole, loop low around the head',
    step2: '2 · Twisted pair, hole to hole',
    step3: '3 · Loop, pigtail bent back',
  },
  pt: {
    aria: 'Diagrama com dois painéis: instalação correta do arame de frenagem entre dois parafusos — arame pelo furo do primeiro parafuso, laço baixo em volta da cabeça, par torcido de furo a furo, laço no segundo parafuso e ponta dobrada para trás, puxando cada parafuso no sentido do aperto — e a instalação errada, em que o arame puxa no sentido do afrouxamento',
    boltA: 'Parafuso A',
    boltB: 'Parafuso B',
    wire: 'Arame de frenagem',
    tighten: 'apertar (sentido horário, rosca direita)',
    loosen: 'afrouxar (sentido anti-horário)',
    correct: '✓ CORRETO — o arame puxa no sentido do aperto',
    wrong: '✗ ERRADO — o arame puxa no sentido do afrouxamento',
    step1: '1 · Pelo furo, laço baixo em volta da cabeça',
    step2: '2 · Par torcido, de furo a furo',
    step3: '3 · Laço, ponta (pigtail) dobrada para trás',
  },
  es: {
    aria: 'Diagrama con dos paneles: instalación correcta del alambre de frenado entre dos pernos — alambre por el orificio del primer perno, lazo bajo alrededor de su cabeza, par retorcido de orificio a orificio, lazo en el segundo perno y coleta doblada hacia atrás, tirando de cada perno hacia el apriete — y la instalación incorrecta, en la que el alambre tira hacia el aflojamiento',
    boltA: 'Perno A',
    boltB: 'Perno B',
    wire: 'Alambre de frenado',
    tighten: 'apretar (sentido horario, rosca derecha)',
    loosen: 'aflojar (sentido antihorario)',
    correct: '✓ CORRECTO — el alambre tira hacia el apriete',
    wrong: '✗ INCORRECTO — el alambre tira hacia el aflojamiento',
    step1: '1 · Por el orificio, lazo bajo alrededor de la cabeza',
    step2: '2 · Par retorcido, de orificio a orificio',
    step3: '3 · Lazo, coleta (pigtail) doblada hacia atrás',
  },
  fr: {
    aria: 'Diagramme en deux panneaux : installation correcte du fil de freinage entre deux boulons — fil par le trou du premier boulon, boucle basse autour de sa tête, paire torsadée de trou à trou, boucle sur le second boulon et extrémité (pigtail) repliée vers l’arrière, tirant chaque boulon vers le serrage — et l’installation incorrecte, où le fil tire vers le desserrage',
    boltA: 'Boulon A',
    boltB: 'Boulon B',
    wire: 'Fil de freinage',
    tighten: 'serrer (sens horaire, filetage à droite)',
    loosen: 'desserrer (sens antihoraire)',
    correct: '✓ CORRECT — le fil tire vers le serrage',
    wrong: '✗ INCORRECT — le fil tire vers le desserrage',
    step1: '1 · Par le trou, boucle basse autour de la tête',
    step2: '2 · Paire torsadée, de trou à trou',
    step3: '3 · Boucle, extrémité (pigtail) repliée vers l’arrière',
  },
} as const;

export default function SafetyWireDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = L[lang];
  const navy = '#0d213f';
  const wire = '#d97706';
  const red = '#dc2626';
  const hex = (cx: number, cy: number) =>
    [0, 60, 120, 180, 240, 300]
      .map((a) => {
        const r = (Math.PI / 180) * a;
        return `${(cx + 52 * Math.cos(r)).toFixed(1)},${(cy + 52 * Math.sin(r)).toFixed(1)}`;
      })
      .join(' ');

  // Um painel: dois parafusos; `wrong` inverte o lado do arame (puxa pra soltar).
  const Panel = ({ top, wrongPanel }: { top: number; wrongPanel: boolean }) => {
    const cy = top + 92; // centro dos parafusos
    const ax = 168;
    const bx = 428;
    const c = wrongPanel ? red : wire;
    // Furos: A no lado direito da cabeça, B no lado esquerdo — deslocados do centro.
    const holeAy = wrongPanel ? cy + 16 : cy - 16;
    const holeBy = wrongPanel ? cy + 16 : cy - 16;
    const loopDir = wrongPanel ? -1 : 1; // laço baixo (certo) × laço alto (errado)
    return (
      <g>
        <rect x="24" y={top} width="592" height="268" rx="14" fill="#ffffff" stroke={wrongPanel ? red : '#d7dee8'} strokeWidth="2" />
        <text x="40" y={top + 28} fontSize="14.5" fontWeight="700" fill={wrongPanel ? red : navy}>
          {wrongPanel ? t.wrong : t.correct}
        </text>

        {/* Placa */}
        <rect x="52" y={cy - 62} width="500" height="124" rx="10" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="1.5" />

        {/* Arcos curtos de rotação sobre cada parafuso (~90°, nunca ~270°) */}
        {[ax, bx].map((cx) => (
          <path
            key={cx}
            d={
              wrongPanel
                ? `M ${cx + 30} ${cy - 58} A 66 66 0 0 0 ${cx - 30} ${cy - 58}`
                : `M ${cx - 30} ${cy - 58} A 66 66 0 0 1 ${cx + 30} ${cy - 58}`
            }
            fill="none"
            stroke={wrongPanel ? red : navy}
            strokeWidth="2.5"
            markerEnd={`url(#${wrongPanel ? 'swArrowR' : 'swArrow'})`}
          />
        ))}
        <text x={ax} y={cy - 76} textAnchor="middle" fontSize="10.5" fill={wrongPanel ? red : navy}>
          {wrongPanel ? t.loosen : t.tighten}
        </text>
        <text x={bx} y={cy - 76} textAnchor="middle" fontSize="10.5" fill={wrongPanel ? red : navy}>
          {wrongPanel ? t.loosen : t.tighten}
        </text>

        {/* Cabeças dos parafusos */}
        {[ax, bx].map((cx) => (
          <g key={cx}>
            <polygon points={hex(cx, cy)} fill="#ffffff" stroke={navy} strokeWidth="3" strokeLinejoin="round" />
            <circle cx={cx} cy={cy} r="20" fill="#eef1f5" stroke={navy} strokeWidth="2.5" />
          </g>
        ))}

        {/* LAÇO em volta da cabeça de A — assentado BAIXO (certo) / alto (errado) */}
        <path
          d={`M ${ax + 46} ${holeAy} C ${ax + 62} ${cy + loopDir * 34}, ${ax + 40} ${cy + loopDir * 58}, ${ax} ${cy + loopDir * 58} C ${ax - 40} ${cy + loopDir * 58}, ${ax - 58} ${cy + loopDir * 30}, ${ax - 50} ${holeAy}`}
          fill="none"
          stroke={c}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* LAÇO em volta da cabeça de B */}
        <path
          d={`M ${bx - 46} ${holeBy} C ${bx - 62} ${cy + loopDir * 34}, ${bx - 40} ${cy + loopDir * 58}, ${bx} ${cy + loopDir * 58} C ${bx + 40} ${cy + loopDir * 58}, ${bx + 58} ${cy + loopDir * 30}, ${bx + 50} ${holeBy}`}
          fill="none"
          stroke={c}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* PAR TORCIDO de furo a furo — deslocado dos centros, nunca por eles */}
        <path
          d={`M ${ax + 50} ${holeAy} L ${ax + 66} ${holeAy - 9} L ${ax + 84} ${holeAy + 9} L ${ax + 102} ${holeAy - 9} L ${ax + 120} ${holeAy + 9} L ${ax + 138} ${holeAy - 9} L ${ax + 156} ${holeAy + 9} L ${bx - 156} ${holeBy - 9} L ${bx - 138} ${holeBy + 9} L ${bx - 120} ${holeBy - 9} L ${bx - 102} ${holeBy + 9} L ${bx - 84} ${holeBy - 9} L ${bx - 66} ${holeBy + 9} L ${bx - 50} ${holeBy}`}
          fill="none"
          stroke={c}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Setas de tração AO LONGO do arame */}
        <path d={`M ${ax + 96} ${holeAy - 20} L ${ax + 128} ${holeAy - 20}`} stroke={c} strokeWidth="2.5" markerEnd={`url(#${wrongPanel ? 'swArrowR' : 'swArrowW'})`} />
        <path d={`M ${bx - 128} ${holeBy - 20} L ${bx - 96} ${holeBy - 20}`} stroke={c} strokeWidth="2.5" markerEnd={`url(#${wrongPanel ? 'swArrowR' : 'swArrowW'})`} />

        {/* RABICHO (pigtail): 3–6 torções depois de B, dobrado pra trás/por baixo */}
        <path
          d={`M ${bx + 50} ${holeBy} L ${bx + 64} ${holeBy - 9} L ${bx + 78} ${holeBy + 9} L ${bx + 92} ${holeBy - 9} L ${bx + 106} ${holeBy + 6} C ${bx + 118} ${holeBy + 18}, ${bx + 104} ${holeBy + 26}, ${bx + 94} ${holeBy + 18}`}
          fill="none"
          stroke={c}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Furos */}
        <circle cx={ax + 48} cy={holeAy} r="5.5" fill={c} />
        <circle cx={bx - 48} cy={holeBy} r="5.5" fill={c} />
        <circle cx={bx + 48} cy={holeBy} r="5.5" fill={c} />

        {/* Marcadores numerados do caminho (só no painel correto) */}
        {!wrongPanel && (
          <g fontSize="11" fontWeight="700" fill="#ffffff" textAnchor="middle">
            <circle cx={ax + 48} cy={holeAy - 22} r="10" fill={navy} />
            <text x={ax + 48} y={holeAy - 18}>1</text>
            <circle cx={320} cy={holeAy - 22} r="10" fill={navy} />
            <text x={320} y={holeAy - 18}>2</text>
            <circle cx={bx + 72} cy={holeBy - 22} r="10" fill={navy} />
            <text x={bx + 72} y={holeBy - 18}>3</text>
          </g>
        )}
        {wrongPanel && (
          <text x={bx + 78} y={holeBy - 16} fontSize="22" fontWeight="800" fill={red} textAnchor="middle">
            ✗
          </text>
        )}

        {/* Rótulos */}
        <text x={ax} y={top + 216} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={navy}>
          {t.boltA}
        </text>
        <text x={bx} y={top + 216} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={navy}>
          {t.boltB}
        </text>
        <text x={320} y={top + 216} textAnchor="middle" fontSize="13" fontWeight="700" fill={c}>
          {t.wire}
        </text>
        {!wrongPanel && (
          <g fontSize="11.5" fill="#475569">
            <text x="40" y={top + 236}>{t.step1}</text>
            <text x="336" y={top + 236}>{t.step2}</text>
            <text x="40" y={top + 254}>{t.step3}</text>
          </g>
        )}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 640 600" className={className} role="img" aria-label={t.aria}>
      <defs>
        <marker id="swArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={navy} />
        </marker>
        <marker id="swArrowW" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={wire} />
        </marker>
        <marker id="swArrowR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={red} />
        </marker>
      </defs>

      <rect x="8" y="8" width="624" height="584" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />
      <Panel top={20} wrongPanel={false} />
      <Panel top={304} wrongPanel />
    </svg>
  );
}
