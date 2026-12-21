import 'server-only';

import { prisma } from '@/lib/prisma';
import { getUserAccess, type SessionUser } from '@/lib/serverAuth';
import { effectiveEntitlement } from '@/lib/planEntitlements';
import { getProgressSummary } from '@/lib/progressServer';
import {
  progressModule,
  progressWorld,
  type ProgressModuleSummary,
  type ProgressSessionRow,
} from '@/lib/progress';
import { classifySpaceState, isSpaceProduct, type SpaceDef } from '@/lib/spaces';
import type { SpaceExam, SpaceSubject, UserSpace } from '@/lib/spacesServer';

// src/lib/examSpaceServer.ts
//
// Leitura servidora das homes de exame FAA/ANAC (separadores reais,
// 21/dez/2026): as defs ANAC vivem no registo canónico
// (LICENCE_SPACE_DEFS), mas a FAA só tem UMA def agregada (faa-ap,
// a portaria) — as páginas de cada prova precisam do espaço DA
// PROVA. Este ajudante calcula o UserSpace de UMA def (real ou
// sintética por prova) com EXACTAMENTE as mesmas fontes e regras de
// lib/spacesServer.getUserSpaces (acesso efectivo de
// lib/serverAuth.getUserAccess + linhas LicenseEntitlement +
// getProgressSummary) — fonte única dos números, sem tocar nos
// defs que alimentam a Student Home / My Hangar. Os módulos e as
// sessões de um mundo saem do mesmo resumo, na ordem do registo de
// progresso, com zeros de ACTIVIDADE reais quando não há resumo —
// nunca notas inventadas.

export type ExamSpaceSession = ProgressSessionRow & { world: string };

export function emptyExamModule(moduleId: string): ProgressModuleSummary {
  return {
    moduleId,
    total: null,
    seen: 0,
    mastered: 0,
    pctMastered: null,
    tests: 0,
    practices: 0,
    practicedQuestions: 0,
    firstTestPct: null,
    latestTestPct: null,
    examCount: null,
    bestExamPct: null,
    avgExamPct: null,
    recentAvgExamPct: null,
    passMark: null,
    examSeries: null,
  };
}

/** O UserSpace de uma def, calculado como em getUserSpaces. */
export async function getExamSpace(user: SessionUser, def: SpaceDef): Promise<UserSpace> {
  const [access, rawRows, summary] = await Promise.all([
    getUserAccess(user).catch(() => null),
    prisma.licenseEntitlement
      .findMany({
        where: { userId: user.id },
        select: { licenseId: true, plan: true, expiresAt: true, logbookExpiresAt: true, logbook: true, grantedAt: true },
      })
      .catch(() => [] as never[]),
    getProgressSummary(user.id).catch(() => null),
  ]);

  const worlds = new Map<string, { modules: ProgressModuleSummary[]; sessions: ProgressSessionRow[] }>();
  for (const ag of summary?.agencies ?? []) for (const w of ag.worlds) worlds.set(w.world, w);

  let premiumValid = false;
  let premiumExpired = false;
  let validFrom: string | null = null;
  let validUntil: string | null = null;
  for (const key of def.productKeys) {
    if (!isSpaceProduct(key)) continue;
    const eff = access?.licenseEntitlements[key];
    if (eff && eff.plan !== 'basic') premiumValid = true;
    const row = rawRows.find((r) => String(r.licenseId).trim().toLowerCase() === key);
    if (row && row.plan !== 'basic') {
      const e = effectiveEntitlement(row);
      if (e.expired) premiumExpired = true;
      if (row.grantedAt && (!validFrom || row.grantedAt.toISOString() < validFrom)) validFrom = row.grantedAt.toISOString();
      if (row.expiresAt && (!validUntil || row.expiresAt.toISOString() > validUntil)) validUntil = row.expiresAt.toISOString();
    }
  }
  if (premiumValid) premiumExpired = false;

  const tracked = def.progressWorlds.length > 0;
  let lastActivityAt: string | null = null;
  let subject: SpaceSubject | null = null;
  let latestExam: SpaceExam | null = null;
  let started = false;

  if (tracked) {
    const sessions: ExamSpaceSession[] = [];
    const moduleAggs = new Map<string, { seen: number; total: number | null; masteredPct: number | null; world: string; moduleId: string }>();
    for (const wk of def.progressWorlds) {
      const w = worlds.get(wk);
      if (!w) continue;
      for (const s of w.sessions) sessions.push({ ...s, world: wk });
      for (const m of w.modules) {
        if (m.seen > 0) started = true;
        moduleAggs.set(`${wk}/${m.moduleId}`, { seen: m.seen, total: m.total, masteredPct: m.pctMastered, world: wk, moduleId: m.moduleId });
        if (m.examSeries && m.examSeries.length > 0) {
          const last = m.examSeries[m.examSeries.length - 1];
          if (!latestExam || last.date > latestExam.at) {
            latestExam = {
              pct: last.pct,
              passMark: m.passMark,
              at: last.date,
              subjectNameKey: progressModule(wk, m.moduleId)?.nameKey ?? null,
            };
          }
        }
      }
    }
    if (sessions.length > 0) started = true;
    sessions.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    if (sessions.length > 0) {
      lastActivityAt = sessions[0].createdAt;
      const agg = moduleAggs.get(`${sessions[0].world}/${sessions[0].moduleId}`);
      if (agg) {
        subject = {
          moduleId: agg.moduleId,
          nameKey: progressModule(agg.world, agg.moduleId)?.nameKey ?? null,
          nameText: null,
          seen: agg.seen,
          total: agg.total,
          masteredPct: agg.masteredPct,
        };
      }
    }
    if (!subject && moduleAggs.size > 0) {
      const agg = [...moduleAggs.values()].sort((a, b) => b.seen - a.seen)[0];
      if (agg.seen > 0) {
        subject = {
          moduleId: agg.moduleId,
          nameKey: progressModule(agg.world, agg.moduleId)?.nameKey ?? null,
          nameText: null,
          seen: agg.seen,
          total: agg.total,
          masteredPct: agg.masteredPct,
        };
      }
    }
  }

  const state = classifySpaceState({ premiumValid, premiumExpired, started });
  return { def, state, validFrom, validUntil, lastActivityAt, subject, latestExam, progressTracked: tracked };
}

/** Módulos (ordem do registo, com fallback vazio) e sessões de UM mundo. */
export async function getExamWorldData(
  userId: string,
  worldKey: string,
): Promise<{ modules: ProgressModuleSummary[]; sessions: ExamSpaceSession[] }> {
  const summary = await getProgressSummary(userId).catch(() => null);
  const world = summary?.agencies.flatMap((a) => a.worlds).find((w) => w.world === worldKey);
  const reg = progressWorld(worldKey);
  const modules: ProgressModuleSummary[] = (reg?.modules ?? []).map(
    (rm) => world?.modules.find((m) => m.moduleId === rm.moduleId) ?? emptyExamModule(rm.moduleId),
  );
  const sessions: ExamSpaceSession[] = (world?.sessions ?? []).map((s) => ({ ...s, world: worldKey }));
  return { modules, sessions };
}
