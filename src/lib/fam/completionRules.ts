// src/lib/fam/completionRules.ts
//
// Regras PURAS de progresso/conclusão de curso FAM/Training — a
// metade sem servidor da Fase 1 do enquadramento FAA (decisão do
// proprietário, 16/dez/2026 20:53 CST; parecer:
// auditoria/parecer-criterios-faa-training-2026-12-16.md).
//
// Até aqui a conclusão de um curso vivia SÓ no localStorage do
// aparelho (src/lib/fam/completion.ts). A Fase 1 cria o registo no
// servidor (lib/fam/completionServer.ts) sem mudar a REGRA da casa:
//   módulo concluído = TODAS as aulas marcadas + prova do módulo
//   aprovada (≥70%, o FAM_PASS_MARK de completion.ts);
//   curso concluído  = TODOS os módulos concluídos E, nos cursos com
//   Prova Final da casa (registro K-17, lib/courseMedals.ts), a Prova
//   Final aprovada no corte do curso — essa nota vem do servidor
//   (CourseFinalStanding), nunca do cliente.
//
// Este ficheiro não importa nada além de tipos: é partilhado pelo
// servidor, pelo cliente (sincronização) e pelos testes.

import type { FamCourse } from './courses';

/** Corte das provas de módulo — o FAM_PASS_MARK de completion.ts. */
export const MODULE_PASS_MARK = 70;

// Limites de sanidade dos instantâneos que o cliente envia: o total de
// aulas de um módulo é declarado pela página (a fonte da verdade do
// que foi renderizado), mas o servidor não aceita números absurdos.
export const MAX_LESSONS_TOTAL = 80;
export const MAX_LESSON_ID_LEN = 120;
export const MAX_MODULES_PER_PUSH = 40;

export type LessonTestSnapshot = { best: number; attempts: number; passed: boolean };

export type ModuleProgressSnapshot = {
  moduleId: string;
  lessonsTotal: number;
  lessonsDone: string[];
  lessonTests: Record<string, LessonTestSnapshot>;
  moduleTestBest: number | null;
};

function clampPct(v: unknown): number | null {
  const n = Math.round(Number(v));
  if (!Number.isFinite(n)) return null;
  return Math.min(100, Math.max(0, n));
}

function cleanId(v: unknown): string {
  return typeof v === 'string' ? v.slice(0, MAX_LESSON_ID_LEN) : '';
}

/** Valida/normaliza um instantâneo vindo do cliente ou da BD. */
export function sanitizeModuleSnapshot(raw: unknown): ModuleProgressSnapshot | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const moduleId = typeof r.moduleId === 'string' ? r.moduleId.slice(0, 8) : '';
  if (!/^\d{1,2}$/.test(moduleId)) return null;

  const totalRaw = Math.round(Number(r.lessonsTotal));
  const lessonsTotal = Number.isFinite(totalRaw)
    ? Math.min(MAX_LESSONS_TOTAL, Math.max(0, totalRaw))
    : 0;

  const doneRaw = Array.isArray(r.lessonsDone) ? r.lessonsDone : [];
  const lessonsDone = [...new Set(doneRaw.map(cleanId).filter(Boolean))].slice(
    0,
    MAX_LESSONS_TOTAL,
  );

  const lessonTests: Record<string, LessonTestSnapshot> = {};
  if (r.lessonTests && typeof r.lessonTests === 'object') {
    for (const [k, v] of Object.entries(r.lessonTests as Record<string, unknown>)) {
      const key = cleanId(k);
      if (!key || !v || typeof v !== 'object') continue;
      const rec = v as Record<string, unknown>;
      const best = clampPct(rec.best) ?? 0;
      const attemptsRaw = Math.round(Number(rec.attempts));
      lessonTests[key] = {
        best,
        attempts: Number.isFinite(attemptsRaw) ? Math.min(9999, Math.max(0, attemptsRaw)) : 0,
        passed: rec.passed === true || best >= MODULE_PASS_MARK,
      };
      if (Object.keys(lessonTests).length >= MAX_LESSONS_TOTAL) break;
    }
  }

  return {
    moduleId,
    lessonsTotal,
    lessonsDone,
    lessonTests,
    moduleTestBest: clampPct(r.moduleTestBest),
  };
}

/**
 * Mescla dois instantâneos do mesmo módulo com a régua "nunca
 * rebaixa": união das aulas feitas, maior total conhecido, melhor
 * nota em cada teste, passed = OU lógico, melhor prova de módulo.
 * É a mesma filosofia da mescla do progresso de estudo
 * (lib/progressServer.ts): quem estudou offline ou noutro aparelho
 * não perde nada.
 */
export function mergeModuleSnapshots(
  a: ModuleProgressSnapshot,
  b: ModuleProgressSnapshot,
): ModuleProgressSnapshot {
  const lessonTests: Record<string, LessonTestSnapshot> = {};
  const keys = new Set([...Object.keys(a.lessonTests), ...Object.keys(b.lessonTests)]);
  for (const k of keys) {
    const x = a.lessonTests[k];
    const y = b.lessonTests[k];
    if (x && y) {
      lessonTests[k] = {
        best: Math.max(x.best, y.best),
        attempts: Math.max(x.attempts, y.attempts),
        passed: x.passed || y.passed,
      };
    } else {
      lessonTests[k] = (x ?? y)!;
    }
  }
  return {
    moduleId: a.moduleId,
    lessonsTotal: Math.max(a.lessonsTotal, b.lessonsTotal),
    lessonsDone: [...new Set([...a.lessonsDone, ...b.lessonsDone])],
    lessonTests,
    moduleTestBest:
      a.moduleTestBest === null
        ? b.moduleTestBest
        : b.moduleTestBest === null
          ? a.moduleTestBest
          : Math.max(a.moduleTestBest, b.moduleTestBest),
  };
}

/**
 * Mapa REAL das lições de um módulo, derivado dos títulos das
 * secções da página de aulas (os `## ` de lessons.md): os IDs são os
 * slugs que o FamLessonTracker grava e os topicCodes são os que os
 * testes rápidos de lição usam. É a fonte da verdade do servidor
 * para validar instantâneos — construído em completionServer.ts a
 * partir de lib/fam/lessons.ts.
 */
export type ModuleLessonMap = {
  moduleId: string;
  lessonsTotal: number;
  lessonIds: ReadonlySet<string>;
  topicCodes: ReadonlySet<string>;
};

/** Slug de secção — espelho exacto do slugify de lib/fam/lessons.ts. */
export function lessonSectionId(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

/** "Lesson 0.1 — …" → "0.1" (a mesma extracção da página de aulas). */
export function lessonTopicCode(title: string): string | null {
  const m = title.match(/^Lesson\s+(\d+)\.(\d+)/);
  return m ? `${Number(m[1])}.${Number(m[2])}` : null;
}

export function buildModuleLessonMap(
  moduleId: string,
  titles: string[],
): ModuleLessonMap {
  const lessonIds = new Set<string>();
  const topicCodes = new Set<string>();
  for (const title of titles) {
    lessonIds.add(lessonSectionId(title));
    const tc = lessonTopicCode(title);
    if (tc) topicCodes.add(tc);
  }
  return { moduleId, lessonsTotal: lessonIds.size, lessonIds, topicCodes };
}

/**
 * Valida um instantâneo contra o curso REAL (correcção do achado
 * 05-QUI-01 da equipa, autorizada pelo proprietário a 17/dez/2026):
 * o total de aulas passa a ser o do curso servido — nunca o
 * declarado pelo cliente — e só contam aulas/testes que existem
 * nesse módulo. Um instantâneo forjado (IDs inventados, total 1)
 * valida para vazio e nunca fecha um módulo. O moduleTestBest
 * continua a ser o reporte do motor local (as provas de módulo não
 * correm no servidor — nota de confiança em completionServer.ts);
 * o que o cerca agora é: entitlement no POST + aulas validadas +
 * Prova Final recomputada no servidor nos cursos com certificado.
 */
export function validateModuleSnapshot(
  snap: ModuleProgressSnapshot,
  map: ModuleLessonMap,
): ModuleProgressSnapshot {
  const lessonTests: Record<string, LessonTestSnapshot> = {};
  for (const [k, v] of Object.entries(snap.lessonTests)) {
    if (map.topicCodes.has(k)) lessonTests[k] = v;
  }
  return {
    moduleId: snap.moduleId,
    lessonsTotal: map.lessonsTotal,
    lessonsDone: [...new Set(snap.lessonsDone.filter((id) => map.lessonIds.has(id)))],
    lessonTests,
    moduleTestBest: snap.moduleTestBest,
  };
}

/**
 * Decisão de ABERTURA de uma secção na cadeia de lições do
 * FamLessonFlow (regra da tríade, 2026-12-06) — função pura, sem
 * efeitos: decidir abrir NUNCA escreve progresso; o progresso nasce
 * só dos testes rápidos feitos de verdade (recordLessonTest) e da
 * marca de conclusão que a aprovação dispara (handlePassed do fluxo).
 *
 * Régua normal (ownerPreview = false): secções que não são lições
 * nunca trancam; a primeira lição do módulo abre com a última lição
 * do módulo anterior aprovada (ou no primeiro módulo); cada lição
 * seguinte abre com a anterior aprovada (≥70%).
 *
 * Preview do DONO (ownerPreview = true) — decisão do proprietário,
 * 21/dez/2026 17:00–17:01: a conta DELE (isOwnerEmail, verificado no
 * SERVIDOR na página de aulas — nunca afirmado pelo cliente) abre
 * qualquer lição para NAVEGAÇÃO/LEITURA, porque a cadeia o impedia
 * de rever o próprio produto. É só leitura: abrir não marca lição
 * vista/concluída, não alimenta mastery nem percentagens — e nas
 * lições abertas SÓ pelo preview o fluxo suprime o auto-passe das
 * lições sem conjunto de perguntas (suppressEmptyAutoPass), para nem
 * esse caso escrever progresso sem um teste real. Admins concedidos
 * (isSiteAdmin) NÃO ganham o preview: é isOwnerEmail ou nada.
 */
export function lessonChainUnlocked(args: {
  isLesson: boolean;
  /** Índice da lição dentro do módulo (0-based); ignorado se !isLesson. */
  index: number;
  /** Última lição do módulo anterior aprovada (ou é o primeiro módulo). */
  prevModulePassed: boolean;
  /** Lição anterior deste módulo aprovada (≥70% no teste rápido). */
  prevLessonPassed: boolean;
  /** Conta do dono verificada no servidor — abre para leitura apenas. */
  ownerPreview: boolean;
}): boolean {
  if (!args.isLesson) return true;
  if (args.ownerPreview) return true;
  if (args.index <= 0) return args.prevModulePassed;
  return args.prevLessonPassed;
}

/** Módulo concluído na régua da casa (aulas todas + prova ≥70%). */
export function isModuleComplete(snap: ModuleProgressSnapshot | undefined): boolean {
  if (!snap) return false;
  if (snap.lessonsTotal <= 0) return false;
  if (snap.lessonsDone.length < snap.lessonsTotal) return false;
  return snap.moduleTestBest !== null && snap.moduleTestBest >= MODULE_PASS_MARK;
}

export type CompletionEvaluation = {
  complete: boolean;
  modulesComplete: number;
  modulesTotal: number;
  finalRequired: boolean;
  finalPassed: boolean | null; // null = curso sem Prova Final da casa
};

/**
 * Avalia a conclusão de um curso a partir dos instantâneos do
 * servidor. `finalBestPct` é a melhor nota da Prova Final LIDA DO
 * SERVIDOR (CourseFinalStanding) — nunca declarada pelo cliente.
 * Cursos fora do registro K-17 não têm Prova Final verificável no
 * servidor: a conclusão deles é a regra de completion.ts (módulos).
 */
export function evaluateCourseCompletion(args: {
  course: FamCourse;
  snapshots: ModuleProgressSnapshot[];
  finalRequired: boolean;
  finalPassMark: number;
  finalBestPct: number | null;
}): CompletionEvaluation {
  const byModule = new Map(args.snapshots.map((s) => [s.moduleId, s]));
  let modulesComplete = 0;
  for (const mod of args.course.modules) {
    if (isModuleComplete(byModule.get(mod.id))) modulesComplete++;
  }
  const allModules = modulesComplete === args.course.modules.length;
  const finalPassed = args.finalRequired
    ? args.finalBestPct !== null && args.finalBestPct >= args.finalPassMark
    : null;
  return {
    complete: allModules && (finalPassed === null || finalPassed),
    modulesComplete,
    modulesTotal: args.course.modules.length,
    finalRequired: args.finalRequired,
    finalPassed,
  };
}
