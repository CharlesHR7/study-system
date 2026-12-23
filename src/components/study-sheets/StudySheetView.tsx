'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  GraduationCap,
  List,
  Maximize,
  Minus,
  Plus,
  Search,
  X,
} from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { SHEET_COURSES, sheetLicences, type StudySheet } from '@/lib/studySheets/data';
import { SHEET_SOURCES } from '@/lib/stitching/sheetSources';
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

// Leitor das Study Sheets no padrão aprovado (20/dez/2026 — mockup
// P05 aprovado pelo Charles: "é disso que eu estou falando"): a
// folha é uma PÁGINA DESENHADA de formato fixo dentro da moldura do
// leitor (voltar · índice do volume com busca · título + "Página N
// de 2" · zoom · tela cheia), não uma parede de cartões. Página 1:
// cabeçalho desenhado (bloco do código + programa, título, linha do
// programa e selo), grelha de 3 colunas — caso real e a ideia | o
// painel com a nota manuscrita azul | a armadilha âmbar e os
// números —, barra navy de takeaway e rodapé com marca, programa e
// número da página. Página 2: o resumão Compass legado verbatim (a
// base da folha — legacyUnits), a fixação com feedback dividido
// (por que está certa + a armadilha por trás, das traps da folha) e
// o caminho de volta à página 1, os cartões SRS e a ligação ao
// banco (bankLinks). As pegadinhas legadas (legacyTraps) vivem na
// página 1, no cartão âmbar. Progresso local neste aparelho
// (lib/studySheets/progress): domínio = fixação ≥5/6 na 1ª tentativa
// em 2 dias diferentes.

const LABELS = {
  en: { caseTag: 'The real case', idea: 'The idea', covers: 'What it covers', lesson: 'The takeaway', readOriginal: 'Read the full case in the magazine', trainingRef: 'Reference card in Training', note: 'The note — what matters', legacyNote: 'The full summary — the complete course text', legacyNoteSub: 'This sheet presents the full course summary — every unit of the original is here, word for word.', concepts: 'Key concepts', formulas: 'Formulas & relations', traps: 'Exam trap!', numbers: 'Numbers to memorize', fixation: 'Fixation — answer and see why, right away', whyRight: 'Why it is right', whyTrap: 'The trap behind this question', backToSheet: 'Review on page 1', done: 'Fixation complete', mastered: 'Sheet mastered', qualifyDay: 'Qualifying day recorded — one more day like this and the sheet is mastered', notYet: 'Not a qualifying day yet — the cards below bring the weak points back', review: 'Review cards', flip: 'Flip card', gotIt: 'I knew it', missed: 'I missed it', next: 'Next sheet', source: 'Source', bank: 'The bank trains — this topic’s questions', bankPractice: 'Practice this topic', bankTest: 'Topic mini-test', bankQuestions: 'questions linked to this sheet', bankNone: 'No bank questions are linked directly to this sheet yet — it still teaches the topic; the linked practice arrives with the bank mapping.', bankOfficial: 'Official pass rate', legacyTraps: 'From the original sheet', legacySheet: 'Full original sheet', doneHere: 'questions done on this sheet', accuracyHere: 'accuracy', photoSee: 'What you see', photoWhy: 'Why it happened', photoExam: 'What the exam tests', page: 'Page', of: 'of', back: 'Back', index: 'Index', searchVolume: 'Search this volume…', allPages: 'All pages', read: 'read', prevPage: 'Previous page', nextPage: 'Next page', page2Title: 'Go deeper — the full summary, the fixation and the review', fromCourse: 'From the course', moreCourses: 'more in other courses', sourcesTitle: 'Primary sources', sourcesRule: 'This sheet is the deep dive — it is not the bottom of the well. For anything beyond it, go to the primary sources:' },
  pt: { caseTag: 'O caso real', idea: 'A ideia', covers: 'O que abrange', lesson: 'Para levar daqui', readOriginal: 'Ler o caso completo na revista', trainingRef: 'Cartão de referência no Training', note: 'A nota — o que importa', legacyNote: 'O resumão completo — o texto completo do curso', legacyNoteSub: 'Esta folha apresenta o resumão completo do curso. Todas as unidades do original estão aqui, palavra por palavra.', concepts: 'Conceitos-chave', formulas: 'Fórmulas e relações', traps: 'Armadilha de prova!', numbers: 'Números para decorar', fixation: 'Fixação — responda e veja o porquê na hora', whyRight: 'Por que está certa', whyTrap: 'A armadilha por trás desta questão', backToSheet: 'Rever na página 1', done: 'Fixação completa', mastered: 'Folha dominada', qualifyDay: 'Dia válido registrado — mais um dia assim e a folha está dominada', notYet: 'Ainda não foi um dia válido — os cartões abaixo trazem os pontos fracos de volta', review: 'Cartões de revisão', flip: 'Virar cartão', gotIt: 'Eu sabia', missed: 'Errei', next: 'Próxima folha', source: 'Fonte', bank: 'O banco treina — questões deste tópico', bankPractice: 'Praticar este tópico', bankTest: 'Mini-simulado do tópico', bankQuestions: 'questões ligadas a esta folha', bankNone: 'Ainda não há questões do banco ligadas diretamente a esta folha — ela ensina o tópico do mesmo jeito; a prática ligada chega com o mapeamento do banco.', bankOfficial: 'Aprovação oficial', legacyTraps: 'Da folha original', legacySheet: 'Folha original completa', doneHere: 'questões feitas nesta folha', accuracyHere: 'precisão', photoSee: 'O que você vê', photoWhy: 'Por que aconteceu', photoExam: 'O que a prova cobra', page: 'Página', of: 'de', back: 'Voltar', index: 'Índice', searchVolume: 'Pesquisar neste volume…', allPages: 'Todas as páginas', read: 'lida', prevPage: 'Página anterior', nextPage: 'Próxima página', page2Title: 'Aprofundar — o resumão completo, a fixação e a revisão', fromCourse: 'Do curso', moreCourses: 'mais noutros cursos', sourcesTitle: 'Fontes primárias', sourcesRule: 'Esta folha é o deep dive — não é o fundo do poço. Para ir além dela, consulta as fontes primárias:' },
  es: { caseTag: 'El caso real', idea: 'La idea', covers: 'Qué abarca', lesson: 'Para llevarte', readOriginal: 'Leer el caso completo en la revista', trainingRef: 'Tarjeta de referencia en Training', note: 'La nota — lo que importa', legacyNote: 'El resumen completo — el texto completo del curso', legacyNoteSub: 'Esta ficha presenta el resumen completo del curso. Todas las unidades del original están aquí, palabra por palabra.', concepts: 'Conceptos clave', formulas: 'Fórmulas y relaciones', traps: '¡Trampa de examen!', numbers: 'Números para memorizar', fixation: 'Fijación — responde y ve el porqué al momento', whyRight: 'Por qué es correcta', whyTrap: 'La trampa detrás de esta pregunta', backToSheet: 'Repasar en la página 1', done: 'Fijación completa', mastered: 'Ficha dominada', qualifyDay: 'Día válido registrado — un día más así y la ficha está dominada', notYet: 'Todavía no fue un día válido — las tarjetas de abajo traen los puntos débiles de vuelta', review: 'Tarjetas de repaso', flip: 'Girar tarjeta', gotIt: 'Lo sabía', missed: 'Fallé', next: 'Ficha siguiente', source: 'Fuente', bank: 'El banco entrena — preguntas de este tema', bankPractice: 'Practicar este tema', bankTest: 'Mini-simulacro del tema', bankQuestions: 'preguntas vinculadas a esta ficha', bankNone: 'Todavía no hay preguntas del banco vinculadas directamente a esta ficha — igual enseña el tema; la práctica vinculada llega con el mapeo del banco.', bankOfficial: 'Aprobación oficial', legacyTraps: 'De la ficha original', legacySheet: 'Ficha original completa', doneHere: 'preguntas hechas en esta ficha', accuracyHere: 'precisión', photoSee: 'Lo que ves', photoWhy: 'Por qué pasó', photoExam: 'Lo que pide el examen', page: 'Página', of: 'de', back: 'Volver', index: 'Índice', searchVolume: 'Buscar en este volumen…', allPages: 'Todas las páginas', read: 'leída', prevPage: 'Página anterior', nextPage: 'Página siguiente', page2Title: 'Profundizar — el resumen completo, la fijación y el repaso', fromCourse: 'Desde el curso', moreCourses: 'más en otros cursos', sourcesTitle: 'Fuentes primarias', sourcesRule: 'Esta hoja es el deep dive, no el fondo del pozo. Para ir más allá, consulta las fuentes primarias:' },
  fr: { caseTag: 'Le cas réel', idea: 'L’idée', covers: 'Ce que ça couvre', lesson: 'À retenir', readOriginal: 'Lire le cas complet dans le magazine', trainingRef: 'Carte de référence dans Training', note: 'La note — ce qui compte', legacyNote: 'Le résumé complet — le texte complet du cours', legacyNoteSub: 'Cette fiche présente le résumé complet du cours. Toutes les unités de l’original sont ici, mot pour mot.', concepts: 'Concepts clés', formulas: 'Formules et relations', traps: 'Piège d’examen !', numbers: 'Nombres à mémoriser', fixation: 'Fixation — réponds et vois pourquoi, tout de suite', whyRight: 'Pourquoi c’est juste', whyTrap: 'Le piège derrière cette question', backToSheet: 'Revoir à la page 1', done: 'Fixation terminée', mastered: 'Fiche maîtrisée', qualifyDay: 'Journée valide enregistrée — encore un jour comme ça et la fiche est maîtrisée', notYet: 'Pas encore une journée valide — les cartes ci-dessous ramènent les points faibles', review: 'Cartes de révision', flip: 'Retourner la carte', gotIt: 'Je savais', missed: 'Raté', next: 'Fiche suivante', source: 'Source', bank: 'La banque entraîne — les questions de ce sujet', bankPractice: 'Pratiquer ce sujet', bankTest: 'Mini-test du sujet', bankQuestions: 'questions liées à cette fiche', bankNone: 'Aucune question de la banque n’est encore liée directement à cette fiche — elle enseigne le sujet quand même ; la pratique liée arrive avec le mapping de la banque.', bankOfficial: 'Réussite officielle', legacyTraps: 'De la fiche originale', legacySheet: 'Fiche originale complète', doneHere: 'questions faites sur cette fiche', accuracyHere: 'précision', photoSee: 'Ce que tu vois', photoWhy: "Pourquoi c'est arrivé", photoExam: "Ce que l'examen demande", page: 'Page', of: 'sur', back: 'Retour', index: 'Index', searchVolume: 'Rechercher dans ce volume…', allPages: 'Toutes les pages', read: 'lue', prevPage: 'Page précédente', nextPage: 'Page suivante', page2Title: 'Approfondir — le résumé complet, la fixation et la révision', fromCourse: 'Depuis le cours', moreCourses: 'de plus dans d’autres cours', sourcesTitle: 'Sources primaires', sourcesRule: 'Cette fiche est le deep dive — pas le fond du puits. Pour aller plus loin, consultez les sources primaires :' },
} as const;

/** Cartão da página desenhada: cabeçalho navy com filete âmbar. */
function PageCard({
  title,
  children,
  amber = false,
}: {
  title: string;
  children: React.ReactNode;
  amber?: boolean;
}) {
  if (amber) {
    return (
      <section className="overflow-hidden rounded-[14px] border-2 border-[#f59e0b] bg-[#fef3c7]">
        <div className="flex items-center gap-2 border-b border-[#f59e0b]/60 px-4 py-2.5">
          <AlertTriangle className="h-4 w-4 shrink-0 text-[#d97706]" />
          <h3 className="font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#92400e]">
            {title}
          </h3>
        </div>
        <div className="p-4">{children}</div>
      </section>
    );
  }
  return (
    <section className="overflow-hidden rounded-[14px] border border-[#e3ddcb] bg-white">
      <div className="bg-[#0b1e3a] px-4 py-2.5">
        <h3 className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-white">
          {title}
        </h3>
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

export type ReaderIndexItem = { id: string; title: string; href: string };
export type ReaderContext = {
  /** Programa do volume (ex.: FAA-H-8083-32B). */
  programme: string;
  /** Nome do volume (ex.: Powerplant). */
  volumeTitle: string;
  /** Rota de volta (a página do volume). */
  backHref: string;
  /** Folhas do volume, para o índice lateral do leitor. */
  indexSheets: ReaderIndexItem[];
  /** Rota do hub de prática da casa. */
  practiseHref?: string;
};

export default function StudySheetView({
  sheet,
  nextHref,
  legacyHref,
  reader,
  courseRefs,
  otherCourseCount,
}: {
  sheet: StudySheet;
  nextHref?: string;
  /** Rota da folha Compass original completa (legado como reserva). */
  legacyHref?: string;
  reader?: ReaderContext;
  /** Costura P2-retorno (23/dez/2026): lições do curso emparelhadas
   * com esta folha que o aluno pode abrir (resolvido no servidor). */
  courseRefs?: { label: string; href: string }[];
  /** Lições emparelhadas em cursos que o aluno NÃO abre — contadas,
   * nunca nomeadas nem ligadas (a faixa é ponte de regresso). */
  otherCourseCount?: number;
}) {
  const { lang } = useLang();
  const L = LABELS[lang] || LABELS.en;
  const pt = lang === 'pt';
  const [store, setStore] = useState<StudySheetsStore>(() => loadStore());
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [openUnits, setOpenUnits] = useState<Record<number, boolean>>({ 0: true });
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [indexOpen, setIndexOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef<HTMLDivElement>(null);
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
  // caminho — folhas lidas deste aparelho).
  useEffect(() => {
    setStore((prev) => {
      const next = markSeen(prev, sheet.id, todayStr());
      if (next !== prev) saveStore(next);
      return next;
    });
  }, [sheet.id]);

  const course = SHEET_COURSES[sheetLicences(sheet.id)[0]];
  const programme = reader?.programme ?? sheet.world;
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

  const fullscreen = () => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.();
  };

  const indexItems = (reader?.indexSheets ?? []).filter(
    (it) =>
      !query ||
      it.id.toLowerCase().includes(query.toLowerCase()) ||
      it.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div ref={wrapRef} className="bg-[#f4f1ea] p-1 md:p-2">
      {/* Moldura do leitor (mock §4): voltar · índice · título +
          página · zoom · tela cheia */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-t-[14px] bg-[#0b1e3a] px-4 py-3 text-white">
        {reader?.backHref ? (
          <Link
            href={reader.backHref}
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-slate-200 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> {L.back}
          </Link>
        ) : null}
        {reader?.indexSheets?.length ? (
          <button
            type="button"
            onClick={() => setIndexOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-slate-200 hover:text-white"
            aria-expanded={indexOpen}
          >
            <List className="h-4 w-4" /> {L.index}
          </button>
        ) : null}
        <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold">
          {sheet.id} · {sheet.title}{' '}
          <small className="text-slate-300">
            — {L.page} {page} {L.of} 2
          </small>
        </span>
        <span className="hidden font-mono text-xs text-slate-300 md:inline">
          {sheetEvents.length} {L.doneHere}
          {sheetAccuracy !== null ? ` · ${sheetAccuracy}% ${L.accuracyHere}` : ''}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Zoom −"
            onClick={() => setZoom((z) => Math.max(80, z - 10))}
            className="rounded-md border border-white/25 p-1.5 hover:bg-white/10"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-11 text-center font-mono text-xs">{zoom}%</span>
          <button
            type="button"
            aria-label="Zoom +"
            onClick={() => setZoom((z) => Math.min(130, z + 10))}
            className="rounded-md border border-white/25 p-1.5 hover:bg-white/10"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Fullscreen"
            onClick={fullscreen}
            className="rounded-md border border-white/25 p-1.5 hover:bg-white/10"
          >
            <Maximize className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-start gap-0 rounded-b-[14px] bg-[#f4f1ea]">
        {/* Índice lateral do volume (mock §4): busca + páginas do
            volume, com a marca de lida vinda do progresso local */}
        {reader?.indexSheets?.length && indexOpen ? (
          <aside className="sticky top-2 hidden max-h-[85vh] w-64 shrink-0 overflow-y-auto rounded-[12px] border border-[#e3ddcb] bg-white p-3 lg:block">
            <label className="flex items-center gap-2 rounded-full border border-[#e3ddcb] px-3 py-2 text-[13px] text-slate-500">
              <Search className="h-4 w-4 shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={L.searchVolume}
                className="w-full bg-transparent outline-none placeholder:text-slate-400"
              />
            </label>
            <div className="mt-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#b45309]">
              {L.allPages}
            </div>
            <div className="mt-1.5 space-y-1">
              {indexItems.map((it) => {
                const seen = !!store.seen[it.id];
                const current = it.id === sheet.id;
                return (
                  <Link
                    key={it.id}
                    href={it.href}
                    className={`flex items-start gap-2 rounded-lg px-2.5 py-2 text-[13px] leading-snug ${
                      current
                        ? 'bg-[#fef3c7] font-bold text-[#0b1e3a]'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px] ${
                        seen
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <span>
                      {it.id} · {it.title}
                      {seen ? (
                        <span className="block text-[11px] font-medium text-slate-400">
                          2 {pt ? 'páginas' : 'pages'} · {L.read}
                        </span>
                      ) : null}
                    </span>
                  </Link>
                );
              })}
            </div>
            {reader.practiseHref ? (
              <Link
                href={reader.practiseHref}
                className="mt-3 block rounded-full bg-amber-500 px-4 py-2.5 text-center text-[13px] font-bold text-[#0b1e3a]"
              >
                {L.bankPractice} · {sheet.bankTotal} {pt ? 'questões' : 'questions'}
              </Link>
            ) : null}
          </aside>
        ) : null}

        <div className="min-w-0 flex-1" style={{ zoom: zoom / 100 } as React.CSSProperties}>
          {page === 1 ? (
            /* ============ PÁGINA 1 — a folha desenhada ============ */
            <section className="border border-[#d9d3c3] bg-[#fffdf7] shadow-[0_10px_36px_rgba(13,33,63,0.10)]">
              {/* Cabeçalho desenhado: bloco do código + programa |
                  título, linha do programa e selo */}
              <header className="flex flex-wrap items-stretch gap-0 border-b-[3px] border-[#0b1e3a]">
                <div className="flex items-center gap-3 bg-[#0b1e3a] px-4 py-3 text-white">
                  <span className="font-display text-[26px] font-black leading-none tracking-wide">
                    {sheet.id}
                  </span>
                  <span className="text-[10.5px] font-bold uppercase leading-tight tracking-[0.14em] text-amber-400">
                    {course.name}
                  </span>
                </div>
                <div className="min-w-0 flex-1 px-4 py-3">
                  <h2 className="font-display text-[21px] font-black leading-tight text-[#0b1e3a] md:text-[24px]">
                    {sheet.title}
                  </h2>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[12.5px] text-slate-500">
                    <span>
                      {sheet.en} · {programme}
                    </span>
                    <span className="rounded-full bg-[#0b1e3a] px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-white">
                      {reader?.volumeTitle ?? sheet.world}
                    </span>
                  </div>
                </div>
              </header>

              {/* Grelha de 3 colunas da página desenhada */}
              {/* Costura P2-retorno (23/dez/2026): as lições do curso
                  que levam a esta folha — só as que o aluno abre,
                  ligadas; as de outros cursos contam-se sem nomear. */}
              {courseRefs && courseRefs.length > 0 ? (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-[#e3ddcb] bg-[#f7f5ef] px-4 py-2.5 text-[13px] md:px-5">
                  <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0b1e3a]">
                    <GraduationCap className="h-4 w-4" /> {L.fromCourse}
                  </span>
                  {courseRefs.slice(0, 4).map((r, i) => (
                    <span key={i} className="text-slate-600">
                      {i > 0 ? '· ' : ''}
                      <Link href={r.href} className="font-medium text-[#0b1e3a] underline decoration-amber-400 decoration-2 underline-offset-2 hover:text-[#92400e]">
                        {r.label}
                      </Link>
                    </span>
                  ))}
                  {courseRefs.length > 4 || (otherCourseCount ?? 0) > 0 ? (
                    <span className="text-slate-400">
                      · +{Math.max(0, courseRefs.length - 4) + (otherCourseCount ?? 0)} {L.moreCourses}
                    </span>
                  ) : null}
                </div>
              ) : null}

              <div className="grid items-start gap-4 p-4 md:p-5 lg:grid-cols-12">
                {/* Coluna 1 — a ideia + o caso real */}
                <div className="space-y-4 lg:col-span-4">
                  <PageCard title={L.idea}>
                    <ul className="space-y-2.5">
                      {sheet.note.slice(0, 4).map((n, i) => (
                        <li
                          key={i}
                          className="flex gap-2.5 text-[14px] leading-relaxed text-slate-700"
                        >
                          <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                          <span>{n}</span>
                        </li>
                      ))}
                    </ul>
                  </PageCard>

                  <PageCard title={L.caseTag}>
                    <h4 className="font-display text-[15.5px] font-extrabold leading-snug text-[#0b1e3a]">
                      {sheet.case.title}
                    </h4>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-700">
                      {sheet.case.text}
                    </p>
                    {sheet.casePhoto ? (
                      <figure className="mt-3">
                        {/* Foto real do caso (registro de mídia
                            verificado PD/CC/OGL) com legenda que
                            ensina em 3 partes: o que você vê → por
                            que aconteceu → o que a prova cobra. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={sheet.casePhoto.src}
                          alt={lang === 'en' ? sheet.casePhoto.see.en : sheet.casePhoto.see.pt}
                          loading="lazy"
                          className="w-full rounded-lg border border-slate-200 object-cover"
                        />
                        <figcaption className="mt-2 space-y-1.5 text-[12.5px] leading-relaxed text-slate-600">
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
                  </PageCard>

                  {sheet.note.length > 4 ? (
                    <PageCard title={L.covers}>
                      <ul className="space-y-2">
                        {sheet.note.slice(4).map((n, i) => (
                          <li
                            key={i}
                            className="flex gap-2.5 text-[13.5px] leading-relaxed text-slate-700"
                          >
                            <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0b1e3a]" />
                            <span>{n}</span>
                          </li>
                        ))}
                      </ul>
                    </PageCard>
                  ) : null}
                </div>

                {/* Coluna 2 — o painel (ilustração numerada +
                    diagrama técnico) com a nota manuscrita azul */}
                <div className="lg:col-span-5">
                  <div className="relative">
                    <div dangerouslySetInnerHTML={{ __html: sheet.diagram }} />
                    <p
                      aria-hidden
                      className="pointer-events-none absolute -bottom-3 right-3 max-w-[240px] rotate-[-2deg] text-right text-[19px] font-semibold leading-tight text-[#1d4ed8]"
                      style={{ fontFamily: 'var(--h101-hand)' }}
                    >
                      {sheet.hook}
                    </p>
                  </div>
                  {sheet.note.length > 0 ? (
                    <div className="mt-6 rounded-[14px] border border-[#e3ddcb] bg-white p-4">
                      <h3 className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#0b1e3a]">
                        {L.note}
                      </h3>
                      <ul className="mt-2.5 space-y-2">
                        {sheet.note.map((n, i) => (
                          <li
                            key={i}
                            className="flex gap-2.5 text-[13.5px] leading-relaxed text-slate-700"
                          >
                            <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                            <span>{n}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>

                {/* Coluna 3 — a armadilha âmbar + os números */}
                <div className="space-y-4 lg:col-span-3">
                  <PageCard title={L.traps} amber>
                    <div className="space-y-2.5">
                      {sheet.traps.map((tr, i) => (
                        <div
                          key={i}
                          className="rounded-[10px] border-l-4 border-[#f59e0b] bg-white/85 px-3 py-2.5"
                        >
                          <div className="text-[13px] font-bold text-[#92400e]">{tr.title}</div>
                          <p className="mt-0.5 text-[12.5px] leading-relaxed text-slate-700">
                            {tr.text}
                          </p>
                        </div>
                      ))}
                      {sheet.legacyTraps?.length ? (
                        <div className="rounded-[10px] bg-white/60 px-3 py-2.5">
                          <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#92400e]">
                            {L.legacyTraps}
                          </div>
                          <ul className="mt-1.5 space-y-1.5">
                            {sheet.legacyTraps.slice(0, 3).map((t, i) => (
                              <li
                                key={i}
                                className="flex gap-2 text-[12.5px] leading-relaxed text-[#92400e]"
                              >
                                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d97706]" />
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </PageCard>

                  <section className="rounded-[14px] bg-[#0b1e3a] p-4 text-white">
                    <h3 className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-amber-400">
                      {L.numbers}
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {sheet.numbers.map((n, i) => (
                        <span
                          key={i}
                          className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11.5px]"
                        >
                          {n}
                        </span>
                      ))}
                    </div>
                  </section>
                </div>
              </div>

              {/* Costura P3 (23/dez/2026): Fontes primárias — a porta
                  de saída da folha. A folha é o deep dive, não o fundo
                  do poço: além dela, o aluno vai às fontes oficiais.
                  Folha sem citação (dívida declarada, ex.: P05) não
                  renderiza o bloco — nunca se inventa uma fonte. */}
              {(SHEET_SOURCES[sheet.id] ?? []).length > 0 ? (
                <div className="mx-4 mb-4 rounded-[12px] border border-[#d9d3c3] bg-white px-4 py-3 md:mx-5">
                  <h3 className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#0b1e3a]">
                    {L.sourcesTitle}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                    {L.sourcesRule}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {(SHEET_SOURCES[sheet.id] ?? []).map((s, i) => (
                      <li key={i} className="flex gap-2 text-[13.5px] leading-relaxed text-slate-700">
                        <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0b1e3a]" />
                        <span>
                          <strong className="font-bold text-[#0b1e3a]">{s.doc}</strong>
                          {s.locator ? <> — {s.locator}</> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Barra de takeaway navy — a lição da folha */}
              <div className="mx-4 mb-4 flex flex-col gap-1 rounded-[12px] bg-[#0b1e3a] px-4 py-3 md:mx-5 md:flex-row md:items-center md:gap-4">
                <span className="shrink-0 font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-400">
                  {L.lesson}
                </span>
                <p className="font-display text-[15px] font-bold uppercase leading-snug tracking-wide text-white">
                  {sheet.case.lesson}
                </p>
              </div>

              {/* Rodapé da página desenhada */}
              <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e3ddcb] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 md:px-5">
                <span>
                  Hangar <span className="text-[#b45309]">101</span>
                </span>
                <span>{programme}</span>
                <span>
                  {L.page} 1 {L.of} 2
                </span>
              </footer>
            </section>
          ) : (
            /* ============ PÁGINA 2 — aprofundar ============ */
            <section className="border border-[#d9d3c3] bg-[#fffdf7] shadow-[0_10px_36px_rgba(13,33,63,0.10)]">
              <header className="flex flex-wrap items-center gap-3 border-b-[3px] border-[#0b1e3a] px-4 py-3 md:px-5">
                <span className="bg-[#0b1e3a] px-2.5 py-1 font-display text-[15px] font-black text-white">
                  {sheet.id}
                </span>
                <h2 className="font-display text-[17px] font-black text-[#0b1e3a]">
                  {L.page2Title}
                </h2>
              </header>

              <div className="space-y-4 p-4 md:p-5">
                {/* O resumão completo — texto Compass original
                    (legacyUnits verbatim, a base desta folha) */}
                {sheet.legacyUnits?.length ? (
                  <PageCard title={L.legacyNote}>
                    <p className="text-sm leading-relaxed text-slate-500">{L.legacyNoteSub}</p>
                    <div className="mt-4 space-y-3">
                      {sheet.legacyUnits.map((u, ui) => {
                        const isOpen = !!openUnits[ui];
                        return (
                          <div
                            key={ui}
                            className="overflow-hidden rounded-[12px] border border-[#eef1f5] bg-slate-50/60"
                          >
                            <button
                              type="button"
                              onClick={() => setOpenUnits((o) => ({ ...o, [ui]: !o[ui] }))}
                              aria-expanded={isOpen}
                              className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-100/70"
                            >
                              <span className="min-w-0 flex-1 text-[15px] font-semibold text-[#0b1e3a]">
                                {u.title}
                              </span>
                              <ChevronDown
                                className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                              />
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
                        <h4 className="font-display text-base font-extrabold text-[#0b1e3a]">
                          {L.concepts}
                        </h4>
                        <dl className="mt-3 space-y-2.5">
                          {sheet.legacyConcepts.map((c, ci) => (
                            <div key={ci} className="text-[15px] leading-relaxed text-slate-700">
                              {c.term ? (
                                <dt className="inline font-bold text-[#0b1e3a]">{c.term} — </dt>
                              ) : null}
                              <dd className="inline">{c.text}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ) : null}

                    {sheet.legacyFormulas ? (
                      <div className="mt-6">
                        <h4 className="font-display text-base font-extrabold text-[#0b1e3a]">
                          {L.formulas}
                        </h4>
                        {sheet.legacyFormulas.rows?.length ? (
                          <div className="mt-3 overflow-x-auto">
                            <table className="w-full border-collapse text-sm leading-relaxed text-slate-700">
                              {sheet.legacyFormulas.header ? (
                                <thead>
                                  <tr>
                                    {sheet.legacyFormulas.header.map((h, hi) => (
                                      <th
                                        key={hi}
                                        className="border-b-2 border-slate-200 px-2.5 py-2 text-left font-bold text-[#0b1e3a]"
                                      >
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                              ) : null}
                              <tbody>
                                {sheet.legacyFormulas.rows.map((r, ri) => (
                                  <tr key={ri}>
                                    {r.map((cell, ci2) => (
                                      <td
                                        key={ci2}
                                        className="border-b border-slate-100 px-2.5 py-2 align-top"
                                      >
                                        {cell}
                                      </td>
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
                  </PageCard>
                ) : null}

                {/* Fixação com feedback dividido (mock §6): por que
                    está certa + a armadilha por trás + o caminho de
                    volta à folha (página 1) */}
                <PageCard title={L.fixation}>
                  <div className="space-y-5">
                    {sheet.fixation.map((f, qi) => {
                      const chosen = answers[qi];
                      const trap =
                        f.trap !== undefined && f.trap !== null ? sheet.traps[f.trap] : undefined;
                      return (
                        <div key={qi} className="rounded-[12px] bg-slate-50 px-4 py-4">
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
                                  className={`flex w-full items-center gap-2 rounded-[10px] border px-3.5 py-2.5 text-left text-sm transition ${
                                    showState && isRight
                                      ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900'
                                      : showState && isChosen
                                        ? 'border-red-400 bg-red-50 text-red-900'
                                        : 'border-slate-200 bg-white hover:border-amber-400'
                                  }`}
                                >
                                  <span className="flex-1">{opt}</span>
                                  {showState && isRight ? (
                                    <Check className="h-4 w-4 shrink-0" />
                                  ) : null}
                                  {showState && isChosen && !isRight ? (
                                    <X className="h-4 w-4 shrink-0" />
                                  ) : null}
                                </button>
                              );
                            })}
                          </div>
                          {chosen !== undefined ? (
                            <div className="mt-3 grid gap-2 md:grid-cols-2">
                              <div className="rounded-[10px] border border-emerald-200 bg-emerald-50 px-3.5 py-3">
                                <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-emerald-800">
                                  {L.whyRight}
                                </div>
                                <p className="mt-1 text-sm leading-relaxed text-emerald-900">
                                  {f.why}
                                </p>
                              </div>
                              {trap ? (
                                <div className="rounded-[10px] border-2 border-[#f59e0b] bg-[#fef3c7] px-3.5 py-3">
                                  <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#92400e]">
                                    {L.whyTrap}
                                  </div>
                                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                                    <b className="text-[#92400e]">{trap.title}.</b> {trap.text}
                                  </p>
                                </div>
                              ) : (
                                <div className="flex items-center rounded-[10px] border border-[#e3ddcb] bg-white px-3.5 py-3">
                                  <button
                                    type="button"
                                    onClick={() => setPage(1)}
                                    className="text-sm font-bold text-[#b45309] underline decoration-amber-500/50 underline-offset-4"
                                  >
                                    {L.backToSheet} →
                                  </button>
                                </div>
                              )}
                            </div>
                          ) : null}
                          {chosen !== undefined && trap ? (
                            <button
                              type="button"
                              onClick={() => setPage(1)}
                              className="mt-2 text-[13px] font-bold text-[#b45309] underline decoration-amber-500/50 underline-offset-4"
                            >
                              {L.backToSheet} →
                            </button>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                  {complete ? (
                    <div
                      className={`mt-5 rounded-[12px] px-4 py-3 text-[15px] font-medium ${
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
                </PageCard>

                {/* Cartões SRS desta folha */}
                <PageCard title={L.review}>
                  <div className="grid gap-3 md:grid-cols-2">
                    {sheet.cards.map((c, ci) => (
                      <div key={ci} className="rounded-[12px] bg-slate-50 px-4 py-4">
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
                </PageCard>

                {/* O banco treina — bankLinks desta folha */}
                <section className="overflow-hidden rounded-[14px] bg-[#0b1e3a] text-white">
                  <div className="border-l-[5px] border-amber-400 px-5 pt-4">
                    <h3 className="flex items-center gap-2 font-display text-[12px] font-extrabold uppercase tracking-[0.16em]">
                      <GraduationCap className="h-5 w-5 text-amber-400" /> {L.bank}
                    </h3>
                  </div>
                  <div className="p-5 pt-3">
                    {sheet.errorBasis?.official ? (
                      <p className="text-sm leading-relaxed text-slate-300">
                        {L.bankOfficial}:{' '}
                        {sheet.errorBasis.official.exams
                          .map((e) => `${e.exam} ${String(e.pass).replace('.', ',')}%`)
                          .join(' · ')}{' '}
                        <span className="text-slate-400">
                          ({sheet.errorBasis.official.exams[0].source})
                        </span>
                      </p>
                    ) : null}
                    {sheet.bankLinks?.length ? (
                      <div className="mt-3 space-y-3">
                        <p className="text-[15px] text-slate-200">
                          <b>{sheet.bankTotal}</b> {L.bankQuestions}.
                        </p>
                        {sheet.bankLinks.map((b) => (
                          <div
                            key={`${b.license}-${b.module}`}
                            className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[12px] bg-white/5 px-4 py-3"
                          >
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
                      <p className="mt-4 text-xs leading-relaxed text-slate-400">
                        {sheet.legacyBankNote}
                      </p>
                    ) : null}
                  </div>
                </section>
              </div>

              <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e3ddcb] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 md:px-5">
                <span>
                  Hangar <span className="text-[#b45309]">101</span>
                </span>
                <span>{programme}</span>
                <span>
                  {L.page} 2 {L.of} 2
                </span>
              </footer>
            </section>
          )}

          {/* Navegação de páginas do leitor */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 py-3">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage(1)}
              className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-white px-4 py-2 text-sm font-semibold text-[#0b1e3a] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> {L.prevPage}
            </button>
            <div className="flex items-center gap-3">
              {legacyHref ? (
                <Link
                  href={legacyHref}
                  className="text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
                >
                  {L.legacySheet} →
                </Link>
              ) : null}
              {page === 2 && nextHref ? (
                <Link
                  href={nextHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  {L.next} <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled={page === 2}
                  onClick={() => setPage(2)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
                >
                  {L.nextPage} <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
