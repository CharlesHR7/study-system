import 'server-only';

import { prisma } from '@/lib/prisma';
import { getUserAccess, type SessionUser } from '@/lib/serverAuth';
import { effectiveEntitlement } from '@/lib/planEntitlements';
import { FAM_COURSES } from '@/lib/fam/courses';
import { ROUTES } from '@/lib/routes';
import { getProgressSummary } from '@/lib/progressServer';
import { progressModule, type ProgressWorldSummary } from '@/lib/progress';
import type { DictKey } from '@/lib/i18n';
import {
  LICENCE_SPACE_DEFS,
  classifySpaceState,
  courseSpaceDef,
  deriveHomeState,
  isSpaceProduct,
  type HomeState,
  type SpaceDef,
  type SpaceState,
} from '@/lib/spaces';

// src/lib/spacesServer.ts
//
// SPACE READ-MODEL (veredicto §8.5): o agregador canónico por espaço
// que devolve, numa só leitura por aluno: estado de acesso e validade,
// última actividade, matéria mais recentemente tocada (seen/mastered
// SEPARADOS) e o último resultado de exame qualificante (modo test,
// deck inteiro apenas) — os dois indicadores NUNCA fundidos.
//
// Fontes: acesso efectivo = lib/serverAuth.getUserAccess (a mesma
// resolução das guardas: webhook/admin/grant/founding, com vigência);
// expiração e datas = linhas LicenseEntitlement cruas; actividade =
// lib/progressServer.getProgressSummary (StudyScore/StudySession).
// Os espaços derivam de acesso efectivo + actividade — NUNCA de
// Purchase. Mundos EASA não têm registo de progresso no servidor:
// os campos de actividade voltam null (honesto), nunca zeros
// inventados apresentados como dados.

export interface SpaceSubject {
  moduleId: string;
  nameKey: DictKey | null;
  /**
   * Nome legível vindo dos dados do curso (módulos FAM/Training), para
   * quando não há chave de dicionário: o cartão mostrava o moduleId cru
   * ("fam-a320-m04") ao aluno (QA logado, 21/dez/2026). Sem nameKey nem
   * nameText, a linha do nome NÃO se rende — código interno nunca.
   */
  nameText: string | null;
  seen: number;
  total: number | null;
  masteredPct: number | null;
}

/** Título do módulo FAM/Training a partir do moduleId de progresso
 * ("fam-a320-m04" → curso product "a320", módulo num 4). */
function famSubjectName(moduleId: string): string | null {
  const m = moduleId.match(/^fam-(.+)-m(\d+)$/);
  if (!m) return null;
  const course = FAM_COURSES.find((c) => c.product === m[1]);
  const mod = course?.modules.find((mm) => mm.num === parseInt(m[2], 10));
  return mod?.title ?? null;
}

export interface SpaceExam {
  pct: number;
  passMark: number | null;
  at: string; // ISO
  subjectNameKey: DictKey | null;
}

export interface UserSpace {
  def: SpaceDef;
  state: SpaceState;
  /** Vigência do passe (ISO) — null quando não há relógio registado. */
  validFrom: string | null;
  validUntil: string | null;
  /** Última actividade registada neste espaço (ISO) ou null. EASA: sempre null (sem registo no servidor). */
  lastActivityAt: string | null;
  /** Matéria mais recentemente tocada; null = sem actividade (ou EASA). */
  subject: SpaceSubject | null;
  /** Último exame qualificante (test, deck inteiro); null = nenhum (ou EASA). */
  latestExam: SpaceExam | null;
  /** false só para EASA (progresso não registado no servidor). */
  progressTracked: boolean;
}

export interface StudentHomeModel {
  spaces: UserSpace[];
  /** Activos ordenados por ACTIVIDADE recente — só para foco/estado da home. */
  active: UserSpace[];
  /**
   * Activos na ORDEM FIXA da casa (regra do dono, 21/dez/2026): a home
   * e o My Hangar mostram SEMPRE o conjunto completo dos espaços com
   * acesso, primeiro as licenças (na ordem dos defs: M, E, S, …),
   * depois os cursos FAM, depois os Training. A actividade recente
   * NUNCA decide quem aparece nem a ordem de apresentação — só o
   * cartão "Continuar a aprender" (focus).
   * Refinamento do mesmo dia: a apresentação AGRUPA POR CASA
   * (lib/spaces groupSpacesByHouse sobre esta lista) — cada casa
   * com o seu nome como título e tudo o que ela oferece.
   */
  activeOrdered: UserSpace[];
  expired: UserSpace[];
  available: UserSpace[];
  homeState: HomeState;
  /** Espaço em foco: o mais recentemente activo (ou o primeiro activo). */
  focus: UserSpace | null;
  lastActivityAt: string | null;
}

function allDefs(): SpaceDef[] {
  return [
    ...LICENCE_SPACE_DEFS,
    ...FAM_COURSES.filter((c) => c.category !== 'licence').map((c) =>
      courseSpaceDef({
        slug: c.slug,
        product: c.product,
        title: c.title,
        aircraft: c.aircraft,
        category: c.category,
        home: ROUTES.famCourse(c.slug),
      }),
    ),
  ];
}

export async function getUserSpaces(user: SessionUser): Promise<StudentHomeModel> {
  const [access, rawRows, summary] = await Promise.all([
    getUserAccess(user),
    prisma.licenseEntitlement
      .findMany({
        where: { userId: user.id },
        select: { licenseId: true, plan: true, expiresAt: true, logbookExpiresAt: true, logbook: true, grantedAt: true },
      })
      .catch(() => [] as never[]),
    getProgressSummary(user.id).catch(() => null),
  ]);

  const worlds = new Map<string, ProgressWorldSummary>();
  for (const ag of summary?.agencies ?? []) for (const w of ag.worlds) worlds.set(w.world, w);

  const now = Date.now();
  const spaces: UserSpace[] = allDefs().map((def) => {
    // --- acesso efectivo + expiração, por produto do espaço ---
    let premiumValid = false;
    let premiumExpired = false;
    let validFrom: string | null = null;
    let validUntil: string | null = null;
    for (const key of def.productKeys) {
      if (!isSpaceProduct(key)) continue;
      const eff = access.licenseEntitlements[key];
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

    // --- actividade (progresso no servidor) ---
    const tracked = def.progressWorlds.length > 0;
    let lastActivityAt: string | null = null;
    let subject: SpaceSubject | null = null;
    let latestExam: SpaceExam | null = null;
    let started = false;

    if (tracked) {
      const sessions: { world: string; moduleId: string; createdAt: string; mode: string }[] = [];
      const moduleAggs = new Map<string, { seen: number; total: number | null; masteredPct: number | null; world: string; moduleId: string }>();
      for (const wk of def.progressWorlds) {
        const w = worlds.get(wk);
        if (!w) continue;
        for (const s of w.sessions) {
          if (def.modulePrefix && !s.moduleId.startsWith(def.modulePrefix)) continue;
          sessions.push({ world: wk, moduleId: s.moduleId, createdAt: s.createdAt, mode: s.mode });
        }
        for (const m of w.modules) {
          if (def.modulePrefix && !m.moduleId.startsWith(def.modulePrefix)) continue;
          if (m.seen > 0) started = true;
          moduleAggs.set(`${wk}/${m.moduleId}`, { seen: m.seen, total: m.total, masteredPct: m.pctMastered, world: wk, moduleId: m.moduleId });
          // Último exame qualificante: a série examSeries só inclui
          // sessões test de deck inteiro (régua de meritEligibility).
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
            nameText: famSubjectName(agg.moduleId),
            seen: agg.seen,
            total: agg.total,
            masteredPct: agg.masteredPct,
          };
        }
      }
      // Sem sessões mas com scores: a matéria tocada é a de maior seen.
      if (!subject && moduleAggs.size > 0) {
        const agg = [...moduleAggs.values()].sort((a, b) => b.seen - a.seen)[0];
        subject = {
          moduleId: agg.moduleId,
          nameKey: progressModule(agg.world, agg.moduleId)?.nameKey ?? null,
          nameText: famSubjectName(agg.moduleId),
          seen: agg.seen,
          total: agg.total,
          masteredPct: agg.masteredPct,
        };
      }
    }

    const state = classifySpaceState({ premiumValid, premiumExpired, started });
    return { def, state, validFrom, validUntil, lastActivityAt, subject, latestExam, progressTracked: tracked };
  });

  const active = spaces
    .filter((s) => s.state === 'active')
    .sort((a, b) => (b.lastActivityAt ?? '') < (a.lastActivityAt ?? '') ? -1 : (b.lastActivityAt ?? '') > (a.lastActivityAt ?? '') ? 1 : 0);
  // Ordem fixa de apresentação (regra do dono, 21/dez/2026):
  // licenças primeiro (ordem dos defs), FAM a seguir, Training por
  // último; dentro de cada grupo, a ordem do registo. `spaces` já
  // nasce nessa ordem (LICENCE_SPACE_DEFS + registo de cursos) — o
  // rank de família só garante FAM antes de Training mesmo quando o
  // registo os intercala.
  const FAMILY_RANK: Record<SpaceDef['family'], number> = { ame: 0, faa: 0, anac: 0, easa: 0, fam: 1, training: 2 };
  const defIndex = new Map(spaces.map((s, i) => [s.def.id, i] as const));
  const byCanonicalOrder = (a: UserSpace, b: UserSpace) =>
    FAMILY_RANK[a.def.family] - FAMILY_RANK[b.def.family] ||
    (defIndex.get(a.def.id) ?? 0) - (defIndex.get(b.def.id) ?? 0);
  const activeOrdered = [...active].sort(byCanonicalOrder);
  const expired = spaces.filter((s) => s.state === 'expired').sort(byCanonicalOrder);
  const available = spaces.filter((s) => s.state === 'available').sort(byCanonicalOrder);
  const lastMs = active.reduce<number | null>((acc, s) => {
    if (!s.lastActivityAt) return acc;
    const t = new Date(s.lastActivityAt).getTime();
    return acc === null || t > acc ? t : acc;
  }, null);
  const homeState = deriveHomeState({ activeCount: active.length, lastActivityAt: lastMs, now });
  const focus = active.find((s) => s.lastActivityAt && lastMs !== null && new Date(s.lastActivityAt).getTime() === lastMs) ?? active[0] ?? null;

  return { spaces, active, activeOrdered, expired, available, homeState, focus, lastActivityAt: lastMs ? new Date(lastMs).toISOString() : null };
}

/**
 * Forma serializável para a sidebar (cliente): espaços activos na
 * ORDEM FIXA da casa (nunca por actividade), máx. `cap` — a sidebar é
 * navegação rápida e a lista completa vive no My Hangar.
 */
export function sidebarSpaces(model: StudentHomeModel, cap = 6) {
  return model.activeOrdered.slice(0, cap).map((s) => ({ name: s.def.name, home: s.def.home }));
}
