'use client';

// Ilustração ORIGINAL do Hangar 101 — SUBSTITUIÇÃO EM DOIS PAINÉIS (Brief
// V9-A, revisao-B §9.4; decisão do dono 12). A figura antiga ensinava ERRADO:
// três fontes num barramento compartilhado. A regra do barramento clássico
// (padrão ARINC 429) é UM transmissor por barramento — uma fonte envia, até
// 20 receptores escutam, e a resposta viaja por um barramento FISICAMENTE
// SEPARADO, em sentido oposto. O gravador de voo é alimentado SÓ através da
// FDAU, nunca direto do barramento. Painel B: a rede comutada moderna
// (ARINC 664 / AFDX), onde muitos publicam e assinam através de um switch —
// só ali a descrição muitos-para-muitos é justa. O piloto automático aparece
// nos dois papéis: recebe dados e envia modos/relatos BITE.
// Rótulos trilíngues via useLang.
import { useLang, type Lang } from '@/lib/i18n';

type L3 = Record<Lang, string>;

const LB = {
  panelA: {
    en: 'CLASSIC BUS — ONE TRANSMITTER PER BUS',
    pt: 'BARRAMENTO CLÁSSICO — UM TRANSMISSOR POR BARRAMENTO',
    es: 'BUS CLÁSICO — UN TRANSMISOR POR BUS',
    fr: 'BUS CLASSIQUE — UN ÉMETTEUR PAR BUS',
  },
  pattern429: { en: 'ARINC 429 PATTERN', pt: 'PADRÃO ARINC 429', es: 'PATRÓN ARINC 429', fr: 'MODÈLE ARINC 429' },
  source: { en: 'SOURCE', pt: 'FONTE', es: 'FUENTE', fr: 'SOURCE' },
  airData: { en: 'AIR DATA COMPUTER', pt: 'COMPUTADOR DE DADOS DO AR', es: 'COMPUTADORA DE DATOS DEL AIRE', fr: 'CALCULATEUR DE DONNÉES AIR' },
  airDataShort: { en: 'AIR DATA', pt: 'DADOS DO AR', es: 'DATOS DEL AIRE', fr: 'DONNÉES AIR' },
  receivers: { en: 'RECEIVERS', pt: 'RECEPTORES', es: 'RECEPTORES', fr: 'RÉCEPTEURS' },
  upTo20: {
    en: '1 TRANSMITTER · UP TO 20 RECEIVERS',
    pt: '1 TRANSMISSOR · ATÉ 20 RECEPTORES',
    es: '1 TRANSMISOR · HASTA 20 RECEPTORES',
    fr: '1 ÉMETTEUR · JUSQU’À 20 RÉCEPTEURS',
  },
  display: { en: 'DISPLAY', pt: 'TELA (DISPLAY)', es: 'PANTALLA (DISPLAY)', fr: 'AFFICHAGE (DISPLAY)' },
  autopilot: { en: 'AUTOPILOT', pt: 'PILOTO AUTOMÁTICO', es: 'PILOTO AUTOMÁTICO', fr: 'PILOTE AUTOMATIQUE' },
  reply: { en: 'REPLY — SEPARATE BUS', pt: 'RESPOSTA — BARRAMENTO SEPARADO', es: 'RESPUESTA — BUS SEPARADO', fr: 'RÉPONSE — BUS SÉPARÉ' },
  modesOut: {
    en: 'MODES / BITE REPORTS OUT',
    pt: 'MODOS / RELATOS BITE SAINDO',
    es: 'MODOS / REPORTES BITE SALIENTES',
    fr: 'MODES / COMPTES RENDUS BITE EN SORTIE',
  },
  panelB: {
    en: 'SWITCHED NETWORK — MANY SOURCES, MANY USERS',
    pt: 'REDE COMUTADA — MUITAS FONTES, MUITOS USUÁRIOS',
    es: 'RED CONMUTADA — MUCHAS FUENTES, MUCHOS USUARIOS',
    fr: 'RÉSEAU COMMUTÉ — NOMBREUSES SOURCES, NOMBREUX UTILISATEURS',
  },
  pattern664: { en: 'ARINC 664 / AFDX PATTERN', pt: 'PADRÃO ARINC 664 / AFDX', es: 'PATRÓN ARINC 664 / AFDX', fr: 'MODÈLE ARINC 664 / AFDX' },
  switchLabel: { en: 'SWITCH', pt: 'SWITCH', es: 'SWITCH', fr: 'SWITCH' },
  attitude: { en: 'ATTITUDE', pt: 'ATITUDE', es: 'ACTITUD', fr: 'ASSIETTE' },
  caption: {
    en: 'Two architectures: on the classic bus one source transmits and many listen; on the switched network, sources and users meet through a switch.',
    pt: 'Duas arquiteturas: no barramento clássico uma fonte transmite e muitos escutam; na rede comutada, fontes e usuários se encontram por um switch.',
    es: 'Dos arquitecturas: en el bus clásico una fuente transmite y muchos escuchan; en la red conmutada, fuentes y usuarios se encuentran por un switch.',
    fr: 'Deux architectures : sur le bus classique, une source émet et beaucoup écoutent ; sur le réseau commuté, sources et utilisateurs se rejoignent par un switch.',
  },
  aria: {
    en: 'Diagram in two panels: panel A, the classic ARINC 429 bus — one air data computer transmits on its own bus to a display, the autopilot and an FDAU feeding the flight recorder, with a reply travelling back on a physically separate bus; panel B, a switched ARINC 664 network where several sources and users connect two-way through a central switch',
    pt: 'Diagrama em dois painéis: painel A, o barramento clássico ARINC 429 — um computador de dados do ar transmite no seu próprio barramento para uma tela, o piloto automático e uma FDAU que alimenta o gravador de voo, com uma resposta voltando por um barramento fisicamente separado; painel B, uma rede comutada ARINC 664 onde várias fontes e usuários se conectam nos dois sentidos por um switch central',
    es: 'Diagrama en dos paneles: panel A, el bus clásico ARINC 429 — una computadora de datos del aire transmite en su propio bus a una pantalla, el piloto automático y una FDAU que alimenta el grabador de vuelo, con una respuesta que vuelve por un bus físicamente separado; panel B, una red conmutada ARINC 664 donde varias fuentes y usuarios se conectan en ambos sentidos por un switch central',
    fr: 'Diagramme en deux panneaux : panneau A, le bus classique ARINC 429 — un calculateur de données air émet sur son propre bus vers un affichage, le pilote automatique et une FDAU alimentant l’enregistreur de vol, avec une réponse qui revient par un bus physiquement séparé ; panneau B, un réseau commuté ARINC 664 où plusieurs sources et utilisateurs se connectent dans les deux sens par un switch central',
  },
} satisfies Record<string, L3>;

export default function DataBusDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = (r: L3) => r[lang];
  const navy = '#0d213f';
  const amber = '#d97706';
  const steel = '#eef1f5';
  const grey = '#c3cedd';

  const receivers: { y: number; rec: L3 }[] = [
    { y: 96, rec: LB.display },
    { y: 140, rec: LB.autopilot },
    { y: 184, rec: { en: 'FDAU', pt: 'FDAU', es: 'FDAU', fr: 'FDAU' } },
  ];

  return (
    <svg viewBox="0 0 640 470" className={className} role="img" aria-label={t(LB.aria)}>
      <defs>
        <marker id="dbArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
        <marker id="dbArrowGrey" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={grey} />
        </marker>
      </defs>

      {/* ===== PAINEL A — barramento clássico: UM transmissor ===== */}
      <rect x="8" y="8" width="624" height="248" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />
      <text x="28" y="38" fontSize="12.5" fontWeight="700" fill={navy}>
        {t(LB.panelA)}
      </text>
      <text x="612" y="38" textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">
        {t(LB.pattern429)}
      </text>

      {/* par redundante em cinza claro, atrás do par principal */}
      <rect x="44" y="66" width="150" height="34" rx="8" fill="none" stroke={grey} strokeWidth="2" />
      <line x1="194" y1="83" x2="330" y2="83" stroke={grey} strokeWidth="2.5" markerEnd="url(#dbArrowGrey)" />

      {/* FONTE ÚNICA deste barramento */}
      <rect x="36" y="92" width="158" height="40" rx="9" fill="#ffffff" stroke={navy} strokeWidth="2.5" />
      <text x="115" y="110" textAnchor="middle" fontSize="9" fontWeight="700" fill={amber}>
        {t(LB.source)}
      </text>
      <text x="115" y="125" textAnchor="middle" fontSize="9.6" fontWeight="700" fill={navy}>
        {t(LB.airData)}
      </text>

      {/* o barramento: linha da fonte até a espinha dos receptores */}
      <line x1="196" y1="112" x2="330" y2="112" stroke={amber} strokeWidth="3.5" markerEnd="url(#dbArrow)" />
      <line x1="330" y1="112" x2="330" y2="196" stroke={navy} strokeWidth="3" />
      <text x="263" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={amber}>
        {t(LB.upTo20)}
      </text>

      {/* RECEPTORES — só escutam neste barramento */}
      <text x="440" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
        {t(LB.receivers)}
      </text>
      {receivers.map((r) => (
        <g key={r.rec.en}>
          <line x1="330" y1={r.y + 12} x2="366" y2={r.y + 12} stroke={amber} strokeWidth="3" markerEnd="url(#dbArrow)" />
          <rect x="370" y={r.y} width="140" height="26" rx="7" fill="#ffffff" stroke={navy} strokeWidth="2" />
          <text x="440" y={r.y + 17} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
            {t(r.rec)}
          </text>
        </g>
      ))}
      {/* gravador SÓ através da FDAU */}
      <line x1="512" y1="196" x2="540" y2="196" stroke={amber} strokeWidth="3" markerEnd="url(#dbArrow)" />
      <rect x="544" y="182" width="76" height="28" rx="7" fill={steel} stroke={navy} strokeWidth="2" />
      <text x="582" y="194" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={navy}>
        FLIGHT
      </text>
      <text x="582" y="205" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={navy}>
        RECORDER
      </text>

      {/* RESPOSTA — barramento fisicamente separado, sentido oposto:
          aqui o piloto automático é o transmissor (papel duplo) */}
      <line x1="370" y1="232" x2="196" y2="232" stroke={amber} strokeWidth="3" markerEnd="url(#dbArrow)" />
      <line x1="440" y1="168" x2="440" y2="230" stroke={navy} strokeWidth="2" strokeDasharray="4 3" />
      <text x="283" y="222" textAnchor="middle" fontSize="10" fontWeight="700" fill={amber}>
        {t(LB.reply)}
      </text>
      <text x="115" y="222" textAnchor="middle" fontSize="8.5" fill="#64748b">
        {t(LB.modesOut)}
      </text>

      {/* ===== PAINEL B — rede comutada ===== */}
      <rect x="8" y="268" width="624" height="150" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />
      <text x="28" y="298" fontSize="12.5" fontWeight="700" fill={navy}>
        {t(LB.panelB)}
      </text>
      <text x="612" y="298" textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">
        {t(LB.pattern664)}
      </text>

      {/* SWITCH central — único elemento muitos-para-muitos */}
      <rect x="262" y="322" width="116" height="40" rx="9" fill={steel} stroke={navy} strokeWidth="2.5" />
      <text x="320" y="347" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={navy}>
        {t(LB.switchLabel)}
      </text>

      {/* nós ao redor, todos com setas nos DOIS sentidos */}
      <rect x="36" y="322" width="130" height="34" rx="8" fill="#ffffff" stroke={navy} strokeWidth="2" />
      <text x="101" y="344" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.airDataShort)}
      </text>
      <rect x="36" y="368" width="130" height="34" rx="8" fill="#ffffff" stroke={navy} strokeWidth="2" />
      <text x="101" y="390" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.attitude)}
      </text>
      <rect x="474" y="322" width="130" height="34" rx="8" fill="#ffffff" stroke={navy} strokeWidth="2" />
      <text x="539" y="344" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.display)}
      </text>
      <rect x="474" y="368" width="130" height="34" rx="8" fill="#ffffff" stroke={navy} strokeWidth="2" />
      <text x="539" y="390" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={navy}>
        {t(LB.autopilot)}
      </text>
      {[
        { x1: 168, y1: 334, x2: 260, y2: 338 },
        { x1: 168, y1: 380, x2: 260, y2: 350 },
        { x1: 380, y1: 338, x2: 472, y2: 334 },
        { x1: 380, y1: 350, x2: 472, y2: 380 },
      ].map((l, i) => (
        <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke={amber} strokeWidth="2.6" markerStart="url(#dbArrow)" markerEnd="url(#dbArrow)" />
      ))}

      <text x="320" y="452" textAnchor="middle" fontSize="12" fill="#64748b">
        {t(LB.caption)}
      </text>
    </svg>
  );
}
