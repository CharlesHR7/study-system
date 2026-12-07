// src/lib/fam/progression.ts
//
// Progressão por desempenho nos cursos Training — regra do proprietário
// (6/dez/2026, aplicada à tríade inteira: HF1 · DGR · CS1): "Só passar
// para a próxima lição depois de fazer o test e passar com o mínimo."
// Forma desenhada pela equipa (02 lidera, 06 redige, 05/08 custeiam) e
// construída UMA vez no motor partilhado dos cursos — sem remendos por
// curso: a porta é a categoria "training" (isTrainingCourse); os cursos
// de familiarização de aeronaves mantêm o fluxo livre actual.
//
// A unidade de progressão é a LIÇÃO:
// - cada lição termina num TESTE RÁPIDO com as suas próprias questões
//   (o conjunto da lição, ~3 itens, filtrado por tcTopicCode);
// - a lição seguinte fica BLOQUEADA até o teste rápido ser aprovado;
// - a cadeia atravessa os módulos: a primeira lição do módulo N+1 abre
//   quando a última lição do módulo N é aprovada.
//
// A régua é a da casa — FAM_PASS_MARK = 70% (completion.ts). Num teste
// de 3 questões, as notas possíveis são 0/33/67/100: a primeira nota
// que atinge o corte é 100, por isso a aprovação do teste rápido é
// "acertar todas" — com tentativas ilimitadas e imediatas e as
// explicações abertas após cada tentativa (o erro vira a lição; é o
// princípio de mestria que o proprietário adoptou para o seu próprio
// estudo). A prova de módulo continua a existir e a reger a CONCLUSÃO
// do curso (com o pin e a Prova Final K-17) à régua de 70% normal.
//
// Persistência: o progresso FAM é neste aparelho (localStorage) — ver a
// nota honesta em completion.ts. O teste rápido grava
// `fam-<curso>-m<mod>_quickTests_v1` e, ao aprovar, marca a lição como
// concluída no MESMO registro que a regra de conclusão lê
// (`..._lessonsDone_v1`), por isso o destrave da Prova Final não muda:
// todas as lições concluídas + todas as provas de módulo ≥70%.

import {
  FAM_PASS_MARK,
  loadLessonsDone,
  saveLessonsDone,
} from './completion';
import { isTrainingCourse, type FamCourse, type FamModuleMeta } from './courses';

/** O curso está sob a regra de progressão? (só a tríade Training) */
export function isProgressionGated(course: FamCourse): boolean {
  return isTrainingCourse(course);
}

/**
 * Aprovação do teste rápido: a nota tem de atingir o corte da casa
 * (70%). Com o conjunto típico de 3 questões, isto equivale a acertar
 * todas — a matemática do conjunto pequeno, não um segundo corte.
 */
export function quickTestPassed(correct: number, total: number): boolean {
  if (total <= 0) return false;
  return (correct / total) * 100 >= FAM_PASS_MARK;
}

// ── Tópicos das lições ────────────────────────────────────────────────

/** Códigos de tópico ("2.1") das lições reais do módulo, em ordem. */
export function lessonTopicsOf(mod: FamModuleMeta): string[] {
  const topics: string[] = [];
  for (const title of mod.lessons) {
    const m = /^Lesson\s+(\d+)\.(\d+)\s+—/.exec(title);
    if (m) topics.push(`${Number(m[1])}.${Number(m[2])}`);
  }
  if (topics.length > 0) return topics;
  // Fallback: a numeração é regular (N.1 … N.lessonCount).
  return Array.from({ length: mod.lessonCount }, (_, i) => `${mod.num}.${i + 1}`);
}

/** Extrai o código de tópico do título de uma seção renderizada. */
export function topicFromSectionTitle(title: string): string | null {
  const m = /^Lesson\s+(\d+)\.(\d+)\s+—/.exec(title);
  return m ? `${Number(m[1])}.${Number(m[2])}` : null;
}

// ── Registro dos testes rápidos ───────────────────────────────────────

export type QuickTestRecord = {
  passed: string[];
  attempts: Record<string, number>;
  best: Record<string, number>;
};

function quickTestsKey(courseSlug: string, moduleId: string): string {
  return `fam-${courseSlug}-m${moduleId}_quickTests_v1`;
}

export function loadQuickTests(courseSlug: string, moduleId: string): QuickTestRecord {
  if (typeof window === 'undefined') return { passed: [], attempts: {}, best: {} };
  try {
    const raw = window.localStorage.getItem(quickTestsKey(courseSlug, moduleId));
    if (!raw) return { passed: [], attempts: {}, best: {} };
    const parsed = JSON.parse(raw) as Partial<QuickTestRecord>;
    return {
      passed: Array.isArray(parsed.passed)
        ? parsed.passed.filter((x) => typeof x === 'string')
        : [],
      attempts:
        parsed.attempts && typeof parsed.attempts === 'object' ? parsed.attempts : {},
      best: parsed.best && typeof parsed.best === 'object' ? parsed.best : {},
    };
  } catch {
    return { passed: [], attempts: {}, best: {} };
  }
}

function saveQuickTests(courseSlug: string, moduleId: string, rec: QuickTestRecord): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(quickTestsKey(courseSlug, moduleId), JSON.stringify(rec));
  } catch {
    // storage indisponível — o progresso só não persiste
  }
}

export function isQuickTestPassed(
  courseSlug: string,
  moduleId: string,
  topic: string,
): boolean {
  return loadQuickTests(courseSlug, moduleId).passed.includes(topic);
}

// ── A cadeia de destrave ──────────────────────────────────────────────

/**
 * A lição `topic` do módulo `mod` está aberta?
 * - 1ª lição do curso: sempre.
 * - 1ª lição de um módulo: abre com a aprovação da ÚLTIMA lição do
 *   módulo anterior.
 * - Restantes: abre com a aprovação da lição anterior do mesmo módulo.
 */
export function isLessonUnlocked(course: FamCourse, mod: FamModuleMeta, topic: string): boolean {
  const topics = lessonTopicsOf(mod);
  const idx = topics.indexOf(topic);
  if (idx < 0) return true; // tópico fora da grelha — nunca bloquear por engano
  if (idx > 0) return isQuickTestPassed(course.slug, mod.id, topics[idx - 1]);
  if (mod.num === 0) return true;
  const prev = course.modules.find((m) => m.num === mod.num - 1);
  if (!prev) return true;
  const prevTopics = lessonTopicsOf(prev);
  if (prevTopics.length === 0) return true;
  return isQuickTestPassed(course.slug, prev.id, prevTopics[prevTopics.length - 1]);
}

/** Qual tópico bloqueia esta lição (para a mensagem do cartão de bloqueio). */
export function lockingTopic(course: FamCourse, mod: FamModuleMeta, topic: string): string | null {
  if (isLessonUnlocked(course, mod, topic)) return null;
  const topics = lessonTopicsOf(mod);
  const idx = topics.indexOf(topic);
  if (idx > 0) return topics[idx - 1];
  const prev = course.modules.find((m) => m.num === mod.num - 1);
  if (!prev) return null;
  const prevTopics = lessonTopicsOf(prev);
  return prevTopics.length ? prevTopics[prevTopics.length - 1] : null;
}

// ── Registro de uma tentativa ─────────────────────────────────────────

/**
 * Grava o resultado de um teste rápido. Ao aprovar: marca a seção da
 * lição como concluída no registro de aulas (a regra de conclusão lê
 * daí) e — se for a última lição do módulo — também a seção do
 * glossário, que é a cauda de referência do módulo e não tem teste.
 * `total <= 0` é o caminho de degradação (conjunto indisponível):
 * conta como leitura concluída para nunca trancar o aluno por uma
 * falha de dados — e fica registrado em `best` como 0 para ser visível.
 */
export function recordQuickTestResult(args: {
  courseSlug: string;
  moduleId: string;
  topic: string;
  correct: number;
  total: number;
  sectionId: string;
  glossarySectionId?: string | null;
  isLastLessonOfModule: boolean;
}): QuickTestRecord {
  const { courseSlug, moduleId, topic } = args;
  const rec = loadQuickTests(courseSlug, moduleId);
  rec.attempts[topic] = (rec.attempts[topic] ?? 0) + 1;
  const pct = args.total > 0 ? Math.round((args.correct / args.total) * 100) : 0;
  rec.best[topic] = Math.max(rec.best[topic] ?? 0, pct);

  const passed = args.total <= 0 ? true : quickTestPassed(args.correct, args.total);
  if (passed && !rec.passed.includes(topic)) {
    rec.passed.push(topic);
    const done = loadLessonsDone(courseSlug, moduleId);
    const nextDone = new Set(done.done);
    nextDone.add(args.sectionId);
    if (args.isLastLessonOfModule && args.glossarySectionId) {
      nextDone.add(args.glossarySectionId);
    }
    saveLessonsDone(courseSlug, moduleId, {
      total: done.total,
      done: [...nextDone],
    });
  }
  saveQuickTests(courseSlug, moduleId, rec);
  // Acorda os outros leitores de progresso na página (tracker do
  // módulo) para relerem o estado sem esperar por um reload.
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('fam-progress-changed'));
  }
  return rec;
}
