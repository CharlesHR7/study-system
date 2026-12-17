import 'server-only';

import { randomUUID } from 'crypto';

import { prisma } from '@/lib/prisma';
import { getFamCourse, type FamCourse } from '@/lib/fam/courses';
import { loadLessonSections } from '@/lib/fam/lessons';
import { courseMedalCourse } from '@/lib/courseMedals';
import {
  buildModuleLessonMap,
  evaluateCourseCompletion,
  mergeModuleSnapshots,
  sanitizeModuleSnapshot,
  validateModuleSnapshot,
  type CompletionEvaluation,
  type ModuleLessonMap,
  type ModuleProgressSnapshot,
} from '@/lib/fam/completionRules';

// src/lib/fam/completionServer.ts
//
// Registo de progresso/conclusão de curso NO SERVIDOR — Fase 1 do
// enquadramento FAA (decisão do proprietário, 16/dez/2026 20:53 CST;
// parecer: auditoria/parecer-criterios-faa-training-2026-12-16.md §4.2).
//
// Desenho (o mesmo de lib/progressServer.ts e lib/courseMedalsServer.ts):
//   - RAW SQL de propósito; os models estão declarados em
//     prisma/schema.prisma pra regeneração futura. As tabelas são
//     criadas por ~/workspace/hangar101/faa-fase1-prod.sql (o dono
//     corre no Neon, como os outros ficheiros de produção).
//   - FAIL-SOFT: enquanto as tabelas não existirem, tudo degrada —
//     as leituras voltam null, os pushes são aceites mas nada grava,
//     e o comportamento do aluno fica o local de hoje. Nada quebra.
//   - A conclusão é AVALIADA NO SERVIDOR a partir dos registos do
//     servidor: módulos (CourseModuleProgress) + melhor nota da
//     Prova Final lida de CourseFinalStanding (nunca declarada pelo
//     cliente). Quando a régua fecha, nasce UMA linha em
//     CourseCompletion com o número do certificado.
//
// Nota de confiança (honesta): as provas de módulo correm no motor
// local (AdvancedEngine) — o moduleTestBest é o reporte desse motor,
// como as sessões de estudo sem folha. A Prova Final, essa, é
// recomputada no servidor desde a Fase K-17.
// Correcção 05-QUI-01 (17/dez/2026, palavra do proprietário 10:27
// CST): a perna das AULAS deixou de ser declarativa — totais e IDs
// são validados contra o curso real servido (validateSnapshots) e o
// POST /api/fam/progress exige entitlement ao curso. O resíduo
// declarado que resta é só a nota da prova de módulo, cercada por
// entitlement + aulas validadas + (nos cursos com certificado) a
// Prova Final do servidor.

export type CourseCompletionRecord = {
  course: string;
  certificateId: string;
  finalPct: number | null;
  completedAt: string; // ISO
};

type ProgressRow = {
  moduleId: string;
  lessonsTotal: number;
  lessonsDone: string;
  lessonTests: string;
  moduleTestBest: number | null;
};

function rowToSnapshot(row: ProgressRow): ModuleProgressSnapshot | null {
  let done: unknown = [];
  let tests: unknown = {};
  try {
    done = JSON.parse(row.lessonsDone || '[]');
  } catch {
    done = [];
  }
  try {
    tests = JSON.parse(row.lessonTests || '{}');
  } catch {
    tests = {};
  }
  return sanitizeModuleSnapshot({
    moduleId: row.moduleId,
    lessonsTotal: row.lessonsTotal,
    lessonsDone: done,
    lessonTests: tests,
    moduleTestBest: row.moduleTestBest,
  });
}

// ── Validação contra o curso real (05-QUI-01, 17/dez/2026) ──────
//
// Os mapas de lições reais de cada curso (IDs das secções da página
// de aulas + topicCodes) são construídos uma vez por instância a
// partir de lib/fam/lessons.ts — o mesmo conteúdo que a página
// renderiza. TODOS os instantâneos que entram (push) e que saem
// (leitura/avaliação) passam por validateModuleSnapshot: o total
// declarado pelo cliente deixa de contar e IDs inventados caem.
// Fail-soft: se o mapa não puder ser construído (ficheiro ilegível),
// fica o comportamento anterior (só saneamento) — nunca se destrói
// progresso por uma falha de leitura de conteúdo estático.

const lessonMapsCache = new Map<
  string,
  Promise<Map<string, ModuleLessonMap> | null>
>();

function getCourseLessonMaps(
  course: FamCourse,
): Promise<Map<string, ModuleLessonMap> | null> {
  let pending = lessonMapsCache.get(course.slug);
  if (!pending) {
    pending = (async () => {
      try {
        const maps = new Map<string, ModuleLessonMap>();
        for (const mod of course.modules) {
          const sections = await loadLessonSections(course.slug, mod.num);
          const titles = sections
            .filter((s) => s.title !== null)
            .map((s) => s.title!);
          maps.set(mod.id, buildModuleLessonMap(mod.id, titles));
        }
        return maps;
      } catch {
        return null;
      }
    })();
    lessonMapsCache.set(course.slug, pending);
  }
  return pending;
}

async function validateSnapshots(
  course: FamCourse,
  snaps: ModuleProgressSnapshot[],
): Promise<ModuleProgressSnapshot[]> {
  const maps = await getCourseLessonMaps(course);
  if (!maps) return snaps; // fail-soft — ver nota acima
  const out: ModuleProgressSnapshot[] = [];
  for (const snap of snaps) {
    const map = maps.get(snap.moduleId);
    if (map) out.push(validateModuleSnapshot(snap, map));
  }
  return out;
}

/** Instantâneos de progresso do aluno num curso. null = tabelas ausentes/erro. */
export async function getServerModuleProgress(
  userId: string,
  courseSlug: string,
): Promise<ModuleProgressSnapshot[] | null> {
  try {
    const rows = await prisma.$queryRaw<ProgressRow[]>`
      SELECT "moduleId", "lessonsTotal", "lessonsDone", "lessonTests", "moduleTestBest"
      FROM "CourseModuleProgress"
      WHERE "userId" = ${userId} AND "course" = ${courseSlug}
    `;
    const raw: ModuleProgressSnapshot[] = [];
    for (const r of rows) {
      const snap = rowToSnapshot(r);
      if (snap) raw.push(snap);
    }
    // A avaliação de conclusão lê daqui: validar na saída faz com
    // que registos gravados antes da correcção (totais/IDs por
    // validar) nunca mintam uma conclusão nova.
    const course = getFamCourse(courseSlug);
    return course ? await validateSnapshots(course, raw) : raw;
  } catch {
    return null; // tabelas ainda não existem / DB indisponível
  }
}

/**
 * Grava (com mescla "nunca rebaixa") os instantâneos que o cliente
 * enviou. Retorna quantos módulos foram gravados (0 = fail-soft).
 */
export async function pushModuleProgress(
  userId: string,
  courseSlug: string,
  incoming: ModuleProgressSnapshot[],
): Promise<number> {
  const course = getFamCourse(courseSlug);
  if (!course) return 0;
  const validIds = new Set(course.modules.map((m) => m.id));
  // Validação contra o curso real ANTES de gravar/mesclar
  // (05-QUI-01): totais e IDs declarados pelo cliente não entram.
  const snaps = await validateSnapshots(
    course,
    incoming.filter((s) => validIds.has(s.moduleId)),
  );
  if (snaps.length === 0) return 0;

  const existing = await getServerModuleProgress(userId, courseSlug);
  if (existing === null) return 0; // tabelas ausentes — fail-soft
  const byModule = new Map(existing.map((s) => [s.moduleId, s]));

  let stored = 0;
  try {
    for (const snap of snaps) {
      const prev = byModule.get(snap.moduleId);
      const merged = prev ? mergeModuleSnapshots(prev, snap) : snap;
      await prisma.$executeRaw`
        INSERT INTO "CourseModuleProgress"
          ("id", "userId", "course", "moduleId", "lessonsTotal", "lessonsDone", "lessonTests", "moduleTestBest", "createdAt", "updatedAt")
        VALUES (${'cmp_' + randomUUID()}, ${userId}, ${courseSlug}, ${merged.moduleId},
                ${merged.lessonsTotal}, ${JSON.stringify(merged.lessonsDone)},
                ${JSON.stringify(merged.lessonTests)}, ${merged.moduleTestBest},
                ${new Date()}, ${new Date()})
        ON CONFLICT ("userId", "course", "moduleId")
        DO UPDATE SET "lessonsTotal" = EXCLUDED."lessonsTotal",
                      "lessonsDone" = EXCLUDED."lessonsDone",
                      "lessonTests" = EXCLUDED."lessonTests",
                      "moduleTestBest" = EXCLUDED."moduleTestBest",
                      "updatedAt" = EXCLUDED."updatedAt"
      `;
      stored++;
    }
  } catch {
    return 0;
  }
  return stored;
}

/** Melhor % da Prova Final, lido do standing do servidor. null = sem nota/tabela. */
export async function getServerFinalBestPct(
  userId: string,
  courseSlug: string,
): Promise<number | null> {
  try {
    const rows = await prisma.$queryRaw<{ bestPct: number }[]>`
      SELECT "bestPct" FROM "CourseFinalStanding"
      WHERE "userId" = ${userId} AND "course" = ${courseSlug}
      LIMIT 1
    `;
    return rows[0]?.bestPct ?? null;
  } catch {
    return null;
  }
}

function toRecord(row: {
  course: string;
  certificateId: string;
  finalPct: number | null;
  completedAt: Date;
}): CourseCompletionRecord {
  return {
    course: row.course,
    certificateId: row.certificateId,
    finalPct: row.finalPct,
    completedAt: new Date(row.completedAt).toISOString(),
  };
}

/** Conclusão já registada de um aluno num curso. null = nenhuma/tabela ausente. */
export async function getCourseCompletion(
  userId: string,
  courseSlug: string,
): Promise<CourseCompletionRecord | null> {
  try {
    const rows = await prisma.$queryRaw<
      { course: string; certificateId: string; finalPct: number | null; completedAt: Date }[]
    >`
      SELECT "course", "certificateId", "finalPct", "completedAt"
      FROM "CourseCompletion"
      WHERE "userId" = ${userId} AND "course" = ${courseSlug}
      LIMIT 1
    `;
    return rows[0] ? toRecord(rows[0]) : null;
  } catch {
    return null;
  }
}

/** Todas as conclusões registadas do aluno. [] = nenhuma/tabela ausente. */
export async function listCourseCompletions(
  userId: string,
): Promise<CourseCompletionRecord[]> {
  try {
    const rows = await prisma.$queryRaw<
      { course: string; certificateId: string; finalPct: number | null; completedAt: Date }[]
    >`
      SELECT "course", "certificateId", "finalPct", "completedAt"
      FROM "CourseCompletion"
      WHERE "userId" = ${userId}
      ORDER BY "completedAt" ASC
    `;
    return rows.map(toRecord);
  } catch {
    return [];
  }
}

/** Cursos onde o aluno tem algum progresso no servidor (pra avaliação preguiçosa). */
export async function listProgressCourseSlugs(userId: string): Promise<string[]> {
  try {
    const rows = await prisma.$queryRaw<{ course: string }[]>`
      SELECT DISTINCT "course" FROM "CourseModuleProgress" WHERE "userId" = ${userId}
    `;
    return rows.map((r) => r.course);
  } catch {
    return [];
  }
}

function newCertificateId(courseSlug: string): string {
  const year = new Date().getFullYear();
  const rand = randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  return `H101-${courseSlug.toUpperCase()}-${year}-${rand}`;
}

/**
 * Avalia a conclusão do curso a partir dos registos do servidor e,
 * se a régua fechar e ainda não houver linha, regista a conclusão.
 * Devolve a avaliação + a conclusão (existente ou nova). Fail-soft:
 * sem tabelas, devolve null.
 */
export async function evaluateAndRecordCompletion(
  userId: string,
  courseSlug: string,
): Promise<{ evaluation: CompletionEvaluation; completion: CourseCompletionRecord | null } | null> {
  const course = getFamCourse(courseSlug);
  if (!course) return null;

  const snapshots = await getServerModuleProgress(userId, courseSlug);
  if (snapshots === null) return null;

  const reg = courseMedalCourse(courseSlug);
  const finalBestPct = reg ? await getServerFinalBestPct(userId, courseSlug) : null;
  const evaluation = evaluateCourseCompletion({
    course,
    snapshots,
    finalRequired: reg !== null,
    finalPassMark: reg?.passMark ?? 70,
    finalBestPct,
  });

  let completion = await getCourseCompletion(userId, courseSlug);
  if (evaluation.complete && !completion) {
    try {
      const certId = newCertificateId(courseSlug);
      const rows = await prisma.$queryRaw<
        { course: string; certificateId: string; finalPct: number | null; completedAt: Date }[]
      >`
        INSERT INTO "CourseCompletion" ("id", "userId", "course", "certificateId", "finalPct", "completedAt")
        VALUES (${'cc_' + randomUUID()}, ${userId}, ${courseSlug}, ${certId}, ${finalBestPct}, ${new Date()})
        ON CONFLICT ("userId", "course") DO NOTHING
        RETURNING "course", "certificateId", "finalPct", "completedAt"
      `;
      completion = rows[0] ? toRecord(rows[0]) : await getCourseCompletion(userId, courseSlug);
    } catch {
      completion = await getCourseCompletion(userId, courseSlug);
    }
  }
  return { evaluation, completion };
}
