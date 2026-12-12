'use client';

// Ilustração ORIGINAL do Hangar 101 — NOVO visual (Brief V6-B, revisao-B
// §6.4; decisão do dono 11): o caminho de carga numa estrutura
// semimonocoque. Cargas distribuídas do ar entram pelo revestimento e são
// coletadas por reforçadores longitudinais (stringers), cavernas (frames)
// e longarinas (spars); a carga concentrada entra DIRETO pela ferragem de
// fixação, sem passar pelo revestimento. Validado contra o texto do guia
// §6.1 ¶1 e FAA-H-8083-31B. Rótulos trilíngues via useLang.
import { useLang, type Lang } from '@/lib/i18n';

type L3 = Record<Lang, string>;

const LB = {
  skin: { en: 'SKIN', pt: 'REVESTIMENTO', es: 'REVESTIMIENTO', fr: 'REVÊTEMENT' },
  skinSub: { en: '', pt: '(SKIN)', es: '(SKIN)', fr: '(SKIN)' },
  stringer: { en: 'STRINGER', pt: 'REFORÇADOR LONGITUDINAL', es: 'LARGUERILLO', fr: 'LISSE' },
  stringerSub: { en: '', pt: '(STRINGER)', es: '(STRINGER)', fr: '(STRINGER)' },
  frame: { en: 'FRAME', pt: 'CAVERNA', es: 'CUADERNA', fr: 'CADRE' },
  frameSub: { en: '', pt: '(FRAME)', es: '(FRAME)', fr: '(FRAME)' },
  spar: { en: 'SPAR', pt: 'LONGARINA', es: 'LARGUERO', fr: 'LONGERON' },
  sparSub: { en: '', pt: '(SPAR)', es: '(SPAR)', fr: '(SPAR)' },
  loadPath: { en: 'LOAD PATH', pt: 'CAMINHO DE CARGA', es: 'RUTA DE CARGA', fr: 'CHEMIN DE CHARGE' },
  loadPathSub: { en: '', pt: '', es: '', fr: '' },
  concentrated: {
    en: 'CONCENTRATED LOAD',
    pt: 'CARGA CONCENTRADA',
    es: 'CARGA CONCENTRADA',
    fr: 'CHARGE CONCENTRÉE',
  },
  concentratedSub: {
    en: '(AT FITTING)',
    pt: '(NA FERRAGEM DE FIXAÇÃO)',
    es: '(EN EL HERRAJE)',
    fr: '(À LA FERRURE)',
  },
  airLoad: { en: 'AIR LOAD', pt: 'CARGA DO AR', es: 'CARGA DEL AIRE', fr: 'CHARGE D’AIR' },
  caption: {
    en: 'Distributed loads travel skin → stringers → frames and spars. Concentrated loads enter at their fittings, not through the skin.',
    pt: 'Cargas distribuídas viajam revestimento → reforçadores → cavernas e longarinas. Cargas concentradas entram pelas ferragens, não pelo revestimento.',
    es: 'Las cargas distribuidas viajan revestimiento → larguerillos → cuadernas y largueros. Las cargas concentradas entran por sus herrajes, no por el revestimiento.',
    fr: 'Les charges réparties voyagent revêtement → lisses → cadres et longerons. Les charges concentrées entrent par leurs ferrures, pas par le revêtement.',
  },
  aria: {
    en: 'Diagram: load path in a semi-monocoque fuselage — distributed air-load arrows strike the skin and flow along stringers into frames and a spar, while one concentrated load arrow enters directly at a gear fitting, bypassing the skin',
    pt: 'Diagrama: caminho de carga numa fuselagem semimonocoque — setas de carga distribuída do ar atingem o revestimento e fluem pelos reforçadores longitudinais até cavernas e uma longarina, enquanto uma carga concentrada entra direto numa ferragem do trem, sem passar pelo revestimento',
    es: 'Diagrama: ruta de carga en un fuselaje semimonocasco — flechas de carga distribuida del aire golpean el revestimiento y fluyen por los larguerillos hasta las cuadernas y un larguero, mientras una carga concentrada entra directo en un herraje del tren, sin pasar por el revestimiento',
    fr: 'Diagramme : chemin de charge dans un fuselage semi-monocoque — des flèches de charge d’air répartie frappent le revêtement et circulent le long des lisses jusqu’aux cadres et à un longeron, tandis qu’une charge concentrée entre directement à une ferrure de train, sans passer par le revêtement',
  },
} satisfies Record<string, L3>;

export default function LoadPathDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = (r: L3) => r[lang];
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';
  const leader = '#94a3b8';

  const labels: { rec: L3; sub: L3; tx: number; ty: number; y: number }[] = [
    { rec: LB.skin, sub: LB.skinSub, tx: 200, ty: 96, y: 78 },
    { rec: LB.stringer, sub: LB.stringerSub, tx: 250, ty: 138, y: 112 },
    { rec: LB.frame, sub: LB.frameSub, tx: 150, ty: 180, y: 146 },
    { rec: LB.spar, sub: LB.sparSub, tx: 368, ty: 180, y: 180 },
    { rec: LB.loadPath, sub: LB.loadPathSub, tx: 300, ty: 138, y: 214 },
    { rec: LB.concentrated, sub: LB.concentratedSub, tx: 110, ty: 252, y: 242 },
  ];

  return (
    <svg viewBox="0 0 640 330" className={className} role="img" aria-label={t(LB.aria)}>
      <defs>
        <marker id="lpArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      <rect x="8" y="30" width="624" height="240" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* Cargas distribuídas do ar sobre o revestimento */}
      {[130, 210, 290].map((x) => (
        <line key={x} x1={x} y1="52" x2={x} y2="86" stroke={amber} strokeWidth="3" markerEnd="url(#lpArrow)" />
      ))}
      <text x="210" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fill={amber}>
        {t(LB.airLoad)}
      </text>

      {/* Segmento de fuselagem semimonocoque (corte lateral esquemático) */}
      <rect x="70" y="92" width="330" height="150" fill="#ffffff" stroke={navy} strokeWidth="2" />
      {/* Revestimento — faixa superior que recebe a carga */}
      <rect x="70" y="92" width="330" height="13" fill={steel} stroke={navy} strokeWidth="2" />
      {/* Cavernas (frames) — membros circunferenciais, aqui em corte */}
      <rect x="140" y="92" width="11" height="150" fill={steel} stroke={navy} strokeWidth="2" />
      <rect x="255" y="92" width="11" height="150" fill={steel} stroke={navy} strokeWidth="2" />
      {/* Longarina (spar) — membro forte na extremidade do segmento */}
      <rect x="360" y="92" width="18" height="150" fill={navy} opacity="0.85" />
      {/* Reforçadores longitudinais (stringers) */}
      <line x1="70" y1="136" x2="400" y2="136" stroke={navy} strokeWidth="3" />
      <line x1="70" y1="196" x2="400" y2="196" stroke={navy} strokeWidth="3" />

      {/* Fluxo da carga ao longo dos membros, coletando pra longarina */}
      <line x1="90" y1="136" x2="330" y2="136" stroke={amber} strokeWidth="3" markerEnd="url(#lpArrow)" />
      <line x1="90" y1="196" x2="330" y2="196" stroke={amber} strokeWidth="3" markerEnd="url(#lpArrow)" />
      <line x1="120" y1="112" x2="120" y2="130" stroke={amber} strokeWidth="3" markerEnd="url(#lpArrow)" />
      <line x1="300" y1="112" x2="300" y2="130" stroke={amber} strokeWidth="3" markerEnd="url(#lpArrow)" />

      {/* Carga concentrada — entra direto pela ferragem, sem o revestimento */}
      <path d="M 96 242 L 124 242 L 110 224 Z" fill={steel} stroke={navy} strokeWidth="2.5" />
      <line x1="110" y1="288" x2="110" y2="248" stroke={amber} strokeWidth="3.5" markerEnd="url(#lpArrow)" />

      {/* Rótulos com linhas-guia */}
      {labels.map((l) => (
        <g key={l.rec.en}>
          <line x1={l.tx} y1={l.ty} x2="428" y2={l.y} stroke={leader} strokeWidth="1.5" />
          <circle cx={l.tx} cy={l.ty} r="3" fill={amber} />
          <text x="438" y={l.y + 4} fontSize="11" fontWeight="700" fill={navy}>
            {t(l.rec)}
          </text>
          {t(l.sub) ? (
            <text x="438" y={l.y + 16} fontSize="8.5" fill="#64748b">
              {t(l.sub)}
            </text>
          ) : null}
        </g>
      ))}

      <text x="320" y="300" textAnchor="middle" fontSize="12" fill="#64748b">
        {t(LB.caption)}
      </text>
    </svg>
  );
}
