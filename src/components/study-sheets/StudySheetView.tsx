'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, Check, ChevronDown, GraduationCap, X } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { SHEET_COURSES, sheetLicences, type StudySheet } from '@/lib/studySheets/data';
import {
  fixationQualifies,
  isMastered,
  loadStore,
  markSeen,
  recordQualifyingDay,
  saveStore,
  scheduleCard,
  seedCards,
  todayStr,
  type StudySheetsStore,
} from '@/lib/studySheets/progress';

// Leitor interativo de UMA Study Sheet. Formato post-it (20/dez/2026,
// ordem do Charles pós-demo Lockwire: "semelhantemente, com as cores
// da casa"): PAREDE de post-its colados — cada cartão independente,
// com a altura do seu próprio conteúdo, nada estica (correção do
// Charles ao print da prévia: a grelha de 3 colunas partilhava a
// linha e a coluna das pegadinhas gerava um vão gigante). Banda 1:
// caso + nota ao lado do diagrama (items-start). Faixa de números a
// toda a largura. Banda 2: pegadinhas em CSS columns — os cartões
// fluem e encaixam como post-its numa página. Cores SÓ da casa: cabeçalhos navy #0b1e3a com filete
// âmbar #f59e0b, cartão de pegadinha âmbar-soft #fef3c7 (o padrão de
// atenção da casa), barra de takeaway navy com a lição. Verde/
// vermelho apenas no feedback de respostas (convenção do motor de
// prática da casa). Conteúdo: caso real → nota → painel (ilustração
// numerada + diagrama técnico + como funciona, HTML da casa) →
// resumão Compass legado verbatim → pegadinhas → números → fixação
// com porquê na hora → cartões SRS → banco. Progresso local neste
// aparelho (lib/studySheets/progress), domínio ≥5/6 na 1ª tentativa
// em 2 dias.

const LABELS = {
  en: { caseTag: 'Real case', lesson: 'The lesson', readOriginal: 'Read the full case in the magazine', trainingRef: 'Reference card in Training', note: 'The note — what matters', legacyNote: 'The full summary — the original Compass text', legacyNoteSub: 'This sheet repackages the Compass summary — it does not replace it. Every unit of the original is here, word for word.', concepts: 'Key concepts (Compass)', formulas: 'Formulas & relations (Compass)', traps: 'Exam traps — where people fall', numbers: 'Numbers & pairs to memorise', fixation: 'Fixation — answer and see why, right away', done: 'Fixation complete', mastered: 'Sheet mastered', qualifyDay: 'Qualifying day recorded — one more day like this and the sheet is mastered', notYet: 'Not a qualifying day yet — the cards below bring the weak points back', review: 'Review cards', flip: 'Flip card', gotIt: 'I knew it', missed: 'I missed it', next: 'Next sheet', source: 'Source', bank: 'The bank trains — this topic’s questions', bankPractice: 'Practise this topic', bankTest: 'Topic mini-test', bankQuestions: 'questions linked to this sheet', bankNone: 'No bank questions are linked directly to this sheet yet — it still teaches the topic; the linked practice arrives with the bank mapping.', bankOfficial: 'Official pass rate', legacyTraps: 'The original Compass traps — the known failure points', legacySheet: 'Full original Compass sheet (legacy)', doneHere: 'questions done on this sheet', accuracyHere: 'accuracy', photoSee: 'What you see', photoWhy: 'Why it happened', photoExam: 'What the exam tests' },
  pt: { caseTag: 'Caso real', lesson: 'A lição', readOriginal: 'Ler o caso completo na revista', trainingRef: 'Cartão de referência no Training', note: 'A nota — o que importa', legacyNote: 'O resumão completo — texto Compass original', legacyNoteSub: 'Esta folha reembala o resumão Compass — não o substitui. Todas as unidades do original estão aqui, palavra por palavra.', concepts: 'Conceitos-chave (Compass)', formulas: 'Fórmulas e relações (Compass)', traps: 'Pegadinhas de prova — onde a galera cai', numbers: 'Números e pares pra decorar', fixation: 'Fixação — responde e vê o porquê na hora', done: 'Fixação completa', mastered: 'Folha dominada', qualifyDay: 'Dia válido registado — mais um dia assim e a folha está dominada', notYet: 'Ainda não foi um dia válido — os cartões abaixo trazem os pontos fracos de volta', review: 'Cartões de revisão', flip: 'Virar cartão', gotIt: 'Eu sabia', missed: 'Errei', next: 'Próxima folha', source: 'Fonte', bank: 'O banco treina — questões deste tópico', bankPractice: 'Praticar este tópico', bankTest: 'Mini-simulado do tópico', bankQuestions: 'questões ligadas a esta folha', bankNone: 'Ainda não há questões do banco ligadas diretamente a esta folha — ela ensina o tópico na mesma; a prática ligada chega com o mapeamento do banco.', bankOfficial: 'Aprovação oficial', legacyTraps: 'As pegadinhas do Compass original — os pontos de falha conhecidos', legacySheet: 'Folha Compass original completa (legado)', doneHere: 'questões feitas nesta folha', accuracyHere: 'precisão', photoSee: 'O que vês', photoWhy: 'Por que aconteceu', photoExam: 'O que a prova cobra' },
  es: { caseTag: 'Caso real', lesson: 'La lección', readOriginal: 'Leer el caso completo en la revista', trainingRef: 'Tarjeta de referencia en Training', note: 'La nota — lo que importa', legacyNote: 'El resumen completo — texto Compass original', legacyNoteSub: 'Esta ficha reempaqueta el resumen Compass — no lo sustituye. Todas las unidades del original están aquí, palabra por palabra.', concepts: 'Conceptos clave (Compass)', formulas: 'Fórmulas y relaciones (Compass)', traps: 'Trampas de examen — donde la gente cae', numbers: 'Números y pares para memorizar', fixation: 'Fijación — responde y ve el porqué al momento', done: 'Fijación completa', mastered: 'Ficha dominada', qualifyDay: 'Día válido registrado — un día más así y la ficha está dominada', notYet: 'Aún no fue un día válido — las tarjetas de abajo traen los puntos débiles de vuelta', review: 'Tarjetas de repaso', flip: 'Girar tarjeta', gotIt: 'Lo sabía', missed: 'Fallé', next: 'Ficha siguiente', source: 'Fuente', bank: 'El banco entrena — preguntas de este tema', bankPractice: 'Practicar este tema', bankTest: 'Mini-simulacro del tema', bankQuestions: 'preguntas vinculadas a esta ficha', bankNone: 'Aún no hay preguntas del banco vinculadas directamente a esta ficha — igual enseña el tema; la práctica vinculada llega con el mapeo del banco.', bankOfficial: 'Aprobación oficial', legacyTraps: 'Las trampas del Compass original — los puntos de fallo conocidos', legacySheet: 'Ficha Compass original completa (legado)', doneHere: 'preguntas hechas en esta ficha', accuracyHere: 'precisión', photoSee: 'Lo que ves', photoWhy: 'Por qué pasó', photoExam: 'Lo que pide el examen' },
  fr: { caseTag: 'Cas réel', lesson: 'La leçon', readOriginal: 'Lire le cas complet dans le magazine', trainingRef: 'Carte de référence dans Training', note: 'La note — ce qui compte', legacyNote: 'Le résumé complet — texte Compass original', legacyNoteSub: 'Cette fiche reconditionne le résumé Compass — elle ne le remplace pas. Toutes les unités de l’original sont ici, mot pour mot.', concepts: 'Concepts clés (Compass)', formulas: 'Formules et relations (Compass)', traps: 'Pièges d’examen — là où on tombe', numbers: 'Nombres et paires à mémoriser', fixation: 'Fixation — réponds et vois pourquoi, tout de suite', done: 'Fixation terminée', mastered: 'Fiche maîtrisée', qualifyDay: 'Journée valide enregistrée — encore un jour comme ça et la fiche est maîtrisée', notYet: 'Pas encore une journée valide — les cartes ci-dessous ramènent les points faibles', review: 'Cartes de révision', flip: 'Retourner la carte', gotIt: 'Je savais', missed: 'Raté', next: 'Fiche suivante', source: 'Source', bank: 'La banque entraîne — les questions de ce sujet', bankPractice: 'Pratiquer ce sujet', bankTest: 'Mini-test du sujet', bankQuestions: 'questions liées à cette fiche', bankNone: 'Aucune question de la banque n’est encore liée directement à cette fiche — elle enseigne le sujet quand même; la pratique liée arrive avec le mapping de la banque.', bankOfficial: 'Réussite officielle', legacyTraps: 'Les pièges du Compass original — les points d’échec connus', legacySheet: 'Fiche Compass originale complète (héritage)', doneHere: 'questions faites sur cette fiche', accuracyHere: 'précision', photoSee: 'Ce que tu vois', photoWhy: "Pourquoi c'est arrivé", photoExam: "Ce que l'examen demande" },
} as const;

/** Cabeçalho post-it da casa: barra navy com filete âmbar à esquerda. */
function PostItHead({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-l-[5px] border-amber-400 bg-[#0b1e3a] px-4 py-2.5">
      <h3 className="font-display text-[13px] font-extrabold uppercase leading-snug tracking-[0.16em] text-white">
        {children}
      </h3>
    </div>
  );
}

/** Cartão post-it da casa: uma ideia, cabeçalho navy/âmbar, corpo branco. */
function PostIt({
  title,
  children,
  className = '',
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.08)] ${className}`}
    >
      <PostItHead>{title}</PostItHead>
      <div className="p-4 md:p-5">{children}</div>
    </section>
  );
}

export default function StudySheetView({
  sheet,
  nextHref,
  legacyHref,
}: {
  sheet: StudySheet;
  nextHref?: string;
  /** Rota da folha Compass original completa (legado como reserva). */
  legacyHref?: string;
}) {
  const { lang } = useLang();
  const L = LABELS[lang] || LABELS.en;
  const [store, setStore] = useState<StudySheetsStore>(() => loadStore());
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [openUnits, setOpenUnits] = useState<Record<number, boolean>>({ 0: true });
  const today = todayStr();

  const firstResults = useMemo(
    () =>
      sheet.fixation.map((f, i) => ({
        ok: answers[i] !== undefined ? answers[i] === f.answer : false,
        answered: answers[i] !== undefined,
      })),
    [answers, sheet.fixation],
  );
  const answeredCount = firstResults.filter((r) => r.answered).length;
  const complete = answeredCount === sheet.fixation.length;
  const qualifies = complete && fixationQualifies(firstResults);
  const mastered = isMastered(store, sheet.id);

  const persist = (next: StudySheetsStore) => {
    setStore(next);
    saveStore(next);
  };

  // Abrir a folha marca-a como lida (alimenta os contadores do
  // cabeçalho de curso no índice — folhas lidas deste aparelho).
  useEffect(() => {
    setStore((prev) => {
      const next = markSeen(prev, sheet.id, todayStr());
      if (next !== prev) saveStore(next);
      return next;
    });
  }, [sheet.id]);

  // Barra compacta de curso: curso principal desta folha + contadores
  // dela (telemetria local: questões feitas e precisão).
  const course = SHEET_COURSES[sheetLicences(sheet.id)[0]];
  const sheetEvents = store.telemetry.filter((t) => t.sheetId === sheet.id);
  const sheetAccuracy = sheetEvents.length
    ? Math.round((sheetEvents.filter((t) => t.ok).length / sheetEvents.length) * 100)
    : null;

  const answer = (qi: number, oi: number) => {
    if (answers[qi] !== undefined) return;
    const nextAnswers = { ...answers, [qi]: oi };
    setAnswers(nextAnswers);
    const ok = oi === sheet.fixation[qi].answer;
    let next: StudySheetsStore = {
      ...store,
      telemetry: [
        ...store.telemetry.slice(-2000),
        { sheetId: sheet.id, qIndex: qi, ok, trapType: null, ts: Date.now() },
      ],
    };
    if (Object.keys(nextAnswers).length === sheet.fixation.length) {
      const results = sheet.fixation.map((f, i) => ({ ok: nextAnswers[i] === f.answer }));
      const missedCards = new Set<number>();
      results.forEach((r, i) => {
        if (!r.ok) missedCards.add(i);
      });
      next = seedCards(next, sheet.id, sheet.cards.length, missedCards, today);
      next = recordQualifyingDay(next, sheet.id, today, fixationQualifies(results));
    }
    persist(next);
  };

  const gradeCard = (ci: number, correct: boolean) => {
    const key = `${sheet.id}:${ci}`;
    const next = {
      ...store,
      cards: { ...store.cards, [key]: scheduleCard(store.cards[key], correct, today) },
    };
    persist(next);
    setFlipped((f) => ({ ...f, [ci]: false }));
  };

  return (
    <div className="space-y-4">
      {/* Barra compacta de curso (20/dez/2026 — versão compacta do
          cabeçalho de curso do índice): nome do curso + mundo da
          folha, factos do exame quando a casa os tem, e os
          contadores desta folha. */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-[16px] bg-[#0b1e3a] px-4 py-3 text-white">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
          {course.name} · {sheet.world}
        </span>
        {course.examFacts ? (
          <span className="text-xs text-slate-300">
            {lang === 'pt' ? course.examFacts.pt : course.examFacts.en}
          </span>
        ) : null}
        <span className="ml-auto font-mono text-xs text-slate-200">
          {sheetEvents.length} {L.doneHere}
          {sheetAccuracy !== null ? ` · ${sheetAccuracy}% ${L.accuracyHere}` : ''}
        </span>
      </div>

      {/* Banda 1 da parede: caso + nota ao lado do diagrama, cada
          cartão com a altura do seu conteúdo (items-start — a linha
          da grelha NÃO estica ninguém). Em ecrã estreito empilha na
          ordem caso → nota → diagrama. */}
      <div className="grid items-start gap-4 lg:grid-cols-12">
        {/* Coluna esquerda */}
        <div className="space-y-4 lg:col-span-4">
          {/* Caso real — o porquê de estudar isto */}
          <PostIt title={L.caseTag}>
            <h4 className="font-display text-[16px] font-extrabold leading-snug text-[#0b1e3a]">
              {sheet.case.title}
            </h4>
            <p className="mt-2 text-[14.5px] leading-relaxed text-slate-700">{sheet.case.text}</p>
            {sheet.casePhoto ? (
              <figure className="mt-3">
                {/* Foto real do caso (registo de mídia verificado
                    PD/CC/OGL) com legenda que ensina em 3 partes:
                    o que vês → por que aconteceu → o que a prova
                    cobra. Nunca decoração: a legenda liga a foto ao
                    conceito da folha. */}
                <img
                  src={sheet.casePhoto.src}
                  alt={lang === 'en' ? sheet.casePhoto.see.en : sheet.casePhoto.see.pt}
                  loading="lazy"
                  className="w-full rounded-lg border border-slate-200 object-cover"
                />
                <figcaption className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-slate-600">
                  <span className="block">
                    <strong className="font-bold text-[#0b1e3a]">{L.photoSee}:</strong>{' '}
                    {lang === 'en' ? sheet.casePhoto.see.en : sheet.casePhoto.see.pt}
                  </span>
                  <span className="block">
                    <strong className="font-bold text-[#0b1e3a]">{L.photoWhy}:</strong>{' '}
                    {lang === 'en' ? sheet.casePhoto.why.en : sheet.casePhoto.why.pt}
                  </span>
                  <span className="block">
                    <strong className="font-bold text-[#92400e]">{L.photoExam}:</strong>{' '}
                    {lang === 'en' ? sheet.casePhoto.exam.en : sheet.casePhoto.exam.pt}
                  </span>
                  <span className="block pt-0.5 text-[11px] text-slate-400">
                    <a
                      href={sheet.casePhoto.page}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-slate-300 underline-offset-2 hover:text-slate-600"
                    >
                      {lang === 'en' ? sheet.casePhoto.credit.en : sheet.casePhoto.credit.pt}
                    </a>
                  </span>
                </figcaption>
              </figure>
            ) : null}
            <p className="mt-3 text-xs text-slate-500">
              {L.source}: {sheet.case.source}
            </p>
            {sheet.caseLink.page ? (
              <div className="mt-3 space-y-1.5 text-sm">
                <a
                  href={sheet.caseLink.page}
                  className="block font-semibold text-[#b45309] underline decoration-amber-500/50 underline-offset-4 hover:text-[#92400e]"
                >
                  {L.readOriginal} →
                </a>
                {sheet.caseLink.training ? (
                  <span className="block text-slate-600">
                    {L.trainingRef}: {sheet.caseLink.training}
                  </span>
                ) : null}
              </div>
            ) : null}
          </PostIt>

          {/* A nota — o que importa */}
          <PostIt title={L.note}>
            <ul className="space-y-2.5">
              {sheet.note.map((n, i) => (
                <li key={i} className="flex gap-2.5 text-[14.5px] leading-relaxed text-slate-700">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </PostIt>
        </div>

        {/* O painel (diagrama) — a peça central da folha */}
        <div className="lg:col-span-8">
          <div dangerouslySetInnerHTML={{ __html: sheet.diagram }} />
        </div>
      </div>

      {/* Faixa de números — a toda a largura, altura só do conteúdo */}
      <section className="rounded-[20px] bg-[#0b1e3a] p-4 text-white md:p-5">
            <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.16em] text-amber-400">
              {L.numbers}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {sheet.numbers.map((n, i) => (
                <span
                  key={i}
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[13px]"
                >
                  {n}
                </span>
              ))}
            </div>
      </section>

      {/* Banda 2 — parede de post-its das pegadinhas (âmbar-soft da
          casa): CSS columns — cada cartão flui e encaixa com a
          altura do seu conteúdo, como post-its colados numa página;
          nenhum estica nem gera vão. */}
      <div className="columns-1 gap-4 md:columns-2">
        <section className="mb-4 break-inside-avoid overflow-hidden rounded-[20px] border-2 border-[#f59e0b] bg-[#fef3c7] shadow-[0_8px_28px_rgba(13,33,63,0.08)]">
            <div className="flex items-center gap-2 border-b border-[#f59e0b]/60 px-4 py-3">
              <AlertTriangle className="h-5 w-5 shrink-0 text-[#d97706]" />
              <h3 className="font-display text-[13px] font-extrabold uppercase leading-snug tracking-[0.14em] text-[#92400e]">
                {L.traps}
              </h3>
            </div>
            <div className="space-y-2.5 p-4">
              {sheet.traps.map((tr, i) => (
                <div key={i} className="rounded-xl border-l-4 border-[#f59e0b] bg-white/80 px-3.5 py-3">
                  <div className="text-sm font-bold text-[#92400e]">{tr.title}</div>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-700">{tr.text}</p>
                </div>
              ))}
            </div>
        </section>

        {/* Post-it separado: as pegadinhas do Compass original —
            cartão próprio na parede, encaixa ao lado do das novas */}
        {sheet.legacyTraps?.length ? (
          <section className="mb-4 break-inside-avoid overflow-hidden rounded-[20px] border-2 border-[#f59e0b] bg-[#fef3c7] shadow-[0_8px_28px_rgba(13,33,63,0.08)]">
            <div className="flex items-center gap-2 border-b border-[#f59e0b]/60 px-4 py-3">
              <AlertTriangle className="h-5 w-5 shrink-0 text-[#d97706]" />
              <h3 className="font-display text-[13px] font-extrabold uppercase leading-snug tracking-[0.14em] text-[#92400e]">
                {L.legacyTraps}
              </h3>
            </div>
            <ul className="space-y-2 p-4">
              {sheet.legacyTraps.map((t, i) => (
                <li key={i} className="flex gap-2.5 text-[14px] leading-relaxed text-[#92400e]">
                  <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d97706]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      {/* Barra de takeaway navy — a lição da folha */}
      <div className="flex flex-col gap-1.5 rounded-[16px] bg-[#0b1e3a] px-5 py-4 md:flex-row md:items-center md:gap-4">
        <span className="shrink-0 font-display text-[12px] font-extrabold uppercase tracking-[0.18em] text-amber-400">
          {L.lesson}
        </span>
        <p className="font-display text-[16px] font-bold uppercase leading-snug tracking-wide text-white">
          {sheet.case.lesson}
        </p>
      </div>

      {/* O resumão completo — texto Compass original (a base da folha) */}
      {sheet.legacyUnits?.length ? (
        <PostIt title={L.legacyNote}>
          <p className="text-sm leading-relaxed text-slate-500">{L.legacyNoteSub}</p>
          <div className="mt-4 space-y-3">
            {sheet.legacyUnits.map((u, ui) => {
              const isOpen = !!openUnits[ui];
              return (
                <div key={ui} className="overflow-hidden rounded-2xl border border-[#eef1f5] bg-slate-50/60">
                  <button
                    type="button"
                    onClick={() => setOpenUnits((o) => ({ ...o, [ui]: !o[ui] }))}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-100/70"
                  >
                    <span className="min-w-0 flex-1 text-[15px] font-semibold text-[#0b1e3a]">{u.title}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen ? (
                    <ul className="list-disc space-y-2 border-t border-[#eef1f5] px-5 py-4 pl-9 text-[15px] leading-relaxed text-slate-700">
                      {u.items.map((it, ii) => (
                        <li key={ii}>{it}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              );
            })}
          </div>

          {sheet.legacyConcepts?.length ? (
            <div className="mt-6">
              <h4 className="font-display text-base font-extrabold text-[#0b1e3a]">{L.concepts}</h4>
              <dl className="mt-3 space-y-2.5">
                {sheet.legacyConcepts.map((c, ci) => (
                  <div key={ci} className="text-[15px] leading-relaxed text-slate-700">
                    {c.term ? <dt className="inline font-bold text-[#0b1e3a]">{c.term} — </dt> : null}
                    <dd className="inline">{c.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {sheet.legacyFormulas ? (
            <div className="mt-6">
              <h4 className="font-display text-base font-extrabold text-[#0b1e3a]">{L.formulas}</h4>
              {sheet.legacyFormulas.rows?.length ? (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full border-collapse text-sm leading-relaxed text-slate-700">
                    {sheet.legacyFormulas.header ? (
                      <thead>
                        <tr>
                          {sheet.legacyFormulas.header.map((h, hi) => (
                            <th key={hi} className="border-b-2 border-slate-200 px-2.5 py-2 text-left font-bold text-[#0b1e3a]">{h}</th>
                          ))}
                        </tr>
                      </thead>
                    ) : null}
                    <tbody>
                      {sheet.legacyFormulas.rows.map((r, ri) => (
                        <tr key={ri}>
                          {r.map((cell, ci2) => (
                            <td key={ci2} className="border-b border-slate-100 px-2.5 py-2 align-top">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              {sheet.legacyFormulas.items?.length ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-700">
                  {sheet.legacyFormulas.items.map((it, ii) => (
                    <li key={ii}>{it}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </PostIt>
      ) : null}

      {/* Fixação */}
      <PostIt title={L.fixation}>
        <div className="space-y-5">
          {sheet.fixation.map((f, qi) => {
            const chosen = answers[qi];
            return (
              <div key={qi} className="rounded-2xl bg-slate-50 px-4 py-4">
                <p className="font-medium text-[#0b1e3a]">
                  {qi + 1}. {f.q}
                </p>
                <div className="mt-2.5 space-y-2">
                  {f.options.map((opt, oi) => {
                    const isChosen = chosen === oi;
                    const isRight = f.answer === oi;
                    const showState = chosen !== undefined;
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={showState}
                        onClick={() => answer(qi, oi)}
                        className={`flex w-full items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                          showState && isRight
                            ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900'
                            : showState && isChosen
                              ? 'border-red-400 bg-red-50 text-red-900'
                              : 'border-slate-200 bg-white hover:border-amber-400'
                        }`}
                      >
                        <span className="flex-1">{opt}</span>
                        {showState && isRight ? <Check className="h-4 w-4 shrink-0" /> : null}
                        {showState && isChosen && !isRight ? <X className="h-4 w-4 shrink-0" /> : null}
                      </button>
                    );
                  })}
                </div>
                {chosen !== undefined ? (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{f.why}</p>
                ) : null}
              </div>
            );
          })}
        </div>
        {complete ? (
          <div
            className={`mt-5 rounded-2xl px-4 py-3 text-[15px] font-medium ${
              mastered
                ? 'bg-emerald-100 text-emerald-900'
                : qualifies
                  ? 'bg-[#fef3c7] text-[#92400e]'
                  : 'bg-slate-100 text-slate-700'
            }`}
          >
            {L.done}: {firstResults.filter((r) => r.ok).length}/{sheet.fixation.length}.{' '}
            {mastered ? L.mastered : qualifies ? L.qualifyDay : L.notYet}
          </div>
        ) : null}
      </PostIt>

      {/* Cartões SRS desta folha */}
      <PostIt title={L.review}>
        <div className="grid gap-3 md:grid-cols-2">
          {sheet.cards.map((c, ci) => (
            <div key={ci} className="rounded-2xl bg-slate-50 px-4 py-4">
              <p className="text-[15px] font-medium text-[#0b1e3a]">{c.front}</p>
              {flipped[ci] ? (
                <>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.back}</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => gradeCard(ci, true)}
                      className="rounded-full bg-emerald-600 px-3.5 py-1.5 text-sm font-semibold text-white"
                    >
                      {L.gotIt}
                    </button>
                    <button
                      type="button"
                      onClick={() => gradeCard(ci, false)}
                      className="rounded-full bg-red-500 px-3.5 py-1.5 text-sm font-semibold text-white"
                    >
                      {L.missed}
                    </button>
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setFlipped((f) => ({ ...f, [ci]: true }))}
                  className="mt-3 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-[#0b1e3a]"
                >
                  {L.flip}
                </button>
              )}
            </div>
          ))}
        </div>
      </PostIt>

      {/* O banco treina — prática das questões deste tópico (sheetIds) */}
      <section className="overflow-hidden rounded-[20px] bg-[#0b1e3a] text-white shadow-[0_8px_28px_rgba(13,33,63,0.08)]">
        <div className="border-l-[5px] border-amber-400 px-5 pt-4 md:px-6">
          <h3 className="flex items-center gap-2 font-display text-[13px] font-extrabold uppercase tracking-[0.16em]">
            <GraduationCap className="h-5 w-5 text-amber-400" /> {L.bank}
          </h3>
        </div>
        <div className="p-5 pt-3 md:p-6 md:pt-3">
          {sheet.errorBasis?.official ? (
            <p className="text-sm leading-relaxed text-slate-300">
              {L.bankOfficial}: {sheet.errorBasis.official.exams.map((e) => `${e.exam} ${String(e.pass).replace('.', ',')}%`).join(' · ')}{' '}
              <span className="text-slate-400">({sheet.errorBasis.official.exams[0].source})</span>
            </p>
          ) : null}
          {sheet.bankLinks?.length ? (
            <div className="mt-3 space-y-3">
              <p className="text-[15px] text-slate-200">
                <b>{sheet.bankTotal}</b> {L.bankQuestions}.
              </p>
              {sheet.bankLinks.map((b) => (
                <div key={`${b.license}-${b.module}`} className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-white/5 px-4 py-3">
                  <span className="min-w-0 flex-1 text-[15px] font-medium">
                    {b.label} <span className="text-slate-400">· {b.count}</span>
                  </span>
                  <Link
                    href={`${b.route}?sheet=${encodeURIComponent(sheet.id)}`}
                    className="rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-[#0b1e3a]"
                  >
                    {L.bankPractice}
                  </Link>
                  <Link
                    href={`${b.route}?sheet=${encodeURIComponent(sheet.id)}&mode=test`}
                    className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white"
                  >
                    {L.bankTest}
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{L.bankNone}</p>
          )}
          {sheet.legacyBankNote ? (
            <p className="mt-4 text-xs leading-relaxed text-slate-400">{sheet.legacyBankNote}</p>
          ) : null}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {legacyHref ? (
          <Link href={legacyHref} className="text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            {L.legacySheet} →
          </Link>
        ) : (
          <span />
        )}
        {nextHref ? (
          <Link
            href={nextHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-5 py-2.5 font-semibold text-white"
          >
            {L.next} <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
