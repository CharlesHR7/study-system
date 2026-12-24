'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

import { ROUTES, licenceUnlockHref } from '@/lib/routes';
import { Plural, useLang } from '@/lib/i18n';
import { getStudentState, type StudentState } from '@/lib/entitlementsClient';
import { planCaps } from '@/lib/planEntitlements';
import { MeritNotice, type MeritNoticeData } from '@/components/merit/MeritNotice';
import { useModuleProgress } from '@/components/study/useModuleProgress';
import ModuleProgressPanel, {
  type TopicBreakdownRow,
} from '@/components/study/ModuleProgressPanel';
import ModuleAttemptRecords from '@/components/study/ModuleAttemptRecords';
import MasteryBandChip from '@/components/spaces/MasteryBandChip';
import { progressContextFor, progressModule } from '@/lib/progress';
import { classifyMasteryBand, type MasteryBand } from '@/lib/masteryBand';
import { getExamConfig, isEasaLicenseId } from '@/lib/examConfig';
import { ownSheetsForModule, sheetsForModule } from '@/lib/studySheets/moduleSheets';
import {
  fetchServerScoreMap,
  flushProgressOutbox,
  mergeScoreMaps,
  queueProgressSession,
  reportScoreDelta,
} from '@/lib/progressClient';
import { shuffleArray, shuffleQuestionOptions, toBankKey } from '@/lib/optionShuffle';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

import {
  ArrowLeft,
  BookOpen,
  Brain,
  Check,
  ChevronRight,
  ClipboardList,
  GraduationCap,
  Layers,
  LayoutGrid,
  Lock,
  RefreshCw,
  Timer,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';

// --------------------------------------------------------
// Tipos exportados para as páginas de módulo usarem
// --------------------------------------------------------

export type OptionKey = 'A' | 'B' | 'C' | 'D';

// Figura opcional da questão (2026-12-01, decisão do dono "construir
// suporte a figuras já" — fecha a D2(a) da Lista A do FAA). `src` é um
// asset estático servido de /public (ex.: "/figures/faa-....jpg").
// Item sem `figure` renderiza exatamente como sempre rendeu.
export interface QuestionFigure {
  src: string;
  alt: string;
  caption?: string;
}

/** Ponteiro P1 da costura curso↔folhas (dono, 23/dez/2026): a questão
 * aponta para a LIÇÃO do curso do seu tópico — nunca para a folha
 * (sem atalhos; a cadeia é questão → curso → deep dive → fontes).
 * Resolvido NO SERVIDOR pela rota do deck (mapa questionLessonMap +
 * verificação de direitos): o cliente recebe o destino já derivado,
 * com `locked` quando o passe não abre aquela lição (rede residual —
 * por construção os mapas vivem dentro da fronteira do passe). */
export type LessonRefPayload = {
  course: string;
  courseTitle: string;
  moduleId: string;
  moduleTitle: string;
  topicCode: string | null;
  lessonTitle: string | null;
  href: string;
  locked?: boolean;
};

export interface RawQuestion {
  id: string;
  ratingCode?: string;
  examCode?: string;

  tcSectionCode?: string;
  tcSectionTitle?: string;
  tcTopicCode?: string;
  tcTopicTitle?: string;

  topicPath?: { code: string; title: string }[];

  questionType?: 'single_choice';
  stem: string;
  figure?: QuestionFigure;

  options: { id: OptionKey; text: string }[];
  correctOptionId: OptionKey;

  references?: {
    doc?: string;
    area?: string;
    topic?: string;
    locator?: string;
    note?: string;
  }[];

  // AV-13 (Mission 4): FAA Mechanic ACS area/task code (e.g. "AMA.I.A"),
  // formerly listed inside `references` next to the factual source. It is
  // a programme-scope anchor, not a source; nothing renders it yet.
  acsCode?: string;

  explanation?: {
    correct?: string;
    whyOthersAreWrong?: Partial<Record<OptionKey, string>>;
  };

  difficulty?: number;
  sheetIds?: string[];
  tags?: string[];
  status?: 'draft' | 'validated' | 'published';
  version?: number;
  /** Ponteiro P1 (costura, 23/dez/2026) — ver LessonRefPayload. */
  lessonRef?: LessonRefPayload;
}

export interface DeckSection {
  id: string;
  title: string;
  shortTitle?: string;
  subtitle?: string;
  // Título da secção por idioma (QA logado, 21/dez/2026): os títulos
  // dos decks são dados de conteúdo em inglês (ex.: BREGS "01 –
  // Balloon Regulations & Procedures"); quando o metadata traz a
  // tradução, o motor mostra-a no idioma activo.
  titleByLang?: Partial<Record<'pt' | 'es' | 'fr', string>>;

  // ✅ Etapa 2: “preview do conteúdo” (TC guide)
  topics?: string[];

  weight?: number;
  questions: RawQuestion[];
}

// --------------------------------------------------------
// Tipos internos
// --------------------------------------------------------

type QuestionId = string;

interface Question {
  id: QuestionId;
  sectionId: string;
  stem: string;
  figure?: QuestionFigure;

  options: Record<OptionKey, string>;
  correctAnswer: OptionKey;

  // Mapa inverso da permutação servida (letra EXIBIDA → letra do
  // BANCO), anexo por shuffleQuestionOptions (lib/optionShuffle).
  // É o que permite à folha de respostas viajar no espaço do banco
  // — sem ele, o servidor recomputa a folha contra o gabarito
  // original e a nota colapsa (defeito de 16/dez/2026).
  displayToBankKey?: Partial<Record<OptionKey, OptionKey>>;

  tcSectionCode?: string;
  tcSectionTitle?: string;
  tcTopicCode?: string;
  tcTopicTitle?: string;
  topicPath?: { code: string; title: string }[];

  references?: RawQuestion['references'];
  explanation?: RawQuestion['explanation'];

  difficulty?: number;
  sheetIds?: string[];
  tags?: string[];
  lessonRef?: LessonRefPayload;
}

interface UserAnswer {
  questionId: QuestionId;
  selectedAnswer: OptionKey;
  isCorrect: boolean;

  tcSectionCode?: string;
  tcTopicCode?: string;
}

type QuestionScoreMap = Record<QuestionId, number>; // 0–5

interface AdvancedEngineProps {
  moduleId: string;
  moduleTitle: string;
  moduleDescription: string;
  sections: DeckSection[];

  // Plan-based experience gating (MVP). If omitted, study modes are unlimited.
  licenseId?:
    | 'm'
    | 'e'
    | 's'
    | 'balloons'
    | 'regs'
    // FAA One (30/nov/2026): cada prova é uma licença de um módulo só —
    // progresso e mérito chaveiam pelo licenseId, como nas licenças AME.
    | 'faa-general'
    | 'faa-airframe'
    | 'faa-powerplant'
    // ANAC One (30/nov/2026): idem — cada módulo do MMA é uma licença
    // de um deck só, chaveada pelo licenseId.
    | 'anac-basico'
    | 'anac-cel'
    | 'anac-gmp'
    | 'anac-avi'
    // EASA One (estrutura, 12/dez/2026): cada trilha Part-66 é uma
    // licença e cada módulo Part-66 um deck dentro dela.
    | 'easa-a'
    | 'easa-b1'
    | 'easa-b2'
    | 'easa-b3';
  backHref?: string;
  backLabel?: string;

  // Final-exam (test mode) size, set per page — spec (Charles, 2026-11-29):
  // licence finals (M/E/S modules) = 90; REGS (CARs) = 50, deliberately;
  // BREGS passes 50 but its bank is 40, so it serves the whole bank.
  defaultTestQuestionCount?: number;

  // Curso desenhado DESTE módulo (alinhamento EASA, 21/dez/2026):
  // quando o módulo tem um curso da casa (hoje: EASA M10 nas 4
  // trilhas), a página passa o cartão de entrada e ele renderiza
  // DENTRO do separador Curso, como primeiro bloco — o separador
  // mostra o curso em vez da frase "sem folhas ligadas". Sem
  // courseSlot, o separador fica como sempre (folhas + roteiro).
  courseSlot?: React.ReactNode;
}

// --------------------------------------------------------
// Utils
// --------------------------------------------------------

function normalizeOptionsToRecord(
  opts: { id: OptionKey; text: string }[],
): Record<OptionKey, string> {
  const record: Record<OptionKey, string> = { A: '', B: '', C: '', D: '' };
  for (const o of opts) {
    if (o && o.id && typeof o.text === 'string') record[o.id] = o.text;
  }
  return record;
}

// O embaralhamento das alternativas (shuffleArray +
// shuffleQuestionOptions) vive em lib/optionShuffle.ts — lógica
// pura, testada, e é lá que nasce o mapa inverso displayToBankKey
// que a folha de respostas usa para viajar no espaço do banco.

// Figura da questão — parte do ENUNCIADO, não do gabarito: aparece
// junto da pergunta em Practice, Test (cronometrado inclusive — a
// prova real da FAA fornece a figura) e Flashcard, e também na
// revisão das erradas (compact). Sem `figure`, não renderiza nada.
function QuestionFigureBlock({
  figure,
  compact,
}: {
  figure?: Question['figure'];
  compact?: boolean;
}) {
  if (!figure?.src) return null;
  return (
    <figure
      className={`rounded-2xl border border-[#d7dee8] bg-white ${
        compact ? 'p-2' : 'p-3'
      }`}
    >
      <img
        src={figure.src}
        alt={figure.alt}
        loading="lazy"
        className={`mx-auto w-full rounded-xl ${
          compact ? 'max-w-md' : 'max-w-2xl'
        }`}
      />
      {figure.caption && (
        <figcaption className="mt-2 text-center text-xs text-[#64748b]">
          {figure.caption}
        </figcaption>
      )}
    </figure>
  );
}

// "Verify in: {doc} — {locator}" — a FONTE da questão, visível de
// verdade (Charles, 2026-11-29: ele nunca tinha visto as fontes
// estudando). TODAS as referências da questão, como bloco próprio
// junto da explicação — nada de text-xs enterrado no rodapé. Só em
// contextos pós-resposta (flashcard virado, feedback do Practice,
// revisão pós-teste) — nunca durante o Test cronometrado.
function VerifyInBlock({
  references,
  compact,
}: {
  references?: Question['references'];
  compact?: boolean;
}) {
  const { t } = useLang();
  const lines = (references ?? [])
    .map((r) => {
      const doc = r.doc?.trim();
      const locator = r.locator?.trim();
      if (doc && locator) return locator.startsWith(doc) ? locator : `${doc} — ${locator}`;
      if (locator) return locator;
      if (doc) return doc;
      return [r.area, r.topic].filter(Boolean).join(' · ');
    })
    .filter(Boolean);
  if (lines.length === 0) return null;
  return (
    <div
      className={`rounded-[14px] border border-[#fde68a] bg-[#fffbeb] ${
        compact ? 'p-2.5' : 'p-3'
      }`}
    >
      <p
        className={`flex items-center gap-1.5 font-semibold text-[#92400e] ${
          compact ? 'text-xs' : 'text-sm'
        }`}
      >
        <BookOpen className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        {t('stVerifyIn')}
      </p>
      <ul className={`mt-1 space-y-0.5 text-[#334155] ${compact ? 'text-xs' : 'text-sm'}`}>
        {lines.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </div>
  );
}

// Ponte P1 da costura (dono, 23/dez/2026): "Rever no curso" — a
// questão manda o aluno para a LIÇÃO do tópico no curso desenhado
// (a autoridade de remediação), nunca directamente para a folha.
// Só em contextos pós-resposta (feedback da prática, flashcard
// virado, revisão pós-submissão) — durante a tentativa `test` este
// bloco NUNCA é renderizado (guarda G4). Sem lessonRef (banco fora
// do mapa, ex.: amostra) não renderiza nada — ausência silenciosa,
// nunca placeholder. Alvo fechado ao passe (residual): mostra o
// estado bloqueado da casa em vez de fingir que a cadeia não existe.
function LessonPointerBlock({
  lessonRef,
  compact,
}: {
  lessonRef?: LessonRefPayload;
  compact?: boolean;
}) {
  const { t } = useLang();
  if (!lessonRef) return null;
  const line = lessonRef.topicCode
    ? `${lessonRef.topicCode} — ${lessonRef.lessonTitle ?? ''} · ${lessonRef.courseTitle}`
    : `${lessonRef.moduleTitle} · ${lessonRef.courseTitle}`;
  const inner = (
    <>
      <p
        className={`flex items-center gap-1.5 font-semibold text-[#0d213f] ${
          compact ? 'text-xs' : 'text-sm'
        }`}
      >
        {lessonRef.locked ? (
          <Lock className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        ) : (
          <GraduationCap className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        )}
        {t('stReviewInCourse')}
      </p>
      <p className={`mt-0.5 text-[#334155] ${compact ? 'text-xs' : 'text-sm'}`}>
        {line}
        {!lessonRef.locked && ' →'}
      </p>
    </>
  );
  const cls = `block rounded-[14px] border border-[#bfdbfe] bg-[#eff6ff] ${
    compact ? 'p-2.5' : 'p-3'
  }`;
  if (lessonRef.locked) {
    return <div className={cls}>{inner}</div>;
  }
  return (
    <a href={lessonRef.href} target="_blank" rel="noreferrer" className={cls}>
      {inner}
    </a>
  );
}

// "Why the other options are incorrect" list — shared by the flashcard
// explanation block, the Practice feedback panel and the end-of-session
// wrong-answer review, so the rendering stays identical everywhere.
// (Post-session / feedback contexts only — never mid-test in Test mode.)
function WhyOthersIncorrect({ question }: { question: Question }) {
  const { t } = useLang();
  const why = question.explanation?.whyOthersAreWrong;
  if (!why) return null;

  return (
    <div className="text-[#334155] text-xs space-y-1">
      <p className="font-semibold text-[#0d213f]">{t('stWhyOthers')}</p>

      {(['A', 'B', 'C', 'D'] as const)
        .filter((k) => k !== question.correctAnswer)
        .map((k) => {
          const txt = why[k];

          return (
            <p key={k} className="whitespace-pre-wrap">
              <span
                translate="no"
                className="notranslate font-semibold text-[#0d213f]"
              >
                {k}:
              </span>{' '}
              {txt && txt.trim().length > 0 ? txt : '—'}
            </p>
          );
        })}
    </div>
  );
}


// Wrong-answer review — Practice results AND post-exam (Test) results.
// Alexander (Dec 19, 2026): "não mostra as que eu errei. Vou usar só
// os testes para estudar" — students study from the test, so after
// finishing (never during: Test mode stays TC-like while answering,
// no feedback mid-exam) the results screen lists every missed
// question with your answer, the correct answer and the explanation,
// same as Practice. Owner decision Dec 19, 2026.
function MissedQuestionsReview({
  questions,
  userAnswers,
}: {
  questions: Question[];
  userAnswers: UserAnswer[];
}) {
  const { t } = useLang();
  const incorrectDetails = userAnswers
    .map((ans, idx) => ({ ans, idx }))
    .filter(({ ans }) => !ans.isCorrect)
    .map(({ ans, idx }) => {
      const q = questions.find((qq) => qq.id === ans.questionId);
      return q ? { idx, question: q, answer: ans } : null;
    })
    .filter(Boolean) as { idx: number; question: Question; answer: UserAnswer }[];

  return (
    <div className="space-y-3">
      <h3 className="font-display text-base font-extrabold text-[#0b1e3a]">
        {t('rsMissedTitle')}
      </h3>
      {incorrectDetails.length === 0 ? (
        <p className="text-xs text-[#64748b]">{t('rsMissedNone')}</p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-auto pr-1">
          {incorrectDetails.map(({ idx, question, answer }) => (
            <div
              key={`${question.id}-${idx}`}
              className="rounded-[14px] bg-slate-50 p-3.5 text-xs"
            >
              <p className="font-display font-bold mb-1 text-[#0b1e3a]">
                Q{idx + 1}. {question.stem}
              </p>
              <div className="mb-2">
                <QuestionFigureBlock figure={question.figure} compact />
              </div>
              <p className="mb-1 text-[#334155]">
                {t('rsYourAnswer')}{' '}
                <span className="font-semibold text-red-700">
                  {answer.selectedAnswer}.{' '}
                  {question.options[answer.selectedAnswer]}
                </span>
              </p>
              <p className="mb-1 text-[#334155]">
                {t('stCorrectAnswer')}{' '}
                <span className="font-semibold text-emerald-700">
                  {question.correctAnswer}.{' '}
                  {question.options[question.correctAnswer]}
                </span>
              </p>
              {question.explanation?.correct && (
                <p className="mb-1 text-[#334155]">
                  {question.explanation.correct}
                </p>
              )}
              {question.explanation?.whyOthersAreWrong && (
                <div className="mb-1">
                  <WhyOthersIncorrect question={question} />
                </div>
              )}
              <VerifyInBlock references={question.references} compact />
              <div className="mt-2">
                <LessonPointerBlock lessonRef={question.lessonRef} compact />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------------
// Bloco de ensino da ficha do Compass — SÓ no modo flashcard
// (dono, 2/dez/2026: a carta mostrava a explicação de uma linha e o
// "Verificar em", mas não o trecho que ensina o porquê — "no flash card
// mode é onde ensina, onde o user também aprende o conteúdo"; princípio
// dele de 1/dez: "ensinar é no flashcard e na explicação").
// Para cada sheetId da questão, busca o trecho de ensino da ficha
// (título + passagem do resumo que ensina o conceito) em
// /api/study/sheet-teach e mostra-o sob o "Verificar em", com ligação
// para a ficha completa. Questão sem sheetIds — ou ficha sem trecho —
// não mostra bloco nenhum (sem placeholders). Cache por sessão: cada
// ficha é pedida uma vez, por mais questões que a partilhem.
// --------------------------------------------------------

type SheetTeach = {
  id: string;
  slug: string;
  title: string;
  html: string;
};

const sheetTeachCache = new Map<string, SheetTeach | null>();
const sheetTeachInflight = new Map<string, Promise<void>>();

function fetchSheetTeach(ids: string[]): Promise<void> {
  const missing = ids.filter((id) => !sheetTeachCache.has(id));
  if (missing.length === 0) return Promise.resolve();
  const key = missing.join(',');
  const existing = sheetTeachInflight.get(key);
  if (existing) return existing;
  const p = (async () => {
    try {
      const res = await fetch(
        `/api/study/sheet-teach?ids=${encodeURIComponent(key)}`,
      );
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok && data.sheets) {
        missing.forEach((id) => {
          sheetTeachCache.set(id, (data.sheets[id] as SheetTeach) ?? null);
        });
      } else {
        missing.forEach((id) => sheetTeachCache.set(id, null));
      }
    } catch {
      missing.forEach((id) => sheetTeachCache.set(id, null));
    } finally {
      sheetTeachInflight.delete(key);
    }
  })();
  sheetTeachInflight.set(key, p);
  return p;
}

function SheetTeachBlock({ sheetIds }: { sheetIds?: string[] }) {
  const { t } = useLang();
  const ids = useMemo(
    () =>
      Array.from(
        new Set((sheetIds ?? []).map((s) => s.trim()).filter(Boolean)),
      ),
    [sheetIds],
  );
  const [, setLoadedTick] = useState(0);

  useEffect(() => {
    if (ids.length === 0) return;
    if (ids.every((id) => sheetTeachCache.has(id))) return;
    let alive = true;
    fetchSheetTeach(ids).then(() => {
      if (alive) setLoadedTick((n) => n + 1);
    });
    return () => {
      alive = false;
    };
  }, [ids]);

  if (ids.length === 0) return null;
  const sheets = ids
    .map((id) => sheetTeachCache.get(id))
    .filter((s): s is SheetTeach => !!s);
  if (sheets.length === 0) return null;

  return (
    <>
      {sheets.map((sheet) => (
        <div
          key={sheet.id}
          className="rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-3 space-y-2"
        >
          <p className="flex items-center gap-1.5 font-semibold text-[#0d213f] text-sm">
            <GraduationCap className="h-4 w-4" />
            {t('stSheetTeach')}
          </p>
          <p className="text-sm font-medium text-[#0d213f]">
            <span translate="no" className="notranslate">
              {sheet.id}
            </span>
            {' · '}
            {sheet.title}
          </p>
          <div
            className="lesson-prose text-sm"
            dangerouslySetInnerHTML={{ __html: sheet.html }}
          />
          <p>
            <a
              href={`/app/sheets/${sheet.slug}`}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-[#92400e] underline hover:text-[#0d213f]"
            >
              {t('stSheetFull')} →
            </a>
          </p>
        </div>
      ))}
    </>
  );
}

// Duração do exame no formato do cabeçalho/regras (ex.: "2 h",
// "1 h 30", "45 min") — a partir do ritmo da licença (examConfig).
function formatExamDuration(totalSeconds: number): string {
  const minutes = Math.round(totalSeconds / 60);
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, '0')}`;
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function safeTopicKey(q: Question) {
  // ✅ chave TC-like (preferência: tcTopicCode)
  // fallback: sectionId (pra não quebrar se tcTopicCode vier vazio)
  return q.tcTopicCode || `SECTION:${q.sectionId}`;
}

// --------------------------------------------------------
// Faixas de domínio por assunto: a classificação vive em
// lib/masteryBand.ts (fonte única — cartões de seção, resultados
// por tópico e, desde 21/dez/2026 09:16, os espaços de licença
// usam a MESMA conta). Aqui a fonte dos números é o mapa de
// scores (questionScores, local mesclado com o servidor) —
// nenhuma segunda contagem.
// --------------------------------------------------------

function roundRobinPick<T>(pools: Record<string, T[]>, count: number): T[] {
  const keys = Object.keys(pools).filter((k) => (pools[k]?.length ?? 0) > 0);
  if (keys.length === 0 || count <= 0) return [];

  const order = shuffleArray(keys);
  const out: T[] = [];

  let guard = 0;
  while (out.length < count && guard < 100000) {
    guard++;
    let progressed = false;

    for (const k of order) {
      const pool = pools[k];
      if (pool && pool.length > 0) {
        out.push(pool.shift() as T);
        progressed = true;
        if (out.length >= count) break;
      }
    }

    if (!progressed) break; // nada mais pra pegar
  }

  return out;
}

// --------------------------------------------------------
// Glass helpers (visual only)
// --------------------------------------------------------

function GlassCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card
      className={[
        'relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-white shadow-sm',
        className,
      ].join(' ')}
    >
      <div className="relative">{children}</div>
    </Card>
  );
}

const outlineBtn =
  'rounded-full border border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:border-[#0b1e3a]';
const primaryBtn =
  'rounded-full border border-amber-500 bg-amber-500 font-bold text-[#0b1e3a] hover:border-amber-400 hover:bg-amber-400';

function QuestionScoreIndicator({ score }: { score: number }) {
  const { t } = useLang();
  const max = 5;
  const levels = Array.from({ length: max + 1 }, (_, i) => i);

  return (
    <div
      translate="no"
      className="notranslate flex flex-col items-end gap-1 text-xs text-[#64748b]"
    >
      <span className="font-medium text-[#334155]">
        {t('stLevel').replace('{score}', String(score))}
      </span>
      <div className="flex gap-1">
        {levels.map((lvl) => (
          <div
            key={lvl}
            className={[
              'h-2 w-2 rounded-full border border-[#d7dee8]',
              lvl <= score ? 'bg-amber-500' : 'bg-transparent',
            ].join(' ')}
          />
        ))}
      </div>
    </div>
  );
}

// --------------------------------------------------------
// LocalStorage helpers (por módulo)
// --------------------------------------------------------

function getScoreStorageKey(moduleId: string) {
  return `${moduleId}_questionScores_v2`;
}

// ✅ novo: histórico local de testes
function getTestHistoryStorageKey(moduleId: string) {
  return `${moduleId}_testHistory_v1`;
}

type TestHistoryEntry = {
  ts: number;
  total: number;
  correct: number;
  answered: number;
  incorrect: number;
  unanswered: number;
  percentage: number;
  passMark: number;
  pass: boolean;
  focusTopics: string[];
};

function loadTestHistory(moduleId: string): TestHistoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(getTestHistoryStorageKey(moduleId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TestHistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function saveTestHistory(moduleId: string, entries: TestHistoryEntry[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      getTestHistoryStorageKey(moduleId),
      JSON.stringify(entries),
    );
  } catch {
    // ignore
  }
}

function loadQuestionScores(moduleId: string): QuestionScoreMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(getScoreStorageKey(moduleId));
    if (!raw) return {};
    return JSON.parse(raw) as QuestionScoreMap;
  } catch {
    return {};
  }
}

function saveQuestionScores(moduleId: string, map: QuestionScoreMap) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      getScoreStorageKey(moduleId),
      JSON.stringify(map),
    );
  } catch {
    // ignore
  }
}

function getQuestionScore(map: QuestionScoreMap, questionId: QuestionId): number {
  return map[questionId] ?? 3;
}

function applyAnswerToScore(
  map: QuestionScoreMap,
  questionId: QuestionId,
  isCorrect: boolean,
): QuestionScoreMap {
  const current = map[questionId] ?? 3;
  const next = isCorrect ? Math.min(5, current + 1) : Math.max(0, current - 1);
  return { ...map, [questionId]: next };
}

function classifyTopic(percent: number) {
  if (percent >= 80) return 'Strong';
  if (percent >= 60) return 'Borderline';
  return 'Needs Study';
}

// --------------------------------------------------------
// Componente principal
// --------------------------------------------------------

function AdvancedEngine({
  moduleId,
  moduleTitle,
  moduleDescription,
  sections: rawSections,
  licenseId,
  backHref,
  backLabel,
  defaultTestQuestionCount = 50,
  courseSlot,
}: AdvancedEngineProps) {
  const { t, lang } = useLang();
  // Configuração de exame DESTA licença (12/dez/2026): EASA Part-66
  // usa o molde real do Appendix II (corte 75%, 75 s/questão); as
  // restantes famílias mantêm o molde da casa (70%, 60 s). Fonte
  // única em lib/examConfig.ts — nada de 70/60 hardcoded no motor.
  const examConfig = getExamConfig(licenseId);

  // Ligação folha → banco (correção de rumo, 20/dez/2026): vindo de
  // uma Study Sheet (?sheet=C01), o deck fica filtrado às questões
  // cujo sheetIds inclui a folha — a prática e o mini-simulado (modo
  // test) passam a ser DO TÓPICO da folha, como o legado ligava.
  // Sem questões ligadas neste deck, cai no deck completo (nunca
  // página morta). ?mode=test|practice|flashcards pré-seleciona o modo.
  const [sheetParam] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const v = new URLSearchParams(window.location.search).get('sheet');
    return v ? v.trim() : null;
  });
  const sections = useMemo<DeckSection[]>(() => {
    if (!sheetParam) return rawSections;
    const want = sheetParam.toUpperCase();
    const filtered = rawSections
      .map((s) => ({
        ...s,
        questions: s.questions.filter((q) =>
          (q.sheetIds ?? []).some((id) => String(id).trim().toUpperCase() === want),
        ),
      }))
      .filter((s) => s.questions.length > 0);
    return filtered.length > 0 ? filtered : rawSections;
  }, [rawSections, sheetParam]);
  const sheetFilterActive =
    !!sheetParam &&
    sections !== rawSections &&
    sections.some((s) =>
      s.questions.some((q) =>
        (q.sheetIds ?? []).some(
          (id) => String(id).trim().toUpperCase() === sheetParam.toUpperCase(),
        ),
      ),
    );
  const sheetQuestionCount = useMemo(
    () =>
      sheetFilterActive
        ? sections.reduce((a, s) => a + s.questions.length, 0)
        : 0,
    [sections, sheetFilterActive],
  );

  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);

  // Pré-selecção: TODAS as secções (QA logado, 21/dez/2026). Antes só a
  // primeira vinha marcada — no Airframe a secção 11 (95 questões)
  // aparecia pré-selecionada sem explicação enquanto o exame sorteia
  // 90 do banco inteiro. A régua da casa: o exame sorteia do banco
  // seleccionado, e a selecção inicial é o banco inteiro; o aluno
  // desmarca o que não quer. Com filtro de folha activa, `sectionIds`
  // já é o subconjunto filtrado, por isso a regra mantém-se.
  const [selectedSections, setSelectedSections] = useState<string[]>(() =>
    sectionIds.length > 0 ? [...sectionIds] : [],
  );

  const [screenMode, setScreenMode] = useState<
    'home' | 'quiz' | 'results' | 'practiceResults'
  >('home');

  // Limite do tier gratuito batido (Esqueleto, estágio 2 — design
  // 6.3): vira uma LINHA com link de texto pro cartão de desbloqueio
  // no topo da página da licença. Nunca modal, nunca segundo botão.
  const [limitNotice, setLimitNotice] = useState<
    'flashcards' | 'practice' | 'test' | null
  >(null);

  const [studyMode, setStudyMode] = useState<'flashcard' | 'practice' | 'test'>(
    () => {
      if (typeof window === 'undefined') return 'flashcard';
      const m = new URLSearchParams(window.location.search).get('mode');
      return m === 'test' || m === 'practice' ? m : 'flashcard';
    },
  );

  // Separadores da página do módulo (padrão dos botões aprovado
  // pelo dono, 21/dez/2026 13:09–13:12 — o mesmo padrão do espaço
  // da licença, cada botão com UMA coisa isolada): Visão geral ·
  // Curso · Prática · Exame · Progresso, ABAIXO do cabeçalho do
  // módulo (que se mantém: título, números e barra de progresso).
  // ?tab= vence; ?mode= (deep links antigos e os links vindos das
  // folhas) cai no separador do modo correspondente; ?sheet= sem
  // modo é o botão "praticar" das folhas — cai na Prática. Sem
  // pista nenhuma, abre a Visão geral.
  const [homeTab, setHomeTab] = useState<
    'overview' | 'curso' | 'pratica' | 'exame' | 'progresso'
  >(() => {
    if (typeof window === 'undefined') return 'overview';
    const p = new URLSearchParams(window.location.search);
    const tab = p.get('tab');
    if (
      tab === 'overview' ||
      tab === 'curso' ||
      tab === 'pratica' ||
      tab === 'exame' ||
      tab === 'progresso'
    )
      return tab;
    const m = p.get('mode');
    if (m === 'test') return 'exame';
    if (m === 'practice' || m === 'flashcards') return 'pratica';
    if (p.get('sheet')) return 'pratica';
    return 'overview';
  });

  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const [questionScores, setQuestionScores] = useState<QuestionScoreMap>({});

  // ----------------------------------------------------
  // Plan-based gating (license plans)
  // ----------------------------------------------------
  const [student, setStudent] = useState<StudentState | null>(null);
  const plan = student?.licenseEntitlements?.[licenseId ?? '']?.plan;
  const caps = useMemo(() => (plan ? planCaps(plan) : null), [plan]);

  useEffect(() => {
    if (!licenseId) return;
    let alive = true;
    (async () => {
      const s = await getStudentState({ force: false });
      if (!alive) return;
      setStudent(s);
    })();
    return () => { alive = false; };
  }, [licenseId]);

  // ----------------------------------------------------
  // Uso do free tier — Missão 4 · F1: a contagem vive NO SERVIDOR
  // (StudyUsage; GET /api/study/usage devolve o usado e
  // POST /api/study/start autoriza + consome cada arranque de forma
  // atómica). O localStorage deixou de contar: limpar o browser não
  // repõe saldo e outro aparelho vê a mesma conta. O estado `usage`
  // é só o ESPELHO do que o servidor reporta, pra UX do saldo
  // (contador sob cada modo + pílula no cabeçalho, como o dono
  // desenhou a 3/dez/2026) — a imposição é sempre do servidor.
  // ----------------------------------------------------
  // Chave do deck no servidor (licença/módulo de /api/study/deck):
  // nem sempre coincide com (licenseId, moduleId) do motor — o
  // registro de progresso faz o mapa (ex.: balloons/balloons →
  // balloons/bregs; e/standard-practices-avionics → e/standard-practices).
  const deckKey = useMemo(() => {
    if (!licenseId) return null;
    const pm = progressModule(licenseId, moduleId);
    return pm
      ? { license: pm.deckLicense, module: pm.deckModule }
      : { license: licenseId, module: moduleId };
  }, [licenseId, moduleId]);

  const [usage, setUsage] = useState({ flashcards: 0, practice: 0, test: 0 });
  const refreshUsage = useCallback(async () => {
    if (!deckKey) return;
    try {
      const qs = new URLSearchParams({ license: deckKey.license, module: deckKey.module });
      const res = await fetch(`/api/study/usage?${qs.toString()}`, { cache: 'no-store' });
      const j = await res.json().catch(() => null);
      if (res.ok && j?.ok && j.usage) {
        setUsage({
          flashcards: Number(j.usage.flashcards ?? 0),
          practice: Number(j.usage.practice ?? 0),
          test: Number(j.usage.test ?? 0),
        });
      }
    } catch {
      /* saldo é UX — a imposição acontece no arranque (start) */
    }
  }, [deckKey]);
  useEffect(() => {
    void refreshUsage();
  }, [refreshUsage, screenMode]);

  // Autorização de arranque no servidor. Devolve true se a sessão
  // pode começar (uso consumido, ou modo ilimitado). Em 429 mostra a
  // linha de limite e devolve false. Se o servidor não responder ou a
  // contagem estiver indisponível (503), um modo COM teto não arranca
  // às cegas — o cliente nunca é a única barreira; modo ilimitado
  // (premium/standard nos modos ∞) segue sem depender da contagem.
  const authorizeStart = async (
    modeToUse: 'flashcard' | 'practice' | 'test',
  ): Promise<boolean> => {
    if (!deckKey) return true; // FAM/sem licença: sem planCaps (gate próprio do FAM)
    const kind =
      modeToUse === 'flashcard' ? 'flashcards' : modeToUse === 'practice' ? 'practice' : 'test';
    const cap = !caps
      ? Infinity
      : kind === 'flashcards'
        ? caps.flashcardsPerDay
        : kind === 'practice'
          ? caps.practicePerDay
          : caps.testsPerWeek;
    try {
      const res = await fetch('/api/study/start', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ license: deckKey.license, module: deckKey.module, mode: kind }),
      });
      const j = await res.json().catch(() => null);
      if (res.ok && j?.ok) {
        if (j.usage) setUsage(j.usage);
        return true;
      }
      if (res.status === 429) {
        if (j?.usage) setUsage(j.usage);
        setLimitNotice(kind);
        return false;
      }
      return !Number.isFinite(cap);
    } catch {
      return !Number.isFinite(cap);
    }
  };

  const [lockedQuestions, setLockedQuestions] = useState<
    Record<QuestionId, boolean>
  >({});

  // Modo TESTE (decisão do dono, 30/nov/2026): a resposta NÃO trava —
  // o aluno pode voltar e TROCAR até finalizar, como nas provas reais
  // (TC/FAA/ANAC permitem revisar antes de entregar). Pra maestria
  // (questionScores) não contar dobrado numa troca, guardamos o score
  // de cada questão ANTES da primeira resposta desta sessão de teste;
  // numa troca, o score é recalculado dessa base com a resposta FINAL.
  const testAnswerBaseRef = useRef<Record<QuestionId, number>>({});

  // ✅ para evitar salvar histórico 2x ao entrar em results
  const savedResultRef = useRef(false);

  // ✅ para evitar auto-finalize rodar 2x
  const autoFinishRef = useRef(false);

  // Ranking de mérito (30/nov/2026): reportar o >90% ao servidor 1x
  // por resultado e guardar a resposta pro aviso na tela de resultado.
  const meritReportedRef = useRef(false);
  const [meritNotice, setMeritNotice] = useState<MeritNoticeData | null>(null);

  // Ajuste da regra da medalha (dono, 2/dez/2026): o >90% só vira
  // mérito em MODO PROVA com a seleção do deck em Full (DECK INTEIRO
  // = todas as seções deste módulo). A flag é capturada no início de
  // cada teste — é a configuração DAQUELA volta que vale, não a
  // seleção atual. Practice/flashcard nunca geram mérito.
  const meritFullDeckRef = useRef(false);

  // Deck inteiro = a seleção efetiva cobre TODAS as seções do módulo.
  // Espelha a semântica do buildDeckForSections: seleção vazia cai
  // pra todas as seções.
  const selectionIsFullDeck = (ids: string[]): boolean => {
    const active = ids.length > 0 ? ids : sectionIds;
    return (
      sectionIds.length > 0 &&
      active.length >= sectionIds.length &&
      sectionIds.every((id) => active.includes(id))
    );
  };

  // Progresso no servidor (30/nov/2026): contexto (agência, licença)
  // deste módulo, o mapa que o servidor já confirmou (pra calcular o
  // delta que sobe) e a guarda de 1 reporte por sessão de prática.
  const progressCtx = useMemo(
    () => progressContextFor(licenseId, moduleId),
    [licenseId, moduleId],
  );

  // Resumo de progresso DESTE módulo (servidor, fonte única via
  // useModuleProgress): alimenta os contadores dos botões
  // Prática/Exame, o resumo rápido da Visão geral, os registos de
  // tentativas e o separador Progresso. Relido quando o aluno
  // volta ao início (screenMode), pra contar a sessão que acabou
  // de fazer. Substitui a antiga faixa de desempenho fundida
  // (dono, 21/dez/2026 13:12): o conteúdo redistribui-se pelos
  // botões, cada um com a sua coisa isolada.
  const moduleProgress = useModuleProgress(progressCtx, moduleId, screenMode);
  const progressMod =
    moduleProgress.kind === 'ready' ? moduleProgress.mod : null;
  const progressSessions =
    moduleProgress.kind === 'ready' ? moduleProgress.sessions : [];
  const progressSyncedRef = useRef<QuestionScoreMap>({});
  const progressSyncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const practiceReportedRef = useRef(false);

  // ----------------------------------------------------
  // Helpers sections
  // ----------------------------------------------------

  const getSectionById = (id: string) => sections.find((s) => s.id === id);

  const getSectionQuestionCount = (id: string): number => {
    const section = getSectionById(id);
    return section?.questions?.length ?? 0;
  };

  const deckLabel = useMemo(() => {
    if (selectedSections.length === 0)
      return `${moduleTitle} – ${t('stNoSectionSelected')}`;
    if (selectedSections.length === sectionIds.length) {
      return `${moduleTitle} – ${t('stAllSections')}`;
    }
    const names = selectedSections
      .map((id) => getSectionById(id))
      .filter(Boolean)
      .map((s) => s!.shortTitle || s!.title);
    return `${moduleTitle} – ${names.join(', ')}`;
  }, [moduleTitle, selectedSections, sectionIds.length, sections, t]);

  // ----------------------------------------------------
  // Construção do deck
  // ----------------------------------------------------

  const buildDeckForSections = (sectionIdList: string[]): Question[] => {
    const activeIds = sectionIdList.length > 0 ? sectionIdList : sectionIds;

    const result: Question[] = [];

    activeIds.forEach((sid) => {
      const section = getSectionById(sid);
      if (!section) return;

      (section.questions || []).forEach((q) => {
        if (!q || !q.id || !q.stem || !Array.isArray(q.options)) return;

        const baseCorrect = (q.correctOptionId ?? 'A') as OptionKey;

        const baseQuestion: Question = {
          id: String(q.id),
          sectionId: sid,
          stem: q.stem,
          figure: q.figure,
          options: normalizeOptionsToRecord(q.options),
          correctAnswer: baseCorrect,

          tcSectionCode: q.tcSectionCode,
          tcSectionTitle: q.tcSectionTitle,
          tcTopicCode: q.tcTopicCode,
          tcTopicTitle: q.tcTopicTitle,
          topicPath: q.topicPath,

          references: q.references,
          explanation: q.explanation,

          difficulty: q.difficulty,
          sheetIds: q.sheetIds,
          tags: q.tags,
          lessonRef: q.lessonRef,
        };

        result.push(shuffleQuestionOptions(baseQuestion));
      });
    });

    return result;
  };

  // ----------------------------------------------------
  // Practice inteligente (30/nov/2026 — pedido do dono a partir da
  // dúvida do Douglas): antes, TODA sessão de prática remontava o deck
  // na ordem do banco, então o aluno refazia sempre as MESMAS primeiras
  // questões. Agora a prática ordena por prioridade de estudo, usando
  // o histórico local por questão (questionScores, neste aparelho):
  //   1) nunca respondidas (sem entrada no mapa),
  //   2) já respondidas com saldo de erro (score < 3: cada erro baixa
  //      1 do padrão 3, cada acerto sobe 1 — < 3 = mais erros que
  //      acertos naquela questão),
  //   3) o resto.
  // Dentro de cada faixa, embaralha (não decorar sequência); as
  // alternativas já embaralham por questão. SÓ a prática muda:
  // flashcards seguem o deck na ordem do banco e o TEST mantém o
  // sorteio balanceado de sempre.
  // ----------------------------------------------------
  const orderPracticeDeck = (
    deck: Question[],
    scores: QuestionScoreMap,
  ): Question[] => {
    const unseen: Question[] = [];
    const wrongBefore: Question[] = [];
    const rest: Question[] = [];

    deck.forEach((q) => {
      const s = scores[q.id];
      if (s === undefined) unseen.push(q);
      else if (s < 3) wrongBefore.push(q);
      else rest.push(q);
    });

    return [
      ...shuffleArray(unseen),
      ...shuffleArray(wrongBefore),
      ...shuffleArray(rest),
    ];
  };

  // ✅ TEST builder TC-like: balanceia por section weight,
  // mas dentro de cada section faz mix por tcTopicCode (round-robin)
  const buildTestExamQuestions = (
    allQs: Question[],
    selectedSectionIds: string[],
    totalQuestions: number,
  ): Question[] => {
    const activeIds =
      selectedSectionIds.length > 0 ? selectedSectionIds : sectionIds;

    const maxQuestions = Math.min(totalQuestions, allQs.length);
    if (maxQuestions <= 0) return [];

    // 1) calcula pesos por section
    const sectionWeight: Record<string, number> = {};
    let totalWeight = 0;

    activeIds.forEach((sid) => {
      const w = getSectionById(sid)?.weight ?? 1;
      sectionWeight[sid] = w;
      totalWeight += w;
    });

    // 2) monta pools por section -> topicKey -> questions[]
    const perSectionTopicPools: Record<string, Record<string, Question[]>> = {};

    activeIds.forEach((sid) => {
      const sectionQs = allQs.filter((q) => q.sectionId === sid);
      const topicPools: Record<string, Question[]> = {};

      shuffleArray(sectionQs).forEach((q) => {
        const key = safeTopicKey(q);
        if (!topicPools[key]) topicPools[key] = [];
        topicPools[key].push(q);
      });

      perSectionTopicPools[sid] = topicPools;
    });

    // 3) pega "target" por section (peso), usando round-robin topic
    const selected: Question[] = [];
    const leftovers: Question[] = [];

    let remaining = maxQuestions;

    activeIds.forEach((sid) => {
      if (remaining <= 0) return;

      const topicPools = perSectionTopicPools[sid] ?? {};
      const availableCount = Object.values(topicPools).reduce(
        (sum, arr) => sum + arr.length,
        0,
      );
      if (availableCount <= 0) return;

      const ideal = Math.round((maxQuestions * sectionWeight[sid]) / totalWeight);
      const target = Math.min(ideal, availableCount, remaining);

      const picked = roundRobinPick(topicPools, target);
      selected.push(...picked);
      remaining -= picked.length;

      // sobras dessa section (pra fill)
      const rest = Object.values(topicPools).flat();
      leftovers.push(...rest);
    });

    // 4) fill geral (também misturado por topicKey)
    if (remaining > 0 && leftovers.length > 0) {
      const globalTopicPools: Record<string, Question[]> = {};
      shuffleArray(leftovers).forEach((q) => {
        const key = safeTopicKey(q);
        if (!globalTopicPools[key]) globalTopicPools[key] = [];
        globalTopicPools[key].push(q);
      });

      selected.push(...roundRobinPick(globalTopicPools, remaining));
    }

    // 5) embaralha final (mantém mix)
    return shuffleArray(selected).slice(0, maxQuestions);
  };

  const totalQuestionsSelected = useMemo(
    () =>
      selectedSections.reduce(
        (sum, sid) => sum + getSectionQuestionCount(sid),
        0,
      ),
    [selectedSections, sections],
  );

  // Estatísticas do cabeçalho desenhado (novo padrão): banco inteiro
  // do módulo (rawSections, sem o filtro de folha), vistas/dominadas
  // do mapa de scores — régua da casa: dominada = score >= 3
  // (lib/progress.ts). "Erros à espera" = vistas ainda não dominadas,
  // o mesmo poço que a prática inteligente prioriza.
  const bankQuestions = useMemo(
    () => rawSections.reduce((a, s) => a + (s.questions?.length ?? 0), 0),
    [rawSections],
  );
  const moduleSheets = useMemo(
    () => sheetsForModule(licenseId, moduleId),
    [licenseId, moduleId],
  );
  // Folhas DA matéria deste módulo (dono, 21/dez/2026 11:14): a
  // repartição das Dominadas usa só estas — as ligações transversais
  // (folha de outra matéria com questões neste deck) ficam fora.
  // Ver ownSheetsForModule em lib/studySheets/moduleSheets.ts.
  const ownSheets = useMemo(
    () => ownSheetsForModule(licenseId, moduleId),
    [licenseId, moduleId],
  );
  const seenInModule = useMemo(() => {
    let seen = 0;
    let mastered = 0;
    for (const s of rawSections) {
      for (const q of s.questions ?? []) {
        const sc = questionScores[q.id];
        if (sc !== undefined) {
          seen += 1;
          if (sc >= 3) mastered += 1;
        }
      }
    }
    return { seen, mastered };
  }, [rawSections, questionScores]);
  const weakQuestions = useMemo(() => {
    if (seenInModule.seen === 0) return [];
    return buildDeckForSections(sectionIds).filter((q) => {
      const sc = questionScores[q.id];
      return sc !== undefined && sc < 3;
    });
  }, [sectionIds, questionScores, seenInModule.seen]);

  // Repartição por tópico do painel das Dominadas (dono,
  // 21/dez/2026, com a correção das 11:14). Fonte: o mapa de
  // scores DESTE módulo (local mesclado com o servidor na
  // abertura — os mesmos scores que alimentam o resumo de
  // progresso), agregado por tópico. Tópico = folha desenhada
  // DA MATÉRIA deste módulo (ownSheets — só os grupos próprios
  // da matéria; as folhas de outras matérias ligadas ao deck
  // NÃO entram: na página de Airframe só tópicos de Airframe);
  // módulo sem folhas próprias cai pras seções do deck (que são
  // as matérias do próprio exame). A classificação é a régua
  // única de lib/masteryBand (6 níveis + Iniciado, amostra
  // mínima adaptativa, % = dominadas sobre o TOTAL do tópico;
  // dominada = score ≥3, a régua da casa).
  // Tópico sem nenhuma vista fica fora da repartição.
  type TopicRow = { name: string; seen: number; mastered: number; total: number };
  const topicRows = useMemo<TopicRow[]>(() => {
    const rows: TopicRow[] = [];
    const tally = (name: string, qs: { id: string }[]) => {
      let seen = 0;
      let mastered = 0;
      for (const q of qs) {
        const sc = questionScores[q.id];
        if (sc !== undefined) {
          seen += 1;
          if (sc >= 3) mastered += 1;
        }
      }
      if (seen > 0) {
        rows.push({ name, seen, mastered, total: qs.length });
      }
    };
    if (ownSheets.length > 0) {
      const all = rawSections.flatMap((s) => s.questions ?? []);
      for (const ms of ownSheets) {
        const want = ms.sheetId.trim().toUpperCase();
        tally(
          lang === 'pt' ? ms.titlePt : ms.titleEn,
          all.filter((q) =>
            (q.sheetIds ?? []).some(
              (id) => String(id).trim().toUpperCase() === want,
            ),
          ),
        );
      }
    } else {
      for (const s of rawSections) {
        tally(
          s.shortTitle ||
            (lang === 'pt' || lang === 'es' || lang === 'fr'
              ? (s.titleByLang?.[lang] ?? s.title)
              : s.title),
          s.questions ?? [],
        );
      }
    }
    return rows;
  }, [ownSheets, rawSections, questionScores, lang]);

  // Repartição completa por tópico pro painel de Progresso do
  // módulo (dono, 21/dez/2026 08:51): todos os tópicos DA MATÉRIA
  // com atividade, classificados pela régua ÚNICA da casa
  // (lib/masteryBand — desde 21/dez/2026 13:44: 6 níveis, Fraco /
  // Progredindo / Bom / Forte / Dominado, com amostra mínima
  // adaptativa; abaixo dela 'started', estado auxiliar sem juízo),
  // ordenados do mais fraco pro mais forte — é a vista onde o
  // aluno decide o foco. A classificação usa a fração exata; a %
  // mostrada é arredondada.
  const topicBreakdown = useMemo<TopicBreakdownRow[]>(() => {
    const order = { weak: 0, progressing: 1, good: 2, strong: 3, mastered: 4, started: 5, notstarted: 6 } as const;
    return topicRows
      .map((r) => {
        const frac = r.total > 0 ? r.mastered / r.total : 0;
        return {
          name: r.name,
          seen: r.seen,
          mastered: r.mastered,
          total: r.total,
          pct: Math.round(frac * 100),
          band: classifyMasteryBand(r.seen, r.mastered, r.total).kind,
        };
      })
      .sort((a, b) => order[a.band] - order[b.band] || a.pct - b.pct || b.seen - a.seen);
  }, [topicRows]);

  // Faixa de domínio POR SEÇÃO do seletor (extensão do dono,
  // 21/dez/2026 02:54): cada cartão de seção/assunto do
  // construtor do baralho (separadores Prática E Exame — o
  // cartão é partilhado) mostra a faixa do aluno NAQUELE
  // assunto, pra ele decidir onde focar o estudo. Agregado das
  // questões da própria seção tal como o cartão a apresenta,
  // sobre o mesmo mapa de scores — sem segunda contagem e SEM
  // mexer na pré-seleção (continua o banco inteiro marcado; o
  // selo informa, não decide pelo aluno).
  const sectionBands = useMemo(() => {
    const out = new Map<string, MasteryBand>();
    for (const s of sections) {
      let seen = 0;
      let mastered = 0;
      for (const q of s.questions ?? []) {
        const sc = questionScores[q.id];
        if (sc !== undefined) {
          seen += 1;
          if (sc >= 3) mastered += 1;
        }
      }
      const band = classifyMasteryBand(seen, mastered, (s.questions ?? []).length);
      if (band) out.set(s.id, band);
    }
    return out;
  }, [sections, questionScores]);

  // Faixa de domínio POR TÓPICO TC (extensão 02:55): o ecrã de
  // resultados da prova reparte por tópicos TC — é a superfície
  // de assuntos que o modo prova tem — e cada linha ganha o
  // mesmo selo, agregado de todas as questões do módulo com
  // esse tcTopicCode, sobre o mesmo mapa de scores e a mesma
  // régua. (Os resultados da prática não têm repartição por
  // assunto — nada a selar lá; nenhuma superfície nova criada.)
  const topicBandByCode = useMemo(() => {
    const tally = new Map<string, { seen: number; mastered: number; total: number }>();
    for (const s of rawSections) {
      for (const q of s.questions ?? []) {
        if (!q.tcTopicCode) continue;
        const e = tally.get(q.tcTopicCode) ?? { seen: 0, mastered: 0, total: 0 };
        e.total += 1;
        const sc = questionScores[q.id];
        if (sc !== undefined) {
          e.seen += 1;
          if (sc >= 3) e.mastered += 1;
        }
        tally.set(q.tcTopicCode, e);
      }
    }
    const out = new Map<string, MasteryBand>();
    for (const [code, e] of tally) {
      const band = classifyMasteryBand(e.seen, e.mastered, e.total);
      if (band) out.set(code, band);
    }
    return out;
  }, [rawSections, questionScores]);

  // Selo curto da faixa (cartões claros): o componente partilhado
  // MasteryBandChip (a mesma linguagem visual — esmeralda/âmbar/
  // rosa, cinzento pra Não iniciado/Iniciado) — desde 21/dez/2026
  // (09:16) os espaços de licença selam com o mesmo componente.
  const renderBandChip = (band: MasteryBand | null | undefined) => (
    <MasteryBandChip band={band} />
  );

  // ----------------------------------------------------
  // Efeitos: carregar scores
  // ----------------------------------------------------

  useEffect(() => {
    setQuestionScores(loadQuestionScores(moduleId));
    progressSyncedRef.current = {};
    practiceReportedRef.current = false;

    // Progresso no servidor (30/nov/2026): na abertura, busca o mapa
    // do servidor e MESCLA com o local valendo o MAIOR score por
    // questão — trocar de aparelho não perde progresso. O que o
    // local tiver à frente do servidor vira delta e sobe pelo efeito
    // de salvamento abaixo. Sem login/sem tabela/sem rede: segue
    // 100% local, como era antes. A fila de sessões pendentes também
    // tenta subir aqui.
    if (!progressCtx) return;
    let alive = true;
    void flushProgressOutbox();
    (async () => {
      const serverMap = await fetchServerScoreMap(progressCtx, moduleId);
      if (!alive || !serverMap) return;
      progressSyncedRef.current = { ...serverMap };
      setQuestionScores((local) => mergeScoreMaps(local, serverMap));
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId]);

  useEffect(() => {
    saveQuestionScores(moduleId, questionScores);

    // Sync do delta pro servidor (debounce): só sobe o que mudou em
    // relação ao último mapa confirmado; se o envio falhar, o delta
    // continua pendente e tenta de novo na próxima mudança/abertura.
    if (!progressCtx) return;
    const delta = Object.entries(questionScores)
      .filter(([q, s]) => progressSyncedRef.current[q] !== s)
      .map(([questionId, score]) => ({ questionId, score }));
    if (delta.length === 0) return;
    if (progressSyncTimerRef.current) clearTimeout(progressSyncTimerRef.current);
    progressSyncTimerRef.current = setTimeout(() => {
      void (async () => {
        const ok = await reportScoreDelta(progressCtx, moduleId, delta);
        if (ok) {
          for (const d of delta) progressSyncedRef.current[d.questionId] = d.score;
        }
      })();
    }, 800);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId, questionScores]);

  // timer
  useEffect(() => {
    if (!isTimerRunning || timeLeft === null) return;

    if (timeLeft <= 0) {
      setIsTimerRunning(false);
      setTimeLeft(0);
      setScreenMode('results');
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev !== null ? prev - 1 : prev));
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  // ----------------------------------------------------
  // Handlers gerais
  // ----------------------------------------------------

  const handleToggleSection = (sid: string) => {
    setSelectedSections((prev) =>
      prev.includes(sid) ? prev.filter((id) => id !== sid) : [...prev, sid],
    );
  };

  const handleSelectAllSections = () => {
    setSelectedSections(sectionIds);
  };

  const finishTest = useCallback(() => {
    setScreenMode('results');
    setIsTimerRunning(false);
  }, []);

  // Limite do tier gratuito (Esqueleto, estágio 2 — design 6.3):
  // até 30/nov/2026 isto era um confirm() que jogava o aluno pra
  // Meus Planos. Agora o aviso é uma linha na própria tela inicial do
  // motor, com LINK DE TEXTO pro cartão de desbloqueio no topo da
  // página da licença (renderizada no screenMode 'home', abaixo) —
  // nunca um modal de venda, nunca um segundo botão de compra.

  const handleStartQuiz = async (modeToUse: 'flashcard' | 'practice' | 'test') => {
    if (sections.length === 0) {
      alert(t('stAlertNoSections'));
      return;
    }

    const deck = buildDeckForSections(selectedSections);
    if (deck.length === 0) {
      alert(t('stAlertNoQuestions'));
      return;
    }

    // reset guards
    savedResultRef.current = false;
    autoFinishRef.current = false;
    meritReportedRef.current = false;
    practiceReportedRef.current = false;
    setMeritNotice(null);
    // Mérito: congela a configuração DESTA volta (deck inteiro ou não).
    meritFullDeckRef.current =
      modeToUse === 'test' && selectionIsFullDeck(selectedSections);

    // ----------------------------------------------------
    // Experience gating — Missão 4 · F1: quem autoriza e CONTA é o
    // servidor (POST /api/study/start, consumo atómico por uso —
    // decisão do dono, 3/dez/2026: cada sessão soma +1, o teto conta
    // sessões, não o tamanho do deck). Teto atingido → a linha de
    // limite mostra-se e a sessão não começa.
    // ----------------------------------------------------
    const allowed = await authorizeStart(modeToUse);
    if (!allowed) return;

    // Passou pelo teto: a sessão vai começar — o aviso de limite sai.
    setLimitNotice(null);
    // O uso acabou de ser consumido no servidor: o saldo desce na hora.
    void refreshUsage();

    if (modeToUse === 'test') {
      const testQuestions = buildTestExamQuestions(
        deck,
        selectedSections,
        defaultTestQuestionCount,
      );

      setQuestions(testQuestions);
      // Tempo proporcional ao nº de questões, ao ritmo da licença
      // (casa: 1 min/questão, decisão do dono 29/nov/2026; EASA
      // Part-66: 75 s/questão, Appendix II — 12/dez/2026).
      setTimeLeft(testQuestions.length * examConfig.secondsPerQuestion);
      setIsTimerRunning(true);
    } else {
      // Practice entra na ordem inteligente (não vistas → já erradas →
      // resto); flashcards seguem o deck na ordem do banco.
      setQuestions(
        modeToUse === 'practice'
          ? orderPracticeDeck(deck, questionScores)
          : deck,
      );
      setTimeLeft(null);
      setIsTimerRunning(false);
    }

    setAllQuestions(deck);
    setStudyMode(modeToUse);
    setScreenMode('quiz');
    setCurrentQuestionIndex(0);
    setSelectedAnswer('');
    setUserAnswers([]);
    setShowFeedback(false);
    setIsCorrect(false);
    setLockedQuestions({});
    testAnswerBaseRef.current = {};
  };

  // "Os meus erros" (hub de prática, novo padrão): sessão de prática
  // só com as questões vistas e ainda não dominadas deste módulo, na
  // ordem inteligente. Conta como prática no teto do plano (o servidor
  // autoriza e conta, como em qualquer arranque).
  const handleStartErrors = async () => {
    if (weakQuestions.length === 0) return;

    savedResultRef.current = false;
    autoFinishRef.current = false;
    meritReportedRef.current = false;
    practiceReportedRef.current = false;
    setMeritNotice(null);
    meritFullDeckRef.current = false;

    const allowed = await authorizeStart('practice');
    if (!allowed) return;

    setLimitNotice(null);
    void refreshUsage();

    setQuestions(orderPracticeDeck(weakQuestions, questionScores));
    setAllQuestions(weakQuestions);
    setStudyMode('practice');
    setScreenMode('quiz');
    setCurrentQuestionIndex(0);
    setSelectedAnswer('');
    setUserAnswers([]);
    setShowFeedback(false);
    setIsCorrect(false);
    setLockedQuestions({});
    testAnswerBaseRef.current = {};
    setTimeLeft(null);
    setIsTimerRunning(false);
  };

  const handleGoHome = () => {
    setScreenMode('home');
    setCurrentQuestionIndex(0);
    setSelectedAnswer('');
    setShowFeedback(false);
    setUserAnswers([]);
    setLockedQuestions({});
    testAnswerBaseRef.current = {};
    setTimeLeft(null);
    setIsTimerRunning(false);

    // reset guards (pra não carregar “state velho” num novo test)
    savedResultRef.current = false;
    autoFinishRef.current = false;
    meritReportedRef.current = false;
    meritFullDeckRef.current = false;
    practiceReportedRef.current = false;
    setMeritNotice(null);
  };

  const handleAnswerSelect = (value: string) => {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) return;

    // PRÁTICA trava na resposta (o feedback é imediato — travar é o
    // desenho certo lá). TESTE não trava mais (decisão do dono,
    // 30/nov/2026): selecionar de novo SUBSTITUI a resposta registrada
    // (o upsert em userAnswers, abaixo, já é por questionId).
    if (studyMode === 'practice' && lockedQuestions[currentQuestion.id]) {
      return;
    }

    setSelectedAnswer(value);

    if (studyMode === 'flashcard') return;

    const correct = value === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(studyMode === 'practice');

    if (studyMode === 'test') {
      // Maestria sem contagem dobrada: na 1ª resposta da sessão,
      // fixa a base; numa troca, volta à base e aplica SÓ a final.
      if (testAnswerBaseRef.current[currentQuestion.id] === undefined) {
        testAnswerBaseRef.current[currentQuestion.id] =
          questionScores[currentQuestion.id] ?? 3;
      }
      const base = testAnswerBaseRef.current[currentQuestion.id];
      setQuestionScores((prev) =>
        applyAnswerToScore(
          { ...prev, [currentQuestion.id]: base },
          currentQuestion.id,
          correct,
        ),
      );
    } else {
      setQuestionScores((prev) =>
        applyAnswerToScore(prev, currentQuestion.id, correct),
      );
    }

    setUserAnswers((prev) => {
      const existingIndex = prev.findIndex(
        (a) => a.questionId === currentQuestion.id,
      );
      const answer: UserAnswer = {
        questionId: currentQuestion.id,
        selectedAnswer: value as OptionKey,
        isCorrect: correct,
        tcSectionCode: currentQuestion.tcSectionCode,
        tcTopicCode: currentQuestion.tcTopicCode,
      };

      if (existingIndex >= 0) {
        const copy = [...prev];
        copy[existingIndex] = answer;
        return copy;
      }
      return [...prev, answer];
    });

    if (studyMode === 'practice') {
      setLockedQuestions((prev) => ({ ...prev, [currentQuestion.id]: true }));
    }

    // ✅ REMOVIDO: auto-finalize antigo (stale state)
    // Agora é garantido via useEffect (abaixo).
  };

  // Navegação: a questão já respondida reabre com a resposta
  // registrada marcada. No TESTE é ela que vale até o aluno trocar.
  // Na PRÁTICA a questão reabre TRAVADA, com o feedback já dado —
  // revisão só de leitura: a seleção e o feedback voltam do registo
  // e o clique não muda nada (a trava em handleAnswerSelect mantém).
  // Questão da prática ainda não respondida reabre limpa, como
  // sempre; flashcards seguem com seleção limpa ao navegar.
  const recordedSelectionFor = (q: Question | undefined) => {
    if (!q || studyMode === 'flashcard')
      return { value: '', correct: false, answered: false };
    const rec = userAnswers.find((a) => a.questionId === q.id);
    if (studyMode === 'practice') {
      if (!rec || !lockedQuestions[q.id])
        return { value: '', correct: false, answered: false };
      return {
        value: rec.selectedAnswer,
        correct: rec.isCorrect,
        answered: true,
      };
    }
    return {
      value: rec?.selectedAnswer ?? '',
      correct: rec?.isCorrect ?? false,
      answered: !!rec,
    };
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex >= questions.length - 1) {
      if (studyMode === 'test') {
        finishTest();
      } else if (studyMode === 'practice') {
        setScreenMode('practiceResults');
      } else {
        setCurrentQuestionIndex(0);
      }
      setSelectedAnswer('');
      setShowFeedback(false);
      setIsCorrect(false);
      return;
    }

    const nextIndex = currentQuestionIndex + 1;
    setCurrentQuestionIndex(nextIndex);
    const rec = recordedSelectionFor(questions[nextIndex]);
    setSelectedAnswer(rec.value);
    setIsCorrect(rec.correct);
    if (studyMode === 'practice') {
      // Já respondida → reabre com o feedback dado; por responder →
      // sem feedback, como sempre.
      setShowFeedback(rec.answered);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex === 0) return;
    const prevIndex = currentQuestionIndex - 1;
    setCurrentQuestionIndex(prevIndex);
    const rec = recordedSelectionFor(questions[prevIndex]);
    setSelectedAnswer(rec.value);
    setIsCorrect(rec.correct);
    if (studyMode === 'practice') {
      // Já respondida → reabre com o feedback dado; por responder →
      // sem feedback, como sempre.
      setShowFeedback(rec.answered);
    }
  };

  const handleRestartCurrentMode = async () => {
    if (questions.length === 0) return;

    // Repetir é uma NOVA sessão: também passa pela autorização e
    // contagem do servidor (Missão 4 · F1) — sem isto, o "repeat"
    // furava o teto com o deck já carregado. Teto atingido → volta
    // à home, onde a linha de limite está visível.
    const allowed = await authorizeStart(studyMode);
    if (!allowed) {
      handleGoHome();
      return;
    }

    savedResultRef.current = false;
    autoFinishRef.current = false;
    meritReportedRef.current = false;
    practiceReportedRef.current = false;
    setMeritNotice(null);
    // Repetir o teste reconstrói da MESMA seleção — a flag de deck
    // inteiro é recapturada pra volta nova valer pela própria config.
    meritFullDeckRef.current =
      studyMode === 'test' && selectionIsFullDeck(selectedSections);

    if (studyMode === 'test') {
      const newTestQuestions = buildTestExamQuestions(
        allQuestions,
        selectedSections,
        defaultTestQuestionCount,
      );

      setQuestions(newTestQuestions);
      // Repetir o teste usa o MESMO ritmo da licença (examConfig).
      setTimeLeft(newTestQuestions.length * examConfig.secondsPerQuestion);
      setIsTimerRunning(true);
    } else {
      const deck = buildDeckForSections(selectedSections);
      // "Repeat practice" também usa a ordem inteligente, já com os
      // scores atualizados pela sessão que acabou de terminar.
      setQuestions(
        studyMode === 'practice'
          ? orderPracticeDeck(deck, questionScores)
          : deck,
      );
      setTimeLeft(null);
      setIsTimerRunning(false);
    }

    setCurrentQuestionIndex(0);
    setSelectedAnswer('');
    setShowFeedback(false);
    setUserAnswers([]);
    setLockedQuestions({});
    testAnswerBaseRef.current = {};
    setScreenMode('quiz');
  };

  const handlePracticeOnlyIncorrect = () => {
    const incorrectIds = userAnswers
      .filter((a) => !a.isCorrect)
      .map((a) => a.questionId);

    const incorrectQuestions = questions.filter((q) =>
      incorrectIds.includes(q.id),
    );

    if (incorrectQuestions.length === 0) {
      handleRestartCurrentMode();
      return;
    }

    setQuestions(incorrectQuestions);
    setCurrentQuestionIndex(0);
    setSelectedAnswer('');
    setShowFeedback(false);
    setUserAnswers([]);
    setLockedQuestions({});
    testAnswerBaseRef.current = {};
    practiceReportedRef.current = false;
    setScreenMode('quiz');
  };

  const calculateScore = () => {
    const total = questions.length;
    const correct = userAnswers.filter((a) => a.isCorrect).length;
    const answered = userAnswers.length;
    const incorrect = Math.max(answered - correct, 0);
    const unanswered = Math.max(total - answered, 0);
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

    return { total, correct, answered, incorrect, unanswered, percentage };
  };

  // relatório estilo TC (por tópico)
  const calculateTopicBreakdown = () => {
    const topicTitleByCode: Record<string, string> = {};
    const sectionTitleByCode: Record<string, string> = {};

    for (const q of questions) {
      if (q.tcTopicCode && q.tcTopicTitle)
        topicTitleByCode[q.tcTopicCode] = q.tcTopicTitle;
      if (q.tcSectionCode && q.tcSectionTitle)
        sectionTitleByCode[q.tcSectionCode] = q.tcSectionTitle;
    }

    const stats: Record<
      string,
      { total: number; correct: number; sectionCode?: string }
    > = {};

    for (const ans of userAnswers) {
      if (!ans.tcTopicCode) continue;
      if (!stats[ans.tcTopicCode]) {
        stats[ans.tcTopicCode] = {
          total: 0,
          correct: 0,
          sectionCode: ans.tcSectionCode,
        };
      }
      stats[ans.tcTopicCode].total += 1;
      if (ans.isCorrect) stats[ans.tcTopicCode].correct += 1;
    }

    const rows = Object.entries(stats)
      .map(([topicCode, v]) => {
        const percent =
          v.total > 0 ? Math.round((v.correct / v.total) * 100) : 0;
        return {
          topicCode,
          topicTitle: topicTitleByCode[topicCode] ?? '',
          sectionCode: v.sectionCode ?? '',
          sectionTitle: v.sectionCode
            ? sectionTitleByCode[v.sectionCode] ?? ''
            : '',
          total: v.total,
          correct: v.correct,
          percent,
          classification: classifyTopic(percent),
        };
      })
      .sort((a, b) => {
        const sc = a.sectionCode.localeCompare(b.sectionCode);
        if (sc !== 0) return sc;
        const tc = a.topicCode.localeCompare(b.topicCode);
        if (tc !== 0) return tc;
        return a.percent - b.percent;
      });

    return rows;
  };

  const currentQuestion = questions[currentQuestionIndex];
  const currentScore =
    currentQuestion && questionScores
      ? getQuestionScore(questionScores, currentQuestion.id)
      : 3;

  const progress =
    questions.length > 0
      ? ((currentQuestionIndex + 1) / questions.length) * 100
      : 0;

  // ----------------------------------------------------
  // ✅ FIX 1: Auto-finalize confiável (sem stale state)
  // ----------------------------------------------------
  useEffect(() => {
    if (studyMode !== 'test') return;
    if (screenMode !== 'quiz') return;
    if (!questions || questions.length === 0) return;

    if (userAnswers.length < questions.length) return;
    if (autoFinishRef.current) return;

    autoFinishRef.current = true;
    finishTest();
  }, [studyMode, screenMode, userAnswers.length, questions.length, finishTest]);

  // ----------------------------------------------------
  // ✅ FIX 2: Salvar histórico 1x (hook top-level)
  // ----------------------------------------------------
  useEffect(() => {
    if (studyMode !== 'test') return;
    if (screenMode !== 'results') return;
    if (savedResultRef.current) return;

    const { total, correct, answered, incorrect, unanswered, percentage } =
      calculateScore();

    // Corte da licença (examConfig): 75% EASA Part-66, 70% casa.
    const passMark = examConfig.passMark;
    const pass = percentage >= passMark;

    const topicRows = calculateTopicBreakdown();
    const focusTopics = topicRows
      .filter((r) => r.classification === 'Needs Study')
      .map((r) => r.topicCode);

    const entry: TestHistoryEntry = {
      ts: Date.now(),
      total,
      correct,
      answered,
      incorrect,
      unanswered,
      percentage,
      passMark,
      pass,
      focusTopics,
    };

    const prev = loadTestHistory(moduleId);
    const next = [entry, ...prev].slice(0, 30);
    saveTestHistory(moduleId, next);

    // Progresso no servidor (30/nov/2026): o teste fechado vira uma
    // sessão DATADA no servidor (fila local com sessionKey — sobe
    // agora ou numa próxima abertura; ver lib/progressClient.ts).
    // A sessionKey fica guardada: é ELA que o reporte de mérito
    // apresenta ao servidor (Missão 4 · F3).
    // HIGH-1 (7/dez/2026): a folha de respostas acompanha — uma
    // entrada por questão SERVIDA (não respondida = chosen null).
    // O servidor recomputa total/correct dela, na sessão gravada e
    // no veredicto de mérito; os números declarados já não provam
    // nada sozinhos.
    // CORRECÇÃO (16/dez/2026): a folha viaja no espaço do BANCO.
    // selectedAnswer é a letra EXIBIDA (questão permutada); o
    // servidor recomputa contra o gabarito ORIGINAL — sem converter,
    // a letra embaralhada só coincidia ~25% das vezes e a nota
    // gravada colapsava para o acaso (87% reais gravaram 18%).
    // toBankKey usa o mapa inverso que shuffleQuestionOptions
    // anexou a cada questão servida (lib/optionShuffle).
    const answerSheet = questions.map((q) => {
      const ua = userAnswers.find((a) => a.questionId === q.id);
      return {
        questionId: q.id,
        chosen: ua ? toBankKey(q.displayToBankKey, ua.selectedAnswer) : null,
      };
    });
    let testSessionKey: string | null = null;
    if (progressCtx) {
      testSessionKey = queueProgressSession({
        ctx: progressCtx,
        moduleId,
        mode: 'test',
        total,
        correct,
        answers: answerSheet,
      });
    }

    // Ranking de mérito (30/nov/2026; Missão 4 · F3): teste de
    // LICENÇA acima de 90% vira evento de mérito no servidor,
    // deduplicado por exame (cada exame conta uma vez). O aviso na
    // tela só monta se o evento for NOVO — repetir o mesmo exame
    // acima de 90% não anuncia de novo. FAM não tem licenseId → não
    // reporta (FAM tem as próprias asas).
    // Ajuste do dono (2/dez/2026): a volta precisa ser de DECK
    // INTEIRO (seleção em Full = todas as seções do módulo) — volta
    // por tópico ou recorte parcial conta pro estudo, mas NÃO gera
    // medalha nem posição. E só em MODO PROVA: este efeito inteiro
    // só corre com studyMode === 'test' e a flag só é capturada em
    // início de teste — practice e flashcard nunca chegam aqui.
    // Missão 4 · F3: o cliente já NÃO declara score nem fullDeck —
    // apresenta a sessionKey da sessão que acabou de gravar e o
    // SERVIDOR recomputa score e completude a partir da StudySession
    // (sem sessão verificável, sem medalha). HIGH-1 (7/dez/2026):
    // apresenta TAMBÉM a folha de respostas — o veredicto corre
    // sobre os números recomputados dela contra o deck do servidor.
    // A fila de progresso é
    // escoada antes do reporte pra sessão já existir no servidor.
    if (
      licenseId &&
      testSessionKey &&
      percentage > 90 &&
      meritFullDeckRef.current &&
      !meritReportedRef.current
    ) {
      meritReportedRef.current = true;
      (async () => {
        try {
          await flushProgressOutbox();
          const res = await fetch('/api/merit/report', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              world: licenseId,
              examKey: moduleId,
              sessionKey: testSessionKey,
              // HIGH-1: a folha vai TAMBÉM no reporte de mérito — o
              // veredicto recomputa-se dela, não da sessão declarada.
              answers: answerSheet,
            }),
          });
          const j = await res.json().catch(() => null);
          if (j?.ok && j.recorded) {
            setMeritNotice({
              world: licenseId,
              firstInWorld: !!j.firstInWorld,
              position: typeof j.position === 'number' ? j.position : null,
            });
          }
        } catch {
          // fail-soft: sem rede ou sem a tabela em produção, nenhum
          // aviso — o estudo nunca depende do ranking
        }
      })();
    }

    savedResultRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId, studyMode, screenMode]);

  // ----------------------------------------------------
  // Progresso no servidor: sessão de PRÁTICA fechada (a tela
  // practiceResults é o fechamento da prática) vira sessão datada,
  // 1x por sessão (guarda resetada ao iniciar/repetir a prática).
  // ----------------------------------------------------
  useEffect(() => {
    if (studyMode !== 'practice') return;
    if (screenMode !== 'practiceResults') return;
    if (practiceReportedRef.current) return;
    practiceReportedRef.current = true;
    if (!progressCtx) return;

    const { total, correct } = calculateScore();
    if (total <= 0) return;
    queueProgressSession({ ctx: progressCtx, moduleId, mode: 'practice', total, correct });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId, studyMode, screenMode]);

  // ----------------------------------------------------
  // TELAS
  // ----------------------------------------------------

  // 1) Home
  if (screenMode === 'home') {
    const examDrawCount = Math.min(
      defaultTestQuestionCount ?? totalQuestionsSelected,
      totalQuestionsSelected,
    );
    const examTimeLabel = formatExamDuration(
      examDrawCount * examConfig.secondsPerQuestion,
    );
    const seenPct =
      bankQuestions > 0
        ? Math.round((seenInModule.seen / bankQuestions) * 100)
        : 0;
    // Resumo rápido da Visão geral: a última nota é o último ponto
    // da série de provas qualificantes do resumo do servidor, com
    // a sua data (a mesma régua da antiga faixa — sem série, não
    // há última nota, nada de 0% fabricado).
    const fmtSummaryDate = (iso: string): string => {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return '';
      return new Intl.DateTimeFormat(
        lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA',
        { year: 'numeric', month: 'short', day: 'numeric' },
      ).format(d);
    };
    const overviewSeries = progressMod?.examSeries ?? [];
    const lastExamPoint =
      overviewSeries.length > 0 ? overviewSeries[overviewSeries.length - 1] : null;
    const masteredBarPct =
      bankQuestions > 0 ? (seenInModule.mastered / bankQuestions) * 100 : 0;
    const seenBarPct =
      bankQuestions > 0 ? (seenInModule.seen / bankQuestions) * 100 : 0;

    const sectionsCard = (
<GlassCard>
            <CardHeader>
              <CardTitle className="text-[#0d213f]">{t('stSections')}</CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('stSectionsSub')}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {sections.length === 0 ? (
                <p className="text-sm text-[#64748b]">
                  {t('stNoSections')}
                </p>
              ) : (
                <>
                  <div className="flex justify-between items-center gap-4">
                    <p className="text-xs text-[#64748b]">
                      {t('stToggleHint')}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleSelectAllSections}
                      className={outlineBtn}
                    >
                      {t('stSelectAll')}
                    </Button>
                  </div>

                  <ul className="space-y-2">
                    {sections.map((section) => {
                      const isActive = selectedSections.includes(section.id);
                      const count = section.questions?.length ?? 0;
                      const sectionBand = sectionBands.get(section.id) ?? null;
                      const subtitle =
                        section.subtitle ||
                        `${count} ${t(count === 1 ? 'stQuestionWordOne' : 'stQuestionWordMany')}`;

                      return (
                        <li key={section.id}>
                          <button
                            type="button"
                            onClick={() => handleToggleSection(section.id)}
                            className={[
                              'w-full flex items-center justify-between rounded-2xl px-4 py-3 text-left transition',
                              isActive
                                ? 'bg-[#e6ebf1] text-[#0d213f] border-2 border-[#0b1e3a]'
                                : 'bg-[#f7f8fa] text-[#0d213f] border border-[#d7dee8] hover:bg-[#f7f8fa]',
                            ].join(' ')}
                          >
                            <span
                              aria-hidden="true"
                              className={[
                                'mr-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition',
                                isActive
                                  ? 'border-[#f59e0b] bg-[#f59e0b] text-white'
                                  : 'border-[#94a3b8] bg-white text-transparent',
                              ].join(' ')}
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={3} />
                            </span>
                            <div className="flex-1">
  <div className="text-sm font-semibold">
    {section.shortTitle ||
      (lang === 'pt' || lang === 'es' || lang === 'fr'
        ? (section.titleByLang?.[lang] ?? section.title)
        : section.title)}
  </div>

  <div
    className={
      isActive
        ? 'text-xs text-[#334155] whitespace-pre-line'
        : 'text-xs text-[#64748b] whitespace-pre-line'
    }
  >
    {subtitle}
  </div>

  {section.topics && section.topics.length > 0 ? (
    <ul
      className={
        isActive
          ? 'mt-2 space-y-1 text-xs text-[#64748b]'
          : 'mt-2 space-y-1 text-xs text-[#64748b]'
      }
    >
      {section.topics.slice(0, 4).map((t, idx) => (
        <li key={idx}>• {t}</li>
      ))}

      {section.topics.length > 4 ? (
        <li>
          •{' '}
          {t('stMoreTopics').replace(
            '{count}',
            String(section.topics.length - 4),
          )}
        </li>
      ) : null}
    </ul>
  ) : null}
</div>

                            {/* Coluna direita do cartão: selo da faixa
                                de domínio do aluno NESTA seção (02:54)
                                por cima da pílula de contagem.
                                Pílula de contagem só quando há um
                                subtítulo REAL: sem subtítulo, o fallback
                                já diz "N questões" e a pílula repetia a
                                mesma contagem ("40 40 questões" —
                                QA logado, 21/dez/2026). */}
                            {section.subtitle || sectionBand ? (
                              <div className="ml-3 flex shrink-0 flex-col items-end gap-1.5 self-center">
                                {renderBandChip(sectionBand)}
                                {section.subtitle ? (
                                  <span
                                    className={[
                                      'text-xs px-2 py-1 rounded-full border',
                                      isActive
                                        ? 'bg-[#f7f8fa] text-[#0d213f] border-[#d7dee8]'
                                        : 'bg-[#f7f8fa] text-[#64748b] border-[#d7dee8]',
                                    ].join(' ')}
                                  >
                                    <Plural
                                      count={count}
                                      one="stQuestionWordOne"
                                      many="stQuestionWordMany"
                                    />
                                  </span>
                                ) : null}
                              </div>
                            ) : null}
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  <p className="text-xs text-[#64748b]">
                    {t('stSelectedSections')}{' '}
                    <span className="font-semibold text-[#0d213f]">
                      {selectedSections.length}
                    </span>{' '}
                    · {t('rsTotal')}{' '}
                    <span className="font-semibold text-[#0d213f]">
                      {totalQuestionsSelected}
                    </span>
                  </p>
                </>
              )}
            </CardContent>
          </GlassCard>
    );

    // Botões do módulo na ordem de prioridade de navegação do
    // dono (21/dez/2026 13:12): Visão geral · Curso · Prática ·
    // Exame · Progresso. Prática e Exame levam o NÚMERO de
    // tentativas (do resumo do servidor; sem resumo, sem
    // contador — nunca um zero inventado).
    const homeTabs = [
      { id: 'overview', label: t('mdTabOverview'), Icon: LayoutGrid, count: null },
      { id: 'curso', label: t('mdTabCourse'), Icon: BookOpen, count: null },
      {
        id: 'pratica',
        label: t('mdTabPractice'),
        Icon: Brain,
        count: progressMod ? progressMod.practices : null,
      },
      {
        id: 'exame',
        label: t('mdTabExam'),
        Icon: ClipboardList,
        count: progressMod ? progressMod.tests : null,
      },
      { id: 'progresso', label: t('spProgress'), Icon: TrendingUp, count: null },
    ] as const;

    return (
      <div className="space-y-6 text-[#0d213f]">
        <div className="mx-auto max-w-3xl space-y-6">
          {/* Cabeçalho desenhado do módulo (novo padrão, mock secção 3):
              faixa navy com título, os números do módulo, o progresso
              do aluno e os separadores Curso · Prática · Exame. */}
          <div className="overflow-hidden rounded-[30px] bg-[#0b1e3a] text-white shadow-sm">
            <div className="space-y-5 p-6 md:p-8">
              <div className="space-y-2">
                <h1 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                  {moduleTitle}
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-[#c3cede]">
                  {moduleDescription}
                </p>
              </div>

              {/* Quatro cartões separados (QA logado, 21/dez/2026):
                  tamanho/tempo do exame NÃO é a nota de corte — antes
                  "90 q · 1 h 30" aparecia com o rótulo "NOTA DE CORTE:
                  70%". Agora: Banco / Vistas / Exame (nº de questões por
                  extenso + tempo) / Nota de corte (só a percentagem). */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <div className="rounded-2xl bg-white/10 px-4 py-3">
                  <p className="text-2xl font-extrabold">{bankQuestions}</p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#9fb3cc]">
                    {t('mdStatBank')}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 px-4 py-3">
                  <p className="text-2xl font-extrabold">{seenInModule.seen}</p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#9fb3cc]">
                    {t('mdStatSeen')} · {seenPct}%
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 px-4 py-3">
                  <p className="text-2xl font-extrabold">
                    {t('mdExamSizeLine')
                      .replace('{count}', String(examDrawCount))
                      .replace('{time}', examTimeLabel)}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#9fb3cc]">
                    {t('mdStatExam')}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 px-4 py-3">
                  <p className="text-2xl font-extrabold">
                    {examConfig.passMark}%
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#9fb3cc]">
                    {t('pgPassMark')}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-3 text-xs text-[#9fb3cc]">
                  <span className="font-semibold uppercase tracking-wider">
                    {t('mdProgress')}
                  </span>
                  <span>
                    {seenInModule.mastered} {t('mdStatMastered')} · {seenPct}%{' '}
                    {t('mdStatSeen')}
                  </span>
                </div>
                <div className="mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full bg-[#f59e0b]"
                    style={{ width: `${masteredBarPct}%` }}
                  />
                  <div
                    className="h-full bg-white/60"
                    style={{ width: `${Math.max(0, seenBarPct - masteredBarPct)}%` }}
                  />
                </div>
              </div>

              {/* A antiga FAIXA de desempenho fundida (estatísticas
                  + gráfico no mesmo bloco) saiu daqui (dono,
                  21/dez/2026 13:12): o cabeçalho mantém-se com o
                  título, os números e a barra de progresso, e o
                  desempenho redistribui-se pelos botões abaixo —
                  contadores e registos na Prática e no Exame, as
                  duas medidas separadas no Progresso. */}
            </div>
          </div>

          {/* Botões do módulo (padrão do espaço da licença, dono
              21/dez/2026 13:09–13:12): ABAIXO do cabeçalho, cada
              botão com UMA coisa isolada — Visão geral · Curso ·
              Prática (nº de tentativas) · Exame (nº de tentativas)
              · Progresso. Os contadores vêm do resumo do servidor
              (useModuleProgress); sem resumo, o botão vai sem
              contador em vez de inventar um zero. */}
          <div
            className="flex flex-wrap gap-x-1 gap-y-0 border-b border-[#d7dee8]"
            role="tablist"
            aria-label={moduleTitle}
          >
            {homeTabs.map(({ id, label, Icon, count }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={homeTab === id}
                onClick={() => setHomeTab(id)}
                className={[
                  '-mb-px inline-flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm font-semibold transition',
                  homeTab === id
                    ? 'border-[#f59e0b] text-[#0b1e3a]'
                    : 'border-transparent text-[#64748b] hover:border-[#d7dee8] hover:text-[#0b1e3a]',
                ].join(' ')}
              >
                <Icon className="h-4 w-4" />
                {label}
                {count !== null && count !== undefined && (
                  <span
                    className={[
                      'rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none',
                      homeTab === id
                        ? 'bg-[#f59e0b]/20 text-[#92400e]'
                        : 'bg-[#e6ebf1] text-[#64748b]',
                    ].join(' ')}
                  >
                    {count}
                  </span>
                )}
              </button>
            ))}
          </div>

{sheetFilterActive ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-[#fde68a] bg-[#fffbeb] px-4 py-3 text-sm text-amber-900">
              <GraduationCap className="h-4 w-4 shrink-0" />
              <p className="min-w-0 flex-1">
                {t('stSheetFilter')}{' '}
                <b translate="no" className="notranslate">{sheetParam}</b> ·{' '}
                {sheetQuestionCount} {t('stSheetFilterCount')}
              </p>
              <Link
                href={typeof window !== 'undefined' ? window.location.pathname : '#'}
                className="font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
              >
                {t('stSheetFilterAll')}
              </Link>
            </div>
          ) : null}

{limitNotice ? (
            <div className="flex items-start gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              <Lock className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                {t(
                  limitNotice === 'flashcards'
                    ? 'ucLimitFlashcards'
                    : limitNotice === 'practice'
                      ? 'ucLimitPractice'
                      : 'ucLimitTest',
                )}{' '}
                <Link
                  href={licenceUnlockHref(licenseId)}
                  className="font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
                >
                  {t('ucLimitUnlock')}
                </Link>
              </p>
            </div>
          ) : null}

          {homeTab === 'overview' && (
            <div className="space-y-6">
              {/* Visão geral (dono, 21/dez/2026 13:12): o resumo
                  rápido do módulo — última nota com data, melhor
                  nota quando difere, e os contadores de atividade.
                  Os números do módulo (banco, vistas, formato,
                  nota de corte) vivem no cabeçalho, que se mantém;
                  aqui não se mistura medida nenhuma: sem gráfico
                  (é do Progresso) e sem repartição por tópico
                  (também do Progresso). Sem resumo do servidor,
                  diz-se isso mesmo em vez de inventar números. */}
              <GlassCard>
                <CardHeader>
                  <CardTitle className="text-[#0d213f]">
                    {t('mdSummaryT')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {moduleProgress.kind === 'loading' ? (
                    <p className="text-sm text-[#64748b]">{t('acnLoading')}</p>
                  ) : moduleProgress.kind !== 'ready' || !progressMod ? (
                    <p className="text-sm text-[#64748b]">
                      {t('mdSummaryUnavailable')}
                    </p>
                  ) : progressMod.tests === 0 && progressMod.practices === 0 ? (
                    <p className="text-sm text-[#64748b]">{t('pgEmpty')}</p>
                  ) : (
                    <ul className="divide-y divide-[#eef1f5]">
                      {lastExamPoint && (
                        <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2">
                          <span className="text-sm text-[#64748b]">
                            {t('mdPerfLast')}
                          </span>
                          <span className="text-sm font-semibold text-[#0d213f]">
                            {lastExamPoint.pct}%{' '}
                            <span className="font-normal text-[#64748b]">
                              · {fmtSummaryDate(lastExamPoint.date)}
                            </span>
                          </span>
                        </li>
                      )}
                      {progressMod.bestExamPct !== null &&
                        lastExamPoint &&
                        progressMod.bestExamPct !== lastExamPoint.pct && (
                          <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2">
                            <span className="text-sm text-[#64748b]">
                              {t('mdPerfBest')}
                            </span>
                            <span className="text-sm font-semibold text-[#0d213f]">
                              {progressMod.bestExamPct}%
                            </span>
                          </li>
                        )}
                      <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2">
                        <span className="text-sm text-[#64748b]">
                          {t('mdPerfTests')}
                        </span>
                        <span className="text-sm font-semibold text-[#0d213f]">
                          {progressMod.tests}
                        </span>
                      </li>
                      <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2">
                        <span className="text-sm text-[#64748b]">
                          {t('mdPerfPractices')}
                        </span>
                        <span className="text-sm font-semibold text-[#0d213f]">
                          {progressMod.practices}
                        </span>
                      </li>
                      <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2">
                        <span className="text-sm text-[#64748b]">
                          {t('mdPerfQuestions')}
                        </span>
                        <span className="text-sm font-semibold text-[#0d213f]">
                          {progressMod.practicedQuestions ?? 0}
                        </span>
                      </li>
                    </ul>
                  )}
                </CardContent>
              </GlassCard>
            </div>
          )}

          {homeTab === 'curso' && (
            <div className="space-y-6">
              {/* Curso desenhado do módulo (quando existe) é o
                  primeiro bloco do separador — alinhamento EASA
                  21/dez/2026: o curso vive DENTRO do separador
                  Curso, não como cartão solto por cima do motor. */}
              {courseSlot}
              {(moduleSheets.length > 0 || !courseSlot) && (
              <GlassCard>
                <CardHeader>
                  <CardTitle className="text-[#0d213f]">
                    {t('mdCourseT')}
                  </CardTitle>
                  <CardDescription className="text-[#64748b]">
                    {t('mdCourseD')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {moduleSheets.length === 0 ? (
                    <p className="text-sm leading-relaxed text-[#64748b]">
                      {t('mdNoSheets')}
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {moduleSheets.map((ms) => (
                        <li
                          key={ms.sheetId}
                          className="group relative flex min-h-[64px] cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] px-4 py-4 transition hover:border-[#0b1e3a]/40 hover:bg-[#eef2f7]"
                        >
                          {/* Alvo primário = a LINHA inteira (Adenda 3
                              do QA, 21/dez/2026 — feedback do dono no
                              Airframe: "não foi tão intuitivo clicar
                              nos botões"): dois botões lado a lado
                              competiam e a linha não se lia como
                              clicável. Agora a linha abre a folha
                              (acção primária, camada que cobre a linha)
                              e a prática é a acção secundária — botão
                              menor, com ícone, por cima da camada.
                              Este componente é o motor de TODOS os
                              módulos/casas: o padrão fica uniforme. */}
                          <Link
                            href={`/app/sheets/${ms.sheetId.toLowerCase()}`}
                            className="absolute inset-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b1e3a]"
                            aria-label={`${t('mdReadSheet')}: ${lang === 'pt' ? ms.titlePt : ms.titleEn}`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-[#0d213f]">
                              <span
                                translate="no"
                                className="notranslate mr-2 rounded-md bg-[#0b1e3a] px-1.5 py-0.5 text-[11px] font-bold text-white"
                              >
                                {ms.sheetId}
                              </span>
                              {lang === 'pt' ? ms.titlePt : ms.titleEn}
                            </p>
                            <p className="mt-0.5 text-xs text-[#64748b]">
                              {ms.count === 1
                                ? t('mdSheetQuestionsOne')
                                : t('mdSheetQuestions').replace(
                                    '{count}',
                                    String(ms.count),
                                  )}
                            </p>
                          </div>
                          <ChevronRight
                            className="h-5 w-5 shrink-0 text-[#94a3b8] transition group-hover:translate-x-0.5 group-hover:text-[#0b1e3a]"
                            aria-hidden
                          />
                          <div className="relative z-10 shrink-0">
                            <Link
                              href={`${
                                typeof window !== 'undefined'
                                  ? window.location.pathname
                                  : '#'
                              }?sheet=${ms.sheetId}`}
                              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#0b1e3a] bg-white px-3 text-xs font-bold text-[#0b1e3a] transition hover:bg-[#f7f8fa]"
                            >
                              <Brain className="h-3.5 w-3.5" aria-hidden />
                              {t('mdPracticeSheet')}
                            </Link>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </GlassCard>
              )}

              <GlassCard>
                <CardHeader>
                  <CardTitle className="text-[#0d213f]">
                    {t('mdCourseOutlineT')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {sections.length === 0 ? (
                    <p className="text-sm text-[#64748b]">
                      {t('stNoSections')}
                    </p>
                  ) : (
                    <ol className="space-y-2">
                      {sections.map((section, i) => {
                        const count = section.questions?.length ?? 0;
                        return (
                          <li
                            key={section.id}
                            className="flex items-start gap-3 rounded-2xl border border-[#d7dee8] bg-white px-4 py-3"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0b1e3a] text-xs font-bold text-white">
                              {i + 1}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-[#0d213f]">
                                {section.shortTitle ||
                                  (lang === 'pt' || lang === 'es' || lang === 'fr'
                                    ? (section.titleByLang?.[lang] ?? section.title)
                                    : section.title)}
                              </p>
                              {section.topics && section.topics.length > 0 ? (
                                <p className="mt-0.5 text-xs leading-relaxed text-[#64748b]">
                                  {section.topics.slice(0, 4).join(' · ')}
                                  {section.topics.length > 4
                                    ? ` · ${t('stMoreTopics').replace(
                                        '{count}',
                                        String(section.topics.length - 4),
                                      )}`
                                    : ''}
                                </p>
                              ) : section.subtitle ? (
                                <p className="mt-0.5 whitespace-pre-line text-xs text-[#64748b]">
                                  {section.subtitle}
                                </p>
                              ) : null}
                            </div>
                            <span className="shrink-0 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-2 py-1 text-xs text-[#64748b]">
                              {count}{' '}
                              <Plural
                                count={count}
                                one="stQuestionWordOne"
                                many="stQuestionWordMany"
                              />
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </CardContent>
              </GlassCard>
            </div>
          )}

          {homeTab === 'pratica' && (
            <div className="space-y-6">
              {totalQuestionsSelected === 0 && (
                <p className="text-xs font-medium text-[#b45309]">
                  {t('stSelectSectionWarn')}
                </p>
              )}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="flex flex-col rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                  <p className="flex items-center gap-2 font-display text-base font-extrabold text-[#0d213f]">
                    <Brain className="h-5 w-5 text-[#b45309]" />
                    {t('mdSmartT')}
                  </p>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#64748b]">
                    {t('stPracticeDesc')}
                  </p>
                  {plan === 'basic' && caps && caps.practicePerDay > 0 ? (
                    <p className="mt-2 text-xs font-medium text-[#64748b]">
                      {t('ucBalanceToday')
                        .replace(
                          '{left}',
                          String(
                            Math.max(0, caps.practicePerDay - usage.practice),
                          ),
                        )
                        .replace('{total}', String(caps.practicePerDay))}
                    </p>
                  ) : null}
                  <Button
                    disabled={totalQuestionsSelected === 0}
                    onClick={() => handleStartQuiz('practice')}
                    className={`${primaryBtn} mt-4`}
                  >
                    {t('mdStartPractice')}
                  </Button>
                </div>

                <div className="flex flex-col rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                  <p className="flex items-center gap-2 font-display text-base font-extrabold text-[#0d213f]">
                    <RefreshCw className="h-5 w-5 text-[#b45309]" />
                    {t('mdErrorsT')}
                  </p>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#64748b]">
                    {t('mdErrorsD')}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-[#0d213f]">
                    {weakQuestions.length > 0
                      ? t('mdErrorsWaiting').replace(
                          '{count}',
                          String(weakQuestions.length),
                        )
                      : seenInModule.seen === 0
                        ? // Estado zero verdadeiro (QA 21/dez): com 0
                          // questões vistas NÃO se pode dizer "todas
                          // dominadas" — ainda não viu nenhuma.
                          t('mdErrorsNoneYet')
                        : t('mdErrorsNone')}
                  </p>
                  <Button
                    disabled={weakQuestions.length === 0}
                    onClick={() => void handleStartErrors()}
                    className={`${primaryBtn} mt-4`}
                  >
                    {t('mdReviewErrors')}
                  </Button>
                </div>

                <div className="flex flex-col rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                  <p className="flex items-center gap-2 font-display text-base font-extrabold text-[#0d213f]">
                    <Layers className="h-5 w-5 text-[#b45309]" />
                    {t('stFlash')}
                  </p>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#64748b]">
                    {t('stFlashDesc')}
                  </p>
                  {plan === 'basic' && caps && caps.flashcardsPerDay > 0 ? (
                    <p className="mt-2 text-xs font-medium text-[#64748b]">
                      {t('ucBalanceToday')
                        .replace(
                          '{left}',
                          String(
                            Math.max(
                              0,
                              caps.flashcardsPerDay - usage.flashcards,
                            ),
                          ),
                        )
                        .replace('{total}', String(caps.flashcardsPerDay))}
                    </p>
                  ) : null}
                  <Button
                    disabled={totalQuestionsSelected === 0}
                    onClick={() => handleStartQuiz('flashcard')}
                    className={`${primaryBtn} mt-4`}
                  >
                    {t('mdStartFlash')}
                  </Button>
                </div>
              </div>

              {sectionsCard}

              {/* Registo das últimas tentativas de prática (dono,
                  21/dez/2026 13:12 — "pra se ter métrica"): data e
                  resultado de cada sessão, da fonte única do
                  servidor. Sem resumo, o registo não aparece
                  (fail-soft da antiga faixa). */}
              {progressMod && (
                <ModuleAttemptRecords
                  mode="practice"
                  sessions={progressSessions.filter((s) => s.mode === 'practice')}
                  totalCount={progressMod.practices}
                  passMark={examConfig.passMark}
                />
              )}
            </div>
          )}

          {homeTab === 'exame' && (
            <div className="space-y-6">
              <GlassCard>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#0d213f]">
                    <Timer className="h-5 w-5 text-[#b45309]" />
                    {t('mdExamT')}
                  </CardTitle>
                  <CardDescription className="text-[#64748b]">
                    {examDrawCount >= totalQuestionsSelected &&
                    totalQuestionsSelected > 0
                      ? // O sorteio cobre o banco inteiro (ex.: BREGS
                        // 40/40): "uma prova nova sorteada a cada vez" é
                        // falso — é sempre a mesma prova (QA 21/dez).
                        isEasaLicenseId(licenseId)
                        ? t('stTestDescFullEasa')
                        : t('stTestDescFull')
                      : isEasaLicenseId(licenseId)
                        ? t('stTestDescEasa')
                        : t('stTestDesc')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                    {t('mdExamRulesT')}
                  </p>
                  <ul className="space-y-2 text-sm text-[#334155]">
                    <li className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                      {t('mdExamRuleDraw').replace(
                        '{count}',
                        String(examDrawCount),
                      )}
                    </li>
                    <li className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                      {t('mdExamRuleTime').replace('{time}', examTimeLabel)}
                    </li>
                    <li className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                      {t('mdExamRulePass').replace(
                        '{mark}',
                        String(examConfig.passMark),
                      )}
                    </li>
                    <li className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                      {t('mdExamRuleFeedback')}
                    </li>
                    <li className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                      {t('mdExamRuleBlank')}
                    </li>
                  </ul>
                  <p className="text-xs font-medium text-[#0d213f]">
                    {t('stTestStrategy')}
                  </p>
                  {plan === 'basic' && caps && caps.testsPerWeek > 0 ? (
                    <p className="text-xs font-medium text-[#64748b]">
                      {t('ucBalanceWeek')
                        .replace(
                          '{left}',
                          String(Math.max(0, caps.testsPerWeek - usage.test)),
                        )
                        .replace('{total}', String(caps.testsPerWeek))}
                    </p>
                  ) : null}
                  {totalQuestionsSelected === 0 && (
                    <p className="text-xs font-medium text-[#b45309]">
                      {t('stSelectSectionWarn')}
                    </p>
                  )}
                  <Button
                    disabled={totalQuestionsSelected === 0}
                    onClick={() => handleStartQuiz('test')}
                    className={primaryBtn}
                  >
                    {t('mdStartExam')}
                  </Button>
                </CardContent>
              </GlassCard>

              {sectionsCard}

              {/* Registo das últimas tentativas de exame (dono,
                  21/dez/2026 13:12): data, nota e o veredito face
                  à nota de corte de cada tentativa — a métrica do
                  separador. Da fonte única do servidor; sem
                  resumo, não aparece. */}
              {progressMod && (
                <ModuleAttemptRecords
                  mode="test"
                  sessions={progressSessions.filter((s) => s.mode === 'test')}
                  totalCount={progressMod.tests}
                  passMark={examConfig.passMark}
                />
              )}
            </div>
          )}

          {homeTab === 'progresso' && (
            <ModuleProgressPanel
              mod={progressMod}
              topicBreakdown={topicBreakdown}
              moduleTitle={moduleTitle}
              passMarkFallback={examConfig.passMark}
            />
          )}

<div className="flex justify-between items-center gap-3 text-xs text-[#64748b]">
            <Button asChild variant="outline" size="sm" className="btn-outline-light">
              <Link href={backHref ?? ROUTES.appHub} className="flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {backLabel ?? t('bkBackToStudyHub')}
              </Link>
            </Button>
            <span className="truncate">{deckLabel}</span>
          </div>
        </div>
      </div>
    );
  }

  // 2) Quiz
  if (screenMode === 'quiz' && currentQuestion) {
    const isFlashcard = studyMode === 'flashcard';
    const isTest = studyMode === 'test';

    const topicBadge =
      currentQuestion.tcTopicCode && currentQuestion.tcTopicTitle
        ? `${currentQuestion.tcTopicCode} – ${currentQuestion.tcTopicTitle}`
        : currentQuestion.tcTopicCode
        ? currentQuestion.tcTopicCode
        : null;

    // Saldo do modo activo (só nível gratuito): a sessão que está a
    // correr já consumiu o uso — a pílula mostra o que resta depois dela.
    const activeKind = isFlashcard
      ? 'flashcards'
      : studyMode === 'practice'
        ? 'practice'
        : 'test';
    const activeCap =
      activeKind === 'flashcards'
        ? caps?.flashcardsPerDay
        : activeKind === 'practice'
          ? caps?.practicePerDay
          : caps?.testsPerWeek;
    const activeLeft =
      activeCap != null
        ? Math.max(0, activeCap - usage[activeKind])
        : null;
    const activePillKey =
      activeKind === 'test'
        ? activeLeft === 1
          ? 'ucPillWeekOne'
          : 'ucPillWeekMany'
        : activeLeft === 1
          ? 'ucPillTodayOne'
          : 'ucPillTodayMany';

    return (
      <div className="space-y-6 text-[#0d213f]">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0b1e3a] text-white text-xs font-bold mb-1">
                {isFlashcard ? (
                  <>
                    <BookOpen className="w-3 h-3" />
                    <span>{t('stFlash')}</span>
                  </>
                ) : studyMode === 'practice' ? (
                  <>
                    <Brain className="w-3 h-3" />
                    <span>{t('stPractice')}</span>
                  </>
                ) : (
                  <>
                    <Trophy className="w-3 h-3" />
                    <span>{t('stTest')}</span>
                  </>
                )}
              </div>

              {plan === 'basic' && activeLeft != null ? (
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#d7dee8] bg-white px-2 py-0.5 text-[11px] font-medium text-[#64748b]">
                    {isFlashcard
                      ? t('stFlash')
                      : studyMode === 'practice'
                        ? t('stPractice')
                        : t('stTest')}
                    {' · '}
                    {t(activePillKey).replace('{left}', String(activeLeft))}
                  </span>
                </div>
              ) : null}

              <h1 className="font-display text-2xl md:text-3xl font-black tracking-tight text-[#0b1e3a]">
                {moduleTitle}
              </h1>
              <p className="text-sm text-[#64748b]">{deckLabel}</p>
              {topicBadge && (
                <p className="font-mono text-xs font-semibold text-[#b45309]">
                  {t('stTopicLabel')} {topicBadge}
                </p>
              )}
            </div>

            <div className="flex flex-col items-end space-y-2">
              {isTest && timeLeft !== null && (
                <span
                  translate="no"
                  className="notranslate font-mono text-sm font-bold px-3.5 py-1.5 rounded-full bg-[#0b1e3a] text-white"
                >
                  {t('stTimeLeft')} {formatTime(timeLeft)}
                </span>
              )}

              <Button
                variant="outline"
                size="sm"
                onClick={handleGoHome}
                className={outlineBtn}
              >
                <X className="w-4 h-4 mr-2" />
                {t('stExit')}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <div
              translate="no"
              className="notranslate flex items-center justify-between text-sm font-semibold text-[#0b1e3a]"
            >
              <span>
                {t('stQuestionOf')
                  .replace('{current}', String(currentQuestionIndex + 1))
                  .replace('{total}', String(questions.length))}
              </span>
              <span>
                {t('stCompletedPct').replace(
                  '{p}',
                  String(Math.round(progress)),
                )}
              </span>
            </div>
            <div className="w-full bg-[#e7e2d4] rounded-full h-2 overflow-hidden">
              <div
                className="bg-amber-500 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/*
            BUG FIX (2026-11-30, first beta user): browser page translation
            (Chrome Translate) mutates text nodes in place; this card used to
            re-render in place on advance, so React's text updates landed on
            translator-detached nodes and the ANSWER stayed stuck on the
            previous question. The key forces a full remount per question:
            advancing discards the whole (possibly mutated) subtree and
            renders fresh nodes. Question text stays translatable — the app
            works WITH browser translation instead of forbidding it.
          */}
          <GlassCard
            key={`${studyMode}:${currentQuestionIndex}:${currentQuestion.id}`}
            className="border-[#d7dee8]"
          >
            <CardHeader className="space-y-2">
              <div className="flex items-start justify-between gap-4">
                <CardTitle className="font-display text-lg md:text-xl font-bold text-[#0b1e3a]">
                  {currentQuestion.stem}
                </CardTitle>
                {!isFlashcard && <QuestionScoreIndicator score={currentScore} />}
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <QuestionFigureBlock figure={currentQuestion.figure} />
              {isFlashcard ? (
                <>
                  <div className="p-4 rounded-[14px] bg-slate-50 text-sm">
                    <p className="font-semibold mb-1 text-[#0b1e3a]">
                      {t('stCorrectAnswerHead')}
                    </p>
                    <p className="text-[#0d213f]">
                      <span translate="no" className="notranslate">
                        {currentQuestion.correctAnswer}.{' '}
                      </span>
                      {currentQuestion.options[currentQuestion.correctAnswer]}
                    </p>
                  </div>

                  {(currentQuestion.explanation?.correct ||
                    currentQuestion.explanation?.whyOthersAreWrong) && (
                    <div className="p-4 rounded-[14px] bg-slate-50 text-sm space-y-2">
                      <p className="font-semibold mb-1 text-[#0b1e3a]">
                        {t('stExplanation')}
                      </p>

                      {currentQuestion.explanation?.correct && (
                        <p className="text-[#334155] whitespace-pre-wrap">
  {currentQuestion.explanation.correct}
</p>
                      )}

                      <WhyOthersIncorrect question={currentQuestion} />
                    </div>
                  )}

                  <VerifyInBlock references={currentQuestion.references} />

                  {/* Costura P1 antes do excerto da folha (D2,
                      23/dez/2026): no flashcard a remediação segue a
                      cadeia — primeiro a lição do curso; o excerto da
                      folha (deep dive) vem depois e só para quem tem o
                      passe da folha (a rota sheet-teach filtra). */}
                  <LessonPointerBlock lessonRef={currentQuestion.lessonRef} />

                  <SheetTeachBlock sheetIds={currentQuestion.sheetIds} />

                  <div className="text-right">
                    <a
                      href={`/app/feedback?type=question&qid=${encodeURIComponent(
                        (currentQuestion as any)?.id ?? '',
                      )}`}
                      className="text-xs text-[#64748b] underline hover:text-[#0d213f]"
                    >
                      {t('stReportQ')}
                    </a>
                  </div>

                  <div className="grid gap-2 text-xs text-[#64748b] md:grid-cols-2">
                    {currentQuestion.tcTopicCode && (
                      <p>
                        <span className="font-semibold text-[#0d213f]">
                          {t('stTcTopic')}{' '}
                        </span>
                        {currentQuestion.tcTopicCode}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <RadioGroup
                    key={`rg:${currentQuestionIndex}:${currentQuestion.id}`}
                    value={selectedAnswer}
                    onValueChange={handleAnswerSelect}
                    className="grid gap-3"
                  >
                    {(['A', 'B', 'C', 'D'] as const).map((optionKey) => (
                      <Label
                        key={optionKey}
                        className={[
                          'flex items-center space-x-3 p-3 border rounded-2xl cursor-pointer transition-all',
                          selectedAnswer === optionKey
                            ? 'border-amber-500 bg-[#fef3c7]'
                            : 'border-[#d7dee8] bg-white hover:border-amber-500',
                        ].join(' ')}
                      >
                        <RadioGroupItem
                          value={optionKey}
                          id={`${moduleId}-${currentQuestion.id}-${optionKey}`}
                        />
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm text-[#0d213f]">
                            <span translate="no" className="notranslate">
                              {optionKey}.{' '}
                            </span>
                            {currentQuestion.options[optionKey]}
                          </span>
                        </div>
                      </Label>
                    ))}
                  </RadioGroup>

                  {studyMode === 'practice' && showFeedback && (
                    <div
                      className={[
                        'mt-4 p-4 rounded-[14px] text-sm flex items-start space-x-2 border-2 bg-white',
                        isCorrect
                          ? 'text-emerald-900 border-emerald-400'
                          : 'text-red-900 border-red-400',
                      ].join(' ')}
                    >
                      <div className="mt-0.5">
                        {isCorrect ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <X className="w-4 h-4 text-red-600" />
                        )}
                      </div>

                      <div>
                        <p className="font-semibold">
                          {isCorrect ? t('stCorrect') : t('stIncorrect')}
                        </p>

                        <p className="mt-1">
                          {t('stCorrectAnswer')}{' '}
                          <span className="font-semibold">
                            <span translate="no" className="notranslate">
                              {currentQuestion.correctAnswer}.{' '}
                            </span>
                            {
                              currentQuestion.options[
                                currentQuestion.correctAnswer
                              ]
                            }
                          </span>
                        </p>

                        {currentQuestion.explanation?.correct && (
                          <p className="mt-2 text-xs text-[#334155]">
                            {currentQuestion.explanation.correct}
                          </p>
                        )}

                        {currentQuestion.explanation?.whyOthersAreWrong && (
                          <div className="mt-2">
                            <WhyOthersIncorrect question={currentQuestion} />
                          </div>
                        )}

                        <div className="mt-2">
                          <VerifyInBlock references={currentQuestion.references} />
                        </div>

                        <div className="mt-2">
                          <LessonPointerBlock lessonRef={currentQuestion.lessonRef} />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </CardContent>

            <CardFooter className="flex justify-between">
              <Button
                variant="outline"
                disabled={currentQuestionIndex === 0}
                onClick={handlePreviousQuestion}
                className={outlineBtn}
              >
                {t('stPrev')}
              </Button>

              <Button onClick={handleNextQuestion} className={primaryBtn}>
                {currentQuestionIndex === questions.length - 1
                  ? isTest
                    ? t('stFinishTest')
                    : t('stFinish')
                  : t('stNext')}
              </Button>
            </CardFooter>
          </GlassCard>
        </div>
      </div>
    );
  }

  // 3) Practice results
  if (screenMode === 'practiceResults') {
    const { total, correct, incorrect, answered, unanswered, percentage } =
      calculateScore();

    return (
      <div className="space-y-6 text-[#0d213f]">
        <div className="max-w-4xl mx-auto space-y-6">
          <section className="rounded-[24px] bg-[#0b1e3a] px-6 py-7 text-center text-white">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-400">
              {t('rsPracticeSummary')} · {moduleTitle}
            </div>
            <div className="mt-3 font-display text-5xl font-black">
              {percentage}%
              <span className="ml-2 align-middle text-base font-semibold text-slate-300">
                {t('rsCorrectIn')}
              </span>
            </div>
            <div className="mt-2 text-sm text-slate-300">{t('rsAttack')}</div>
            <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[13px] font-semibold text-slate-200">
              <span>
                {t('rsTotal')} {total}
              </span>
              <span>
                {t('rsAnswered')} {answered}
              </span>
              <span>
                {t('rsUnanswered')} {unanswered}
              </span>
              <span>
                {t('rsCorrect')} {correct}
              </span>
              <span>
                {t('rsIncorrect')} {incorrect}
              </span>
            </div>
          </section>

          <section className="rounded-[24px] border border-[#d7dee8] bg-white p-5 md:p-6 space-y-6">
              <MissedQuestionsReview questions={questions} userAnswers={userAnswers} />

            <div className="flex flex-col md:flex-row md:justify-between gap-3 border-t border-[#d7dee8] pt-4">
              <div className="flex flex-col gap-2 w-full md:w-auto">
                <Button
                  className={primaryBtn + ' w-full md:w-auto'}
                  size="sm"
                  onClick={handleRestartCurrentMode}
                >
                  <Brain className="w-4 h-4 mr-2" />
                  {t('rsRepeatSame')}
                </Button>

                <Button
                  className={'w-full md:w-auto ' + outlineBtn}
                  size="sm"
                  variant="outline"
                  disabled={userAnswers.filter((a) => !a.isCorrect).length === 0}
                  onClick={handlePracticeOnlyIncorrect}
                >
                  {t('rsStudyWrong')}
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <Button
                  onClick={handleGoHome}
                  variant="outline"
                  className={'w-full sm:w-auto ' + outlineBtn}
                  size="sm"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  {t('rsBackModule')}
                </Button>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // 4) Test results (✅ PASS/FAIL + Focus topics + Save history)
  if (screenMode === 'results') {
    const { total, correct, incorrect, answered, unanswered, percentage } =
      calculateScore();

    const passMark = examConfig.passMark; // casa 70% (TC-like); EASA Part-66 75%
    const pass = percentage >= passMark;

    const topicRows = calculateTopicBreakdown();
    const hasTopicBreakdown = topicRows.length > 0;

    const focusTopics = topicRows
      .filter((r) => r.classification === 'Needs Study')
      .map((r) => r.topicCode);

    const focusText =
      focusTopics.length > 0
        ? t('rsFocusOn').replace('{topics}', focusTopics.join(', '))
        : t('rsFocusNone');

    const classLabel = (c: string) =>
      c === 'Strong'
        ? t('rsClassStrong')
        : c === 'Borderline'
          ? t('rsClassBorderline')
          : t('rsClassNeedsStudy');

    const handleCopyFocus = async () => {
      try {
        await navigator.clipboard.writeText(focusText);
      } catch {
        // ignore
      }
    };

    return (
      <div className="space-y-6 text-[#0d213f]">
        <div className="max-w-4xl mx-auto space-y-6">
          <section className="rounded-[24px] bg-[#0b1e3a] px-6 py-7 text-center text-white">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-400">
              {t('rsTestSummary')} · {moduleTitle}
            </div>
            <div className="mt-3 font-display text-5xl font-black">
              {percentage}%
              <span className="ml-2 align-middle text-base font-semibold text-slate-300">
                {t('rsScoreWord')}
              </span>
            </div>
            <div className="mt-2 text-sm text-slate-300">
              {t('rsOfCorrect')
                .replace('{correct}', String(correct))
                .replace('{total}', String(total))}{' '}
              · {t('rsUnofficialNote')}
            </div>
            <div className="mt-4">
              <span
                className={`inline-block rounded-full px-5 py-2 font-display text-sm font-extrabold tracking-[0.1em] ${
                  pass ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
                }`}
              >
                {pass ? t('rsPass') : t('rsFail')}{' '}
                {t('rsPassMark').replace('{mark}', String(passMark))}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[13px] font-semibold text-slate-200">
              <span>
                {t('rsAnswered')} {answered}
              </span>
              <span>
                {t('rsUnanswered')} {unanswered}
              </span>
              <span>
                {t('rsIncorrect')} {incorrect}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              {t('rsUnansweredCount')}
            </p>
          </section>

          <section className="rounded-[24px] border border-[#d7dee8] bg-white p-5 md:p-6 space-y-6">

              {/* 🏆 Mérito: aviso da badge/posição quando este teste
                  gravou um evento NOVO no ranking (ver efeito acima). */}
              {meritNotice && <MeritNotice notice={meritNotice} />}

              {/* ✅ Focus topics (copy) */}
              {hasTopicBreakdown && (
                <div className="rounded-[14px] bg-slate-50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#0b1e3a]">
                        {t('rsStudyFocus')}
                      </p>
                      <p className="text-xs text-[#64748b] mt-1">{focusText}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className={outlineBtn}
                      onClick={handleCopyFocus}
                    >
                      {t('rsCopy')}
                    </Button>
                  </div>
                </div>
              )}

              {hasTopicBreakdown && (
                <div className="border-t border-[#d7dee8] pt-4 space-y-3">
                  <h3 className="font-display text-base font-extrabold text-[#0b1e3a]">
                    {t('rsTopicBreakdown')}
                  </h3>
                  <p className="text-xs text-[#64748b]">
                    {t('rsTopicBreakdownSub')}
                  </p>

                  <div className="space-y-2 max-h-80 overflow-auto pr-1">
                    {topicRows.map((r) => (
                      <div
                        key={r.topicCode}
                        className="rounded-[14px] bg-slate-50 p-3.5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <p className="text-sm font-semibold text-[#0b1e3a]">
                              {r.topicCode}
                              {r.topicTitle ? ` – ${r.topicTitle}` : ''}
                            </p>
                            {r.sectionCode && (
                              <p className="text-xs text-[#64748b]">
                                {t('rsSection').replace('{code}', r.sectionCode)}
                                {r.sectionTitle ? ` – ${r.sectionTitle}` : ''}
                              </p>
                            )}
                            {/* Selo da faixa de domínio NESTE tópico
                                (02:55): o estado acumulado do aluno
                                (mapa de scores), distinto da
                                classificação DESTA prova à direita. */}
                            {renderBandChip(topicBandByCode.get(r.topicCode))}
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-semibold text-[#0d213f]">
                              {r.correct}/{r.total} · {r.percent}%
                            </p>
                            <p className="text-xs text-[#64748b]">
                              {classLabel(r.classification)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="border-t border-[#d7dee8] pt-4">
                <MissedQuestionsReview questions={questions} userAnswers={userAnswers} />
              </div>

            <div className="flex flex-col md:flex-row md:justify-between gap-3 border-t border-[#d7dee8] pt-4">
              <Button
                onClick={handleRestartCurrentMode}
                className={primaryBtn + ' w-full md:w-auto'}
                size="lg"
              >
                <Brain className="w-4 h-4 mr-2" />
                {t('rsTakeAnother')}
              </Button>

              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <Button
                  onClick={handleGoHome}
                  variant="outline"
                  className={'w-full sm:w-auto ' + outlineBtn}
                  size="lg"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  {t('rsBackModule')}
                </Button>

                <Button
                  onClick={handlePracticeOnlyIncorrect}
                  variant="outline"
                  className={outlineBtn}
                  size="lg"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  {t('rsPracticeIncorrect')}
                </Button>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return null;
}

export default AdvancedEngine;