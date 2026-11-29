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
