// src/lib/fam/completion.ts
//
// FAM One — regra de conclusão de curso (Charles, 2026-11-29): o curso
// está concluído quando TODAS as aulas de TODOS os módulos foram
// concluídas E todas as provas de módulo foram aprovadas com ≥70%
// (a nota de corte da casa, a mesma do AdvancedEngine).
//
// Fontes de dados REAIS (todas neste aparelho, localStorage — o app não
// tem progresso no servidor):
// - Provas: o AdvancedEngine grava `fam-<curso>-m<mod>_testHistory_v1`
//   a cada prova concluída (percentage + pass). É a mesma chave que a
//   seção de progresso da conta lê.
// - Aulas: NÃO existia registro de leitura. O FamLessonTracker (na
//   página de aulas) grava `fam-<curso>-m<mod>_lessonsDone_v1` =
//   { total, done[] } quando o aluno marca cada aula como concluída;
//   `total` é o número de seções com título renderizadas pela própria
//   página de aulas (a fonte da verdade do que é "todas as aulas").
//
// Consequência honesta: o pin de conclusão é POR APARELHO enquanto o
// progresso não for server-side — concluir no celular não acende o pin
// no PC. Nada aqui inventa dado de servidor.
//
// Fase 1 do enquadramento FAA (16/dez/2026): o registo no servidor
// AGORA EXISTE (lib/fam/completionServer.ts) e este ficheiro continua
// a ser o CACHE local — lib/fam/completionClient.ts sincroniza os
// instantâneos (aulas + testes de lição + melhor prova de módulo)
// para o servidor, que passa a ser o registo de verdade das
// CONCLUSÕES (certificado). O pin local continua a ler daqui, e a
// sincronização é fail-soft: sem as tabelas de produção, tudo fica
// local como antes. Cada escrita local emite 'fam:progressDirty'
// para a sincronização acordar.

import { useEffect, useState } from 'react';

import { FAM_COURSES, type FamCourse, type FamModuleMeta } from './courses';

export const FAM_PASS_MARK = 70;

function modulePrefix(courseSlug: string, moduleId: string): string {
  return `fam-${courseSlug}-m${moduleId}`;
}

function testHistoryKey(courseSlug: string, moduleId: string): string {
  return `${modulePrefix(courseSlug, moduleId)}_testHistory_v1`;
}

function lessonsDoneKey(courseSlug: string, moduleId: string): string {
  return `${modulePrefix(courseSlug, moduleId)}_lessonsDone_v1`;
}

// ── Aulas ─────────────────────────────────────────────────────────────

export type LessonsDoneRecord = { total: number; done: string[] };

export function loadLessonsDone(courseSlug: string, moduleId: string): LessonsDoneRecord {
  if (typeof window === 'undefined') return { total: 0, done: [] };
  try {
    const raw = window.localStorage.getItem(lessonsDoneKey(courseSlug, moduleId));
    if (!raw) return { total: 0, done: [] };
    const parsed = JSON.parse(raw) as Partial<LessonsDoneRecord>;
    return {
      total: typeof parsed.total === 'number' ? parsed.total : 0,
      done: Array.isArray(parsed.done) ? parsed.done.filter((x) => typeof x === 'string') : [],
    };
  } catch {
    return { total: 0, done: [] };
  }
}

/** Avisa a sincronização com o servidor (Fase 1 FAA) que houve escrita. */
function notifyProgressDirty(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent('fam:progressDirty'));
  } catch {
    // sem DOM de eventos — a sincronização também corre na montagem
  }
}

export function saveLessonsDone(
  courseSlug: string,
  moduleId: string,
  rec: LessonsDoneRecord,
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(lessonsDoneKey(courseSlug, moduleId), JSON.stringify(rec));
  } catch {
    // storage cheio/indisponível — o progresso só não persiste
  }
  notifyProgressDirty();
}

// ── Provas ────────────────────────────────────────────────────────────

type TestHistoryEntry = { percentage?: number; pass?: boolean };

function loadTestHistory(courseSlug: string, moduleId: string): TestHistoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(testHistoryKey(courseSlug, moduleId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TestHistoryEntry[]) : [];
  } catch {
    return [];
  }
}

/** Melhor nota já obtida na prova do módulo (null = nunca fez). */
export function bestModuleTestPercentage(courseSlug: string, moduleId: string): number | null {
  let best: number | null = null;
  for (const e of loadTestHistory(courseSlug, moduleId)) {
    if (typeof e.percentage === 'number') {
      best = best === null ? e.percentage : Math.max(best, e.percentage);
    }
  }
  return best;
}

/** Prova do módulo aprovada na régua da casa (≥70%). */
export function hasPassedModuleTest(courseSlug: string, moduleId: string): boolean {
  return loadTestHistory(courseSlug, moduleId).some(
    (e) => typeof e.percentage === 'number' && e.percentage >= FAM_PASS_MARK,
  );
}

// ── Testes rápidos de lição (cursos Training — regra da tríade) ──────
//
// Regra do proprietário (2026-12-06 ~22:46, refinada ~22:47): nos cursos
// da área Training, a progressão é por DESEMPENHO e por LIÇÃO — cada
// lição termina num teste rápido com as perguntas da própria lição;
// passar no mínimo da casa (≥70%, o FAM_PASS_MARK) destrava a lição
// seguinte; sem passar, não avança. O motor é partilhado: vale para
// hf1/dgr1/cs1 e para qualquer curso futuro com category 'training'
// (a página de aulas só monta o fluxo nesses cursos — ver FamLessonFlow).
// Tentativas ilimitadas: cada tentativa conta, fica o melhor resultado.
// Conjuntos pequenos: a régua é a percentagem — num conjunto de 3
// perguntas, 2/3 = 66,7% < 70%, logo a passagem pede as 3; num de 4,
// 3/4 = 75% passa. A regra escala sem casos especiais.
// Registro local, como todo o progresso FAM neste aparelho:
// `fam-<curso>-m<mod>_lessonTests_v1` = { [topicCode]: {best, attempts, passed} }.

export type LessonTestRecord = { best: number; attempts: number; passed: boolean };

function lessonTestsKey(courseSlug: string, moduleId: string): string {
  return `${modulePrefix(courseSlug, moduleId)}_lessonTests_v1`;
}

export function loadLessonTests(
  courseSlug: string,
  moduleId: string,
): Record<string, LessonTestRecord> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(lessonTestsKey(courseSlug, moduleId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Partial<LessonTestRecord>>;
    const out: Record<string, LessonTestRecord> = {};
    for (const [k, v] of Object.entries(parsed ?? {})) {
      out[k] = {
        best: typeof v?.best === 'number' ? v.best : 0,
        attempts: typeof v?.attempts === 'number' ? v.attempts : 0,
        passed: v?.passed === true,
      };
    }
    return out;
  } catch {
    return {};
  }
}

/** Grava o mapa inteiro de testes rápidos de lição (usado pela mescla com o servidor). */
export function saveLessonTests(
  courseSlug: string,
  moduleId: string,
  rec: Record<string, LessonTestRecord>,
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(lessonTestsKey(courseSlug, moduleId), JSON.stringify(rec));
  } catch {
    // storage indisponível — o progresso só não persiste
  }
  notifyProgressDirty();
}

/** Regista uma tentativa do teste rápido e devolve o registro actualizado. */
export function recordLessonTest(
  courseSlug: string,
  moduleId: string,
  topicCode: string,
  percentage: number,
): LessonTestRecord {
  const all = loadLessonTests(courseSlug, moduleId);
  const prev = all[topicCode] ?? { best: 0, attempts: 0, passed: false };
  const rec: LessonTestRecord = {
    best: Math.max(prev.best, percentage),
    attempts: prev.attempts + 1,
    passed: prev.passed || percentage >= FAM_PASS_MARK,
  };
  all[topicCode] = rec;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(lessonTestsKey(courseSlug, moduleId), JSON.stringify(all));
    } catch {
      // storage indisponível — o progresso só não persiste
    }
  }
  notifyProgressDirty();
  return rec;
}

/** Teste rápido da lição aprovado na régua da casa (≥70%). */
export function hasPassedLessonTest(
  courseSlug: string,
  moduleId: string,
  topicCode: string,
): boolean {
  return loadLessonTests(courseSlug, moduleId)[topicCode]?.passed === true;
}

// ── Regra de conclusão ────────────────────────────────────────────────

/** Módulo concluído = todas as aulas marcadas + prova aprovada (≥70%). */
export function isFamModuleComplete(courseSlug: string, mod: FamModuleMeta): boolean {
  const rec = loadLessonsDone(courseSlug, mod.id);
  if (rec.total <= 0 || rec.done.length < rec.total) return false;
  return hasPassedModuleTest(courseSlug, mod.id);
}

/** Curso concluído = TODOS os módulos concluídos. */
export function isFamCourseComplete(course: FamCourse): boolean {
  if (typeof window === 'undefined') return false;
  return course.modules.every((m) => isFamModuleComplete(course.slug, m));
}

/** Todos os cursos FAM concluídos neste aparelho. */
export function completedFamCourses(): FamCourse[] {
  if (typeof window === 'undefined') return [];
  return FAM_COURSES.filter((c) => isFamCourseComplete(c));
}

/** Hook: lê a conclusão do curso no cliente (false até montar/ler). */
export function useFamCourseComplete(course: FamCourse): boolean {
  const [complete, setComplete] = useState(false);
  useEffect(() => {
    setComplete(isFamCourseComplete(course));
  }, [course]);
  return complete;
}
