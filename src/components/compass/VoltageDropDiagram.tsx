'use client';

// Ilustração ORIGINAL do Hangar 101 — NOVO mini-diagrama gêmeo (Brief
// V8-B, revisao-B §8.4; decisão do dono 11): o exemplo trabalhado da queda
// de tensão. Painel 1: circuito série com UM terminal corroído/de alta
// resistência ampliado — a tensão se perde NELE e a carga fica subalimentada
// (qualitativo, sem números). Painel 2: dois ramais em paralelo, um aberto
// — o resto fica vivo — contrastado com o aviso de abertura em série.
// Rótulos trilíngues via useLang.
import { useLang, type Lang } from '@/lib/i18n';

type L3 = Record<Lang, string>;

const LB = {
  source: { en: 'SOURCE', pt: 'FONTE', es: 'FUENTE', fr: 'SOURCE' },
  terminal: {
    en: 'HIGH-RESISTANCE TERMINAL',
    pt: 'TERMINAL DE ALTA RESISTÊNCIA',
    es: 'TERMINAL DE ALTA RESISTENCIA',
    fr: 'BORNE À HAUTE RÉSISTANCE',
  },
  load: { en: 'LOAD', pt: 'CARGA', es: 'CARGA', fr: 'CHARGE' },
  voltageLost: { en: 'VOLTAGE LOST HERE', pt: 'TENSÃO PERDIDA AQUI', es: 'TENSIÓN PERDIDA AQUÍ', fr: 'TENSION PERDUE ICI' },
  loadUnderFed: { en: 'LOAD UNDER-FED', pt: 'CARGA SUBALIMENTADA', es: 'CARGA SUBALIMENTADA', fr: 'CHARGE SOUS-ALIMENTÉE' },
  branchOpen: {
    en: 'ONE BRANCH OPEN — THE REST STAY ALIVE',
    pt: 'UM RAMAL ABERTO — OS DEMAIS FICAM VIVOS',
    es: 'UNA RAMA ABIERTA — LAS DEMÁS SIGUEN VIVAS',
    fr: 'UNE BRANCHE OUVERTE — LES AUTRES RESTENT ALIMENTÉES',
  },
  seriesOpen: {
    en: 'OPEN IN SERIES — EVERYTHING DOWNSTREAM DIES',
    pt: 'ABERTO EM SÉRIE — TUDO A JUSANTE MORRE',
    es: 'ABIERTO EN SERIE — TODO LO DE AGUAS ABAJO MUERE',
    fr: 'OUVERT EN SÉRIE — TOUT CE QUI EST EN AVAL S’ARRÊTE',
  },
  caption: {
    en: 'A connection is a component: resistance that grows at one terminal drops voltage there — and the load, not the terminal, shows the symptom.',
    pt: 'Uma conexão é um componente: a resistência que cresce num terminal derruba a tensão nele — e quem mostra o sintoma é a carga, não o terminal.',
    es: 'Una conexión es un componente: la resistencia que crece en un terminal hace caer la tensión en él — y quien muestra el síntoma es la carga, no el terminal.',
    fr: 'Une connexion est un composant : une résistance qui augmente à une borne y fait chuter la tension — et c’est la charge, pas la borne, qui montre le symptôme.',
  },
  aria: {
    en: 'Diagram in two panels: a series circuit where one corroded high-resistance terminal loses voltage and leaves the load under-fed; and two parallel branches with one open, showing the other branch stays alive, contrasted with an open in series killing everything downstream',
    pt: 'Diagrama em dois painéis: um circuito série onde um terminal corroído de alta resistência perde tensão e deixa a carga subalimentada; e dois ramais em paralelo com um aberto, mostrando que o outro ramal fica vivo, em contraste com um aberto em série que mata tudo a jusante',
    es: 'Diagrama en dos paneles: un circuito serie donde un terminal corroído de alta resistencia pierde tensión y deja la carga subalimentada; y dos ramas en paralelo con una abierta, mostrando que la otra rama sigue viva, en contraste con un abierto en serie que mata todo lo de aguas abajo',
    fr: 'Diagramme en deux panneaux : un circuit série où une borne corrodée à haute résistance perd de la tension et laisse la charge sous-alimentée ; et deux branches en parallèle dont une est ouverte, montrant que l’autre branche reste alimentée, par contraste avec une ouverture en série qui arrête tout ce qui est en aval',
  },
} satisfies Record<string, L3>;

export default function VoltageDropDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = (r: L3) => r[lang];
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';

  return (
    <svg viewBox="0 0 640 360" className={className} role="img" aria-label={t(LB.aria)}>
      <defs>
        <marker id="vdArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      {/* ===== PAINEL 1 — circuito série com terminal de alta resistência ===== */}
      <rect x="8" y="30" width="624" height="150" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />
      {/* laço do circuito */}
      <path d="M 128 92 L 268 92 M 332 92 L 452 92 M 484 92 L 520 92 L 520 140 L 128 140 L 128 108" fill="none" stroke={navy} strokeWidth="2.5" />
      {/* FONTE */}
      <rect x="84" y="84" width="88" height="40" rx="9" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <text x="128" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill={navy}>
        {t(LB.source)}
      </text>
      {/* TERMINAL corroído, ampliado, com textura de corrosão */}
      <circle cx="300" cy="92" r="30" fill="#fef3c7" stroke={amber} strokeWidth="3" />
      <circle cx="288" cy="82" r="3.5" fill={amber} opacity="0.75" />
      <circle cx="306" cy="76" r="2.6" fill={amber} opacity="0.6" />
      <circle cx="314" cy="94" r="3.8" fill={amber} opacity="0.75" />
      <circle cx="292" cy="102" r="2.8" fill={amber} opacity="0.6" />
      <circle cx="300" cy="92" r="5" fill={navy} />
      <text x="300" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={amber}>
        {t(LB.voltageLost)}
      </text>
      <text x="300" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={navy}>
        {t(LB.terminal)}
      </text>
      {/* CARGA */}
      <rect x="452" y="72" width="76" height="40" rx="9" fill={steel} stroke={navy} strokeWidth="2.5" opacity="0.65" />
      <text x="490" y="97" textAnchor="middle" fontSize="12" fontWeight="700" fill={navy}>
        {t(LB.load)}
      </text>
      <text x="490" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={amber}>
        {t(LB.loadUnderFed)}
      </text>
      <line x1="200" y1="92" x2="240" y2="92" stroke={amber} strokeWidth="3" markerEnd="url(#vdArrow)" />

      {/* ===== PAINEL 2 — paralelo com um ramal aberto × abertura em série ===== */}
      <rect x="8" y="196" width="624" height="118" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />
      {/* trilhos do paralelo */}
      <line x1="90" y1="222" x2="90" y2="288" stroke={navy} strokeWidth="2.5" />
      <line x1="330" y1="222" x2="330" y2="288" stroke={navy} strokeWidth="2.5" />
      <rect x="40" y="238" width="72" height="34" rx="8" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <text x="76" y="260" textAnchor="middle" fontSize="11" fontWeight="700" fill={navy}>
        {t(LB.source)}
      </text>
      <line x1="112" y1="255" x2="88" y2="255" stroke={navy} strokeWidth="2.5" />
      {/* ramal de cima: ABERTO (contato levantado) */}
      <line x1="90" y1="232" x2="168" y2="232" stroke={navy} strokeWidth="2.5" />
      <line x1="172" y1="232" x2="196" y2="216" stroke={amber} strokeWidth="3" />
      <line x1="200" y1="232" x2="330" y2="232" stroke={navy} strokeWidth="2.5" strokeDasharray="5 4" opacity="0.55" />
      <rect x="238" y="218" width="56" height="28" rx="7" fill="#ffffff" stroke={navy} strokeWidth="2" opacity="0.55" />
      <text x="266" y="237" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy} opacity="0.6">
        {t(LB.load)}
      </text>
      {/* ramal de baixo: vivo */}
      <line x1="90" y1="278" x2="330" y2="278" stroke={navy} strokeWidth="2.5" />
      <rect x="238" y="264" width="56" height="28" rx="7" fill={steel} stroke={navy} strokeWidth="2" />
      <text x="266" y="283" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.load)}
      </text>
      <line x1="130" y1="278" x2="170" y2="278" stroke={amber} strokeWidth="3" markerEnd="url(#vdArrow)" />
      <text x="196" y="306" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.branchOpen)}
      </text>
      {/* aviso: aberto em série */}
      <rect x="368" y="222" width="240" height="66" rx="10" fill="#ffffff" stroke={amber} strokeWidth="2.5" />
      <line x1="392" y1="255" x2="428" y2="255" stroke={navy} strokeWidth="2.5" />
      <line x1="432" y1="255" x2="452" y2="240" stroke={amber} strokeWidth="3" />
      <line x1="456" y1="255" x2="488" y2="255" stroke={navy} strokeWidth="2.5" strokeDasharray="5 4" opacity="0.55" />
      <text x="528" y="248" textAnchor="middle" fontSize="10" fontWeight="700" fill={navy}>
        {t(LB.seriesOpen).split(' — ')[0]}
      </text>
      <text x="528" y="264" textAnchor="middle" fontSize="9" fill="#64748b">
        — {t(LB.seriesOpen).split(' — ')[1]}
      </text>

      <text x="320" y="340" textAnchor="middle" fontSize="12" fill="#64748b">
        {t(LB.caption)}
      </text>
    </svg>
  );
}
