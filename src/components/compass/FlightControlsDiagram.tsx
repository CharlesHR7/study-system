'use client';

// Ilustração ORIGINAL do Hangar 101 — REDESENHADA (VB-AF-1):
// aeronave em vista 3/4; os TRÊS eixos passam por UM único ponto — o CG,
// marcado e rotulado. Setas CURVAS de rotação em volta de cada eixo
// (nunca setas retas de translação). Destaques SOMENTE nos painéis móveis
// do bordo de fuga — aileron (asa), profundor (estabilizador horizontal),
// leme (estabilizador vertical) — cada um separado da superfície fixa por
// uma LINHA DE DOBRADIÇA visível. Validado contra o texto de eixos do
// FAA Pilot's Handbook (eixos se cruzam no CG) recuperado na Fase 3.
import { useLang } from '@/lib/i18n';

const L = {
  en: {
    aria: 'Diagram: a simple aircraft in three-quarter view with the longitudinal, lateral and vertical axes all passing through one marked centre of gravity point, curved rotation arrows around each axis, and highlights only on the movable trailing-edge surfaces — aileron, elevator and rudder — each separated by a hinge line',
    aileron: 'Aileron — roll',
    elevator: 'Elevator — pitch',
    rudder: 'Rudder — yaw',
    longitudinal: 'Longitudinal axis',
    lateral: 'Lateral axis',
    vertical: 'Vertical axis',
    cg: 'CG',
    caption: 'CG — all three axes pass through the centre of gravity',
  },
  pt: {
    aria: 'Diagrama: aeronave simples em vista de três quartos, com os eixos longitudinal, lateral e vertical passando todos por um único ponto marcado — o centro de gravidade (CG) —, setas curvas de rotação em volta de cada eixo e destaques somente nas superfícies móveis do bordo de fuga — aileron, profundor e leme — cada uma separada por uma linha de dobradiça',
    aileron: 'Aileron — rolagem',
    elevator: 'Profundor — arfagem',
    rudder: 'Leme — guinada',
    longitudinal: 'Eixo longitudinal',
    lateral: 'Eixo lateral',
    vertical: 'Eixo vertical',
    cg: 'CG',
    caption: 'CG — os três eixos passam pelo centro de gravidade',
  },
  es: {
    aria: 'Diagrama: aeronave simple en vista de tres cuartos, con los ejes longitudinal, lateral y vertical pasando todos por un único punto marcado — el centro de gravedad (CG) —, flechas curvas de rotación alrededor de cada eje y resaltados solo en las superficies móviles del borde de fuga — alerón, elevador y timón de dirección — cada una separada por una línea de bisagra',
    aileron: 'Alerón — alabeo',
    elevator: 'Elevador — cabeceo',
    rudder: 'Timón de dirección — guiñada',
    longitudinal: 'Eje longitudinal',
    lateral: 'Eje lateral',
    vertical: 'Eje vertical',
    cg: 'CG',
    caption: 'CG — los tres ejes pasan por el centro de gravedad',
  },
  fr: {
    aria: 'Diagramme : un avion simple en vue trois-quarts, avec les axes longitudinal, latéral et vertical passant tous par un seul point marqué — le centre de gravité (CG) —, des flèches courbes de rotation autour de chaque axe et des mises en évidence seulement sur les surfaces mobiles du bord de fuite — aileron, gouverne de profondeur et gouverne de direction — chacune séparée par une ligne de charnière',
    aileron: 'Aileron — roulis',
    elevator: 'Gouverne de profondeur — tangage',
    rudder: 'Gouverne de direction — lacet',
    longitudinal: 'Axe longitudinal',
    lateral: 'Axe latéral',
    vertical: 'Axe vertical',
    cg: 'CG',
    caption: 'CG — les trois axes passent par le centre de gravité',
  },
} as const;

export default function FlightControlsDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = L[lang];
  const navy = '#0d213f';
  const amber = '#d97706';
  const soft = '#eef1f5';
  // CG — o ÚNICO ponto de cruzamento dos três eixos.
  const cg = { x: 330, y: 205 };

  return (
    <svg viewBox="0 0 640 420" className={className} role="img" aria-label={t.aria}>
      <defs>
        <marker id="fcArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={navy} />
        </marker>
        <marker id="fcArrowA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      <rect x="16" y="16" width="608" height="388" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* ===== ASA (ao longo do eixo lateral, atravessa o CG) ===== */}
      <polygon points="191,98 499,302 461,315 153,111" fill={soft} stroke={navy} strokeWidth="2.5" strokeLinejoin="round" />
      {/* AILERONS — painéis do bordo de fuga, junto às pontas, com dobradiça */}
      <polygon points="461,315 399,274 414,269 476,310" fill={amber} opacity="0.9" stroke={navy} strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="399" y1="274" x2="476" y2="310" stroke={navy} strokeWidth="2" />
      <polygon points="153,111 215,152 230,147 168,106" fill={amber} opacity="0.9" stroke={navy} strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="215" y1="152" x2="168" y2="106" stroke={navy} strokeWidth="2" />

      {/* ===== ESTABILIZADOR HORIZONTAL (cauda) + PROFUNDOR ===== */}
      <polygon points="156,208 272,286 248,294 132,216" fill={soft} stroke={navy} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="248,294 202,264 213,260 259,290" fill={amber} opacity="0.9" stroke={navy} strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="202" y1="264" x2="259" y2="290" stroke={navy} strokeWidth="2" />

      {/* ===== ESTABILIZADOR VERTICAL (cauda) + LEME ===== */}
      <polygon points="188,256 172,164 208,156 218,246" fill={soft} stroke={navy} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="208,156 218,246 202,250 194,164" fill={amber} opacity="0.9" stroke={navy} strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="194" y1="164" x2="202" y2="250" stroke={navy} strokeWidth="2" />

      {/* ===== FUSELAGEM (ao longo do eixo longitudinal) ===== */}
      <polygon points="202,265 475,166 467,142 194,241" fill="#ffffff" stroke={navy} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="470" cy="154" r="5" fill={navy} />

      {/* ===== OS TRÊS EIXOS — todos por (330, 205) ===== */}
      <line x1="330" y1="52" x2="330" y2="358" stroke={navy} strokeWidth="2" strokeDasharray="7 6" markerEnd="url(#fcArrow)" />
      <line x1="170" y1="263" x2="490" y2="147" stroke={navy} strokeWidth="2" strokeDasharray="7 6" markerEnd="url(#fcArrow)" />
      <line x1="164" y1="95" x2="496" y2="315" stroke={navy} strokeWidth="2" strokeDasharray="7 6" markerEnd="url(#fcArrow)" />

      {/* ===== SETAS CURVAS DE ROTAÇÃO em volta de cada eixo ===== */}
      {/* Rolagem — em volta do eixo longitudinal, junto ao nariz */}
      <path d="M 436 122 Q 468 100 498 128" fill="none" stroke={amber} strokeWidth="3" markerEnd="url(#fcArrowA)" />
      {/* Arfagem — em volta do eixo lateral, junto à ponta da asa */}
      <path d="M 452 332 Q 486 352 520 330" fill="none" stroke={amber} strokeWidth="3" markerEnd="url(#fcArrowA)" />
      {/* Guinada — em volta do eixo vertical, no topo */}
      <path d="M 298 72 Q 330 50 362 72" fill="none" stroke={amber} strokeWidth="3" markerEnd="url(#fcArrowA)" />

      {/* ===== CG — ponto único ===== */}
      <circle cx={cg.x} cy={cg.y} r="10" fill="none" stroke={amber} strokeWidth="2.5" />
      <circle cx={cg.x} cy={cg.y} r="5" fill={navy} />
      <line x1={cg.x + 12} y1={cg.y - 12} x2={cg.x + 44} y2={cg.y - 40} stroke={navy} strokeWidth="1.5" />
      <text x={cg.x + 48} y={cg.y - 42} fontSize="15" fontWeight="800" fill={navy}>
        {t.cg}
      </text>

      {/* ===== Rótulos dos eixos (com guias) ===== */}
      <text x="342" y="66" fontSize="13" fontWeight="600" fill={navy}>{t.vertical}</text>
      <text x="66" y="88" fontSize="13" fontWeight="600" fill={navy}>{t.lateral}</text>
      <line x1="150" y1="90" x2="168" y2="96" stroke={navy} strokeWidth="1.5" />
      <text x="52" y="292" fontSize="13" fontWeight="600" fill={navy}>{t.longitudinal}</text>
      <line x1="150" y1="282" x2="172" y2="264" stroke={navy} strokeWidth="1.5" />

      {/* ===== Rótulos das superfícies (com guias até a peça exata) ===== */}
      <text x="462" y="374" fontSize="13.5" fontWeight="700" fill={amber}>{t.aileron}</text>
      <line x1="478" y1="360" x2="452" y2="318" stroke={amber} strokeWidth="1.5" />
      <text x="36" y="356" fontSize="13.5" fontWeight="700" fill={amber}>{t.elevator}</text>
      <line x1="126" y1="348" x2="198" y2="286" stroke={amber} strokeWidth="1.5" />
      <text x="36" y="140" fontSize="13.5" fontWeight="700" fill={amber}>{t.rudder}</text>
      <line x1="128" y1="142" x2="192" y2="168" stroke={amber} strokeWidth="1.5" />

      <text x="320" y="392" textAnchor="middle" fontSize="13" fontWeight="600" fill={navy}>
        {t.caption}
      </text>
    </svg>
  );
}
