'use client';

// Ilustração ORIGINAL do Hangar 101 — NOVA (VB-RS-1, decisão do dono 3):
// o fluxo do processo dos Standards em SEIS nós horizontais — do dever à
// prova: regulamento → padrão → procedimento da AMO → trabalho → registro
// técnico → liberação de manutenção. Sem parede de caixas de tópicos.
import { useLang } from '@/lib/i18n';

type Node = { title: string[]; role: string[] };

const L: Record<'en' | 'pt' | 'es' | 'fr', { aria: string; nodes: Node[]; becomes: string; provenBy: string; caption: string }> = {
  en: {
    aria: 'Diagram: the standards process flow in six steps — regulation states the duty, standard states the method, AMO procedure puts it on the shop floor, work is performed to the standard, the technical record shows what was done and by whom, and the maintenance release is the signed certification that lets the aircraft fly',
    nodes: [
      { title: ['1 · Regulation'], role: ['states the duty'] },
      { title: ['2 · Standard'], role: ['states the method'] },
      { title: ['3 · AMO', 'procedure'], role: ['puts it on the', 'shop floor'] },
      { title: ['4 · Work'], role: ['performed to', 'the standard'] },
      { title: ['5 · Technical', 'record'], role: ['what was done,', 'by whom'] },
      { title: ['6 · Maintenance', 'release'], role: ['signed certification;', 'the aircraft may fly'] },
    ],
    becomes: 'becomes',
    provenBy: 'is proven by',
    caption: 'Doing work is steps 1–4. Doing certifiable work is all six.',
  },
  pt: {
    aria: 'Diagrama: o fluxo do processo dos Standards em seis passos — o regulamento estabelece o dever, o padrão estabelece o método, o procedimento da AMO leva ao chão de oficina, o trabalho é executado conforme o padrão, o registro técnico mostra o que foi feito e por quem, e a liberação de manutenção é a certificação assinada que permite à aeronave voar',
    nodes: [
      { title: ['1 · Regulamento'], role: ['estabelece o dever'] },
      { title: ['2 · Padrão', '(Standard)'], role: ['estabelece o método'] },
      { title: ['3 · Procedimento', 'da AMO'], role: ['leva ao chão', 'de oficina'] },
      { title: ['4 · Trabalho'], role: ['executado conforme', 'o padrão'] },
      { title: ['5 · Registro', 'técnico'], role: ['o que foi feito,', 'por quem'] },
      { title: ['6 · Liberação de', 'manutenção'], role: ['certificação assinada;', 'a aeronave pode voar'] },
    ],
    becomes: 'torna-se',
    provenBy: 'é provado por',
    caption: 'Fazer o trabalho são os passos 1–4. Fazer trabalho certificável são os seis.',
  },
  es: {
    aria: 'Diagrama: el flujo del proceso de los Estándares en seis pasos — el reglamento establece el deber, el estándar establece el método, el procedimiento de la AMO lo lleva al taller, el trabajo se realiza según el estándar, el registro técnico muestra qué se hizo y quién lo hizo, y la liberación de mantenimiento es la certificación firmada que permite volar a la aeronave',
    nodes: [
      { title: ['1 · Reglamento'], role: ['establece el deber'] },
      { title: ['2 · Estándar'], role: ['establece el método'] },
      { title: ['3 · Procedimiento', 'de la AMO'], role: ['lo lleva al taller'] },
      { title: ['4 · Trabajo'], role: ['realizado según', 'el estándar'] },
      { title: ['5 · Registro', 'técnico'], role: ['qué se hizo,', 'por quién'] },
      { title: ['6 · Liberación de', 'mantenimiento'], role: ['certificación firmada;', 'la aeronave puede volar'] },
    ],
    becomes: 'se convierte',
    provenBy: 'se prueba con',
    caption: 'Hacer el trabajo son los pasos 1–4. Hacer trabajo certificable son los seis.',
  },
  fr: {
    aria: 'Diagramme : le flux du processus des normes en six étapes — le règlement énonce le devoir, la norme énonce la méthode, la procédure de l’AMO la met en place à l’atelier, le travail est exécuté selon la norme, le dossier technique montre ce qui a été fait et par qui, et la certification de remise en service est la signature qui permet à l’aéronef de voler',
    nodes: [
      { title: ['1 · Règlement'], role: ['énonce le devoir'] },
      { title: ['2 · Norme', '(Standard)'], role: ['énonce la méthode'] },
      { title: ['3 · Procédure', 'de l’AMO'], role: ['la met en place', 'à l’atelier'] },
      { title: ['4 · Travail'], role: ['exécuté selon', 'la norme'] },
      { title: ['5 · Dossier', 'technique'], role: ['ce qui a été fait,', 'par qui'] },
      { title: ['6 · Certification', 'de remise en service'], role: ['certification signée ;', 'l’aéronef peut voler'] },
    ],
    becomes: 'devient',
    provenBy: 'est prouvé par',
    caption: 'Faire le travail, ce sont les étapes 1 à 4. Faire un travail certifiable, ce sont les six.',
  },
};

export default function StandardsProcessDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = L[lang];
  const navy = '#0d213f';
  const amber = '#d97706';
  const boxW = 138;
  const gap = 26;
  const x0 = 24;
  const y = 56;

  return (
    <svg viewBox="0 0 1000 240" className={className} role="img" aria-label={t.aria}>
      <defs>
        <marker id="spArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      <rect x="8" y="8" width="984" height="224" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {t.nodes.map((node, i) => {
        const x = x0 + i * (boxW + gap);
        const last = i === t.nodes.length - 1;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={boxW}
              height="102"
              rx="10"
              fill={last ? '#fef3c7' : '#ffffff'}
              stroke={last ? amber : navy}
              strokeWidth="2.5"
            />
            {node.title.map((line, j) => (
              <text key={`t${j}`} x={x + boxW / 2} y={y + 24 + j * 15} fontSize="11.5" fontWeight="700" fill={navy} textAnchor="middle">
                {line}
              </text>
            ))}
            {node.role.map((line, j) => (
              <text key={`r${j}`} x={x + boxW / 2} y={y + 58 + j * 14} fontSize="9.5" fill="#64748b" textAnchor="middle">
                {line}
              </text>
            ))}
            {i < t.nodes.length - 1 && (
              <line x1={x + boxW + 3} y1={y + 51} x2={x + boxW + gap - 3} y2={y + 51} stroke={amber} strokeWidth="3" markerEnd="url(#spArrow)" />
            )}
          </g>
        );
      })}

      {/* Rótulos das setas-chave — sob o fluxo, alinhados às suas setas */}
      <text x={x0 + (boxW + gap) + boxW + gap / 2} y={y + 124} fontSize="10" fontWeight="600" fill={navy} textAnchor="middle">
        {t.becomes}
      </text>
      <text x={x0 + 3 * (boxW + gap) + boxW + gap / 2} y={y + 124} fontSize="10" fontWeight="600" fill={navy} textAnchor="middle">
        {t.provenBy}
      </text>

      <text x="500" y="206" fontSize="13.5" fontWeight="600" fill={navy} textAnchor="middle">
        {t.caption}
      </text>
    </svg>
  );
}
