'use client';

// src/lib/fam/completionClient.ts
//
// Sincronização do progresso de curso com o servidor (Fase 1 do
// enquadramento FAA, 16/dez/2026). O localStorage continua a ser o
// cache/offline e a fonte da UI; o servidor passa a ser o registo de
// verdade das conclusões:
//
//   - PUSH: o instantâneo local de cada módulo (aulas feitas, testes
//     rápidos de lição, melhor nota da prova do módulo) sobe para
//     /api/fam/progress; o servidor mescla com a régua "nunca
//     rebaixa" e avalia a conclusão.
//   - PULL/MERGE: na abertura, os registos do servidor descem e
//     mesclam no local (união de aulas, melhor nota por teste) —
//     quem concluiu aulas noutro aparelho vê-as aqui.
//   - A melhor nota da prova de módulo NÃO desce como entrada de
//     histórico: o servidor guarda o melhor %, não a tentativa, e
//     fabricar uma entrada local seria inventar dado. A conclusão e
//     o certificado lêem do servidor; o cartão local pode mostrar
//     "por fazer" num aparelho novo até o aluno refazer a prova —
//     limitação conhecida e documentada da Fase 1.
//   - Sem login / sem rede / sem tabelas: tudo falha em silêncio e o
//     estudo segue 100% local, como era antes.

import type { FamCourse } from './courses';
import {
  bestModuleTestPercentage,
  loadLessonTests,
  loadLessonsDone,
  saveLessonTests,
  saveLessonsDone,
} from './completion';
import {
  mergeModuleSnapshots,
  sanitizeModuleSnapshot,
  type ModuleProgressSnapshot,
} from './completionRules';

export function buildLocalSnapshot(course: FamCourse): ModuleProgressSnapshot[] {
  return course.modules.map((mod) => {
    const lessons = loadLessonsDone(course.slug, mod.id);
    return {
      moduleId: mod.id,
      lessonsTotal: lessons.total,
      lessonsDone: lessons.done,
      lessonTests: loadLessonTests(course.slug, mod.id),
      moduleTestBest: bestModuleTestPercentage(course.slug, mod.id),
    };
  });
}

export async function pushCourseProgress(course: FamCourse): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  try {
    const res = await fetch('/api/fam/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ course: course.slug, modules: buildLocalSnapshot(course) }),
    });
    if (!res.ok) return false;
    const data = (await res.json().catch(() => null)) as { complete?: boolean } | null;
    return data?.complete === true;
  } catch {
    return false; // offline — o cache local manda
  }
}

export async function pullMergeCourseProgress(course: FamCourse): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const res = await fetch(`/api/fam/progress?course=${encodeURIComponent(course.slug)}`);
    if (!res.ok) return;
    const data = (await res.json().catch(() => null)) as {
      available?: boolean;
      modules?: unknown[];
    } | null;
    if (!data?.available || !Array.isArray(data.modules)) return;

    for (const raw of data.modules) {
      const serverSnap = sanitizeModuleSnapshot(raw);
      if (!serverSnap) continue;
      const local = buildLocalSnapshot(course).find((s) => s.moduleId === serverSnap.moduleId);
      if (!local) continue;
      const merged = mergeModuleSnapshots(local, serverSnap);
      // Só escreve de volta o que a mescla mudou (aulas/testes de
      // lição). saveLessonsDone/saveLessonTests emitem o evento de
      // sincronização — a régua "nunca rebaixa" torna o push
      // seguinte idempotente.
      if (
        merged.lessonsDone.length !== local.lessonsDone.length ||
        merged.lessonsTotal !== local.lessonsTotal
      ) {
        saveLessonsDone(course.slug, serverSnap.moduleId, {
          total: merged.lessonsTotal,
          done: merged.lessonsDone,
        });
      }
      const localTests = JSON.stringify(local.lessonTests);
      if (JSON.stringify(merged.lessonTests) !== localTests) {
        saveLessonTests(course.slug, serverSnap.moduleId, merged.lessonTests);
      }
    }
  } catch {
    // offline — fica o local
  }
}
