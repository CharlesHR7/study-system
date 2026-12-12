'use client';

// Ilustração ORIGINAL do Hangar 101 — REVISADA (VB-RC-1):
// três níveis em faixas empilhadas, cada uma com o ATOR no rótulo:
// Aeronautics Act — Parlamento; CARs — GOVERNADOR EM CONSELHO (quem faz
// os regulamentos, Aeronautics Act s. 4.9 — NÃO o Ministro, que administra
// e recomenda); Standards — incorporados por referência. Setas ROTULADAS
// ("habilita" / "incorpora por referência"), nunca nuas. Abaixo, FORA da
// pilha e em estilo tracejado/apagado, a faixa do material consultivo:
// orientação, não obrigatório, sem força de lei — NÃO é um quarto nível.
import { useLang } from '@/lib/i18n';

const L = {
  en: {
    aria: 'Diagram: the Canadian regulatory stack — the Aeronautics Act, made by Parliament, enables the Canadian Aviation Regulations, made by the Governor in Council, which incorporate the Standards by reference; below the stack, advisory material is guidance only, not mandatory and with no force of law',
    act: 'AERONAUTICS ACT — Parliament',
    actSub: 'the statute — creates the power to regulate',
    enables: 'enables',
    cars: 'CANADIAN AVIATION REGULATIONS (CARs) — Governor in Council',
    carsSub: 'the regulations — WHAT must be done · WHO is responsible',
    incorporates: 'incorporates by reference',
    std: 'STANDARDS — incorporated by reference',
    stdSub: 'the method — HOW compliance is achieved · equally mandatory',
    advisory: 'Advisory material — guidance, not mandatory, no force of law',
    footer: 'A standard named in a regulation has the same force as the regulation itself.',
  },
  pt: {
    aria: 'Diagrama: a pilha regulatória canadense — a Aeronautics Act, feita pelo Parlamento, habilita os Canadian Aviation Regulations, feitos pelo Governador em Conselho, que incorporam os Standards por referência; abaixo da pilha, o material consultivo é só orientação, não obrigatório e sem força de lei',
    act: 'AERONAUTICS ACT — Parlamento',
    actSub: 'a lei (estatuto) — cria o poder de regulamentar',
    enables: 'habilita',
    cars: 'CANADIAN AVIATION REGULATIONS (CARs) — Governador em Conselho',
    carsSub: 'os regulamentos — O QUE deve ser feito · QUEM é responsável',
    incorporates: 'incorpora por referência',
    std: 'STANDARDS — incorporados por referência',
    stdSub: 'o método — COMO a conformidade é alcançada · igualmente obrigatório',
    advisory: 'Material consultivo — orientação, não obrigatório, sem força de lei',
    footer: 'Um padrão (standard) nomeado num regulamento tem a mesma força do próprio regulamento.',
  },
  es: {
    aria: 'Diagrama: la pila regulatoria canadiense — la Aeronautics Act, dictada por el Parlamento, habilita los Canadian Aviation Regulations, dictados por el Gobernador en Consejo, que incorporan los Standards por referencia; debajo de la pila, el material consultivo es solo orientación, no obligatorio y sin fuerza de ley',
    act: 'AERONAUTICS ACT — Parlamento',
    actSub: 'la ley (estatuto) — crea el poder de reglamentar',
    enables: 'habilita',
    cars: 'CANADIAN AVIATION REGULATIONS (CARs) — Gobernador en Consejo',
    carsSub: 'los reglamentos — QUÉ debe hacerse · QUIÉN es responsable',
    incorporates: 'incorpora por referencia',
    std: 'STANDARDS — incorporados por referencia',
    stdSub: 'el método — CÓMO se logra el cumplimiento · igualmente obligatorio',
    advisory: 'Material consultivo — orientación, no obligatorio, sin fuerza de ley',
    footer: 'Un estándar nombrado en un reglamento tiene la misma fuerza que el propio reglamento.',
  },
  fr: {
    aria: 'Diagramme : la pile réglementaire canadienne — la Loi sur l’aéronautique, adoptée par le Parlement, habilite le Règlement de l’aviation canadien, pris par le gouverneur en conseil, qui incorpore les normes par renvoi ; sous la pile, le matériel consultatif n’est qu’une orientation, non obligatoire et sans force de loi',
    act: 'LOI SUR L’AÉRONAUTIQUE — Parlement',
    actSub: 'la loi — crée le pouvoir de réglementer',
    enables: 'habilite',
    cars: 'RÈGLEMENT DE L’AVIATION CANADIEN (RAC) — gouverneur en conseil',
    carsSub: 'les règlements — CE qui doit être fait · QUI est responsable',
    incorporates: 'incorpore par renvoi',
    std: 'NORMES — incorporées par renvoi',
    stdSub: 'la méthode — COMMENT la conformité est atteinte · également obligatoire',
    advisory: 'Matériel consultatif — orientation seulement, non obligatoire, sans force de loi',
    footer: 'Une norme nommée dans un règlement a la même force que le règlement lui-même.',
  },
} as const;

export default function CarsHierarchyDiagram({ className }: { className?: string }) {
  const { lang } = useLang();
  const t = L[lang];
  const navy = '#0d213f';
  const amber = '#d97706';

  return (
    <svg viewBox="0 0 640 372" className={className} role="img" aria-label={t.aria}>
      <defs>
        <marker id="chArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={amber} />
        </marker>
      </defs>

      <rect x="16" y="16" width="608" height="340" rx="18" fill="#f7f8fa" stroke="#d7dee8" strokeWidth="2" />

      {/* Nível 1 — a lei */}
      <rect x="120" y="36" width="400" height="52" rx="10" fill={navy} />
      <text x="320" y="59" fontSize="14.5" fill="#ffffff" fontWeight="700" textAnchor="middle">
        {t.act}
      </text>
      <text x="320" y="77" fontSize="10.5" fill="#cbd5e1" textAnchor="middle">
        {t.actSub}
      </text>

      <line x1="320" y1="88" x2="320" y2="108" stroke={amber} strokeWidth="3" markerEnd="url(#chArrow)" />
      <text x="332" y="103" fontSize="11.5" fontWeight="600" fill={navy}>
        {t.enables}
      </text>

      {/* Nível 2 — os regulamentos */}
      <rect x="52" y="110" width="536" height="56" rx="10" fill="#ffffff" stroke={navy} strokeWidth="3" />
      <text x="320" y="134" fontSize="13.5" fill={navy} fontWeight="700" textAnchor="middle">
        {t.cars}
      </text>
      <text x="320" y="153" fontSize="11" fill="#64748b" textAnchor="middle">
        {t.carsSub}
      </text>

      <line x1="320" y1="166" x2="320" y2="186" stroke={amber} strokeWidth="3" markerEnd="url(#chArrow)" />
      <text x="332" y="181" fontSize="11.5" fontWeight="600" fill={navy}>
        {t.incorporates}
      </text>

      {/* Nível 3 — os padrões */}
      <rect x="52" y="188" width="536" height="56" rx="10" fill="#fef3c7" stroke={amber} strokeWidth="2.5" />
      <text x="320" y="212" fontSize="14" fill={navy} fontWeight="700" textAnchor="middle">
        {t.std}
      </text>
      <text x="320" y="231" fontSize="11" fill="#92400e" textAnchor="middle">
        {t.stdSub}
      </text>

      {/* FORA da pilha — material consultivo (tracejado, apagado) */}
      <rect x="52" y="262" width="536" height="40" rx="10" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="7 5" />
      <text x="320" y="287" fontSize="12.5" fill="#64748b" fontWeight="600" textAnchor="middle">
        {t.advisory}
      </text>

      <text x="320" y="332" fontSize="12.5" fill={navy} textAnchor="middle" fontStyle="italic">
        {t.footer}
      </text>
    </svg>
  );
}
