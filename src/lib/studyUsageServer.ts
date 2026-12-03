import 'server-only';

import { randomUUID } from 'crypto';

import { prisma } from '@/lib/prisma';
import {
  EMPTY_USAGE,
  windowKeyFor,
  type StudyModeKey,
  type UsageCounts,
} from '@/lib/studyUsage';

// src/lib/studyUsageServer.ts
//
// Missão 4 · F1 — contagem de uso do free tier NO SERVIDOR. Até aqui os
// contadores 20/2/1 viviam em localStorage e o servidor entregava o
// deck inteiro a qualquer basic: limpar o browser repunha tudo e a
// API directa furava o limite. Agora:
//
//   StudyUsage — uma linha por (utilizador, licença, módulo, modo,
//   janela) com o contador da janela (dia UTC pros modos diários,
//   semana ISO UTC pro teste). Acesso por RAW SQL (padrão da casa —
//   MeritEvent/StudySession/LoginThrottle: o client Prisma gerado
//   neste ambiente não pode ser regenerado; o model está declarado em
//   prisma/schema.prisma e a tabela é criada por study-usage-prod.sql
//   na raiz do repo, que o dono corre no Neon).
//
//   Consumo ATÓMICO: um único INSERT ... ON CONFLICT ... DO UPDATE
//   ... WHERE count < cap RETURNING — dois pedidos concorrentes não
//   furam o teto (a actualização da linha é serializada pela BD).
//
//   SEM FAIL-SOFT no caminho do dinheiro: se a tabela ainda não
//   existir, as funções devolvem 'unavailable'/null e as rotas
//   RECUSAM os modos com teto (fail-closed) — o deploy desta correcção
//   exige correr study-usage-prod.sql no Neon. Modos/plans ilimitados
//   nunca tocam nesta tabela.

type UsageRow = { mode: string; count: number };

/** Contagem actual das três janelas (null = tabela indisponível). */
export async function getUsageCounts(args: {
  userId: string;
  licenseId: string;
  moduleId: string;
  now?: Date;
}): Promise<UsageCounts | null> {
  const now = args.now ?? new Date();
  const dayKey = windowKeyFor('flashcards', now);
  const weekKey = windowKeyFor('test', now);
  try {
    const rows = await prisma.$queryRaw<UsageRow[]>`
      SELECT "mode", "count" FROM "StudyUsage"
      WHERE "userId" = ${args.userId} AND "licenseId" = ${args.licenseId}
        AND "moduleId" = ${args.moduleId}
        AND (("mode" IN ('flashcards', 'practice') AND "windowKey" = ${dayKey})
          OR ("mode" = 'test' AND "windowKey" = ${weekKey}))
    `;
    const counts: UsageCounts = { ...EMPTY_USAGE };
    for (const r of rows) {
      if (r.mode === 'flashcards' || r.mode === 'practice' || r.mode === 'test') {
        counts[r.mode] = r.count;
      }
    }
    return counts;
  } catch {
    return null;
  }
}

export type ConsumeResult =
  | { ok: true; count: number }
  | { ok: false; reason: 'limit' | 'unavailable' };

/**
 * Consome UM uso de forma atómica, se o teto da janela ainda não foi
 * atingido. cap tem de ser finito (modos ilimitados não passam aqui).
 */
export async function consumeUsage(args: {
  userId: string;
  licenseId: string;
  moduleId: string;
  mode: StudyModeKey;
  cap: number;
  now?: Date;
}): Promise<ConsumeResult> {
  const now = args.now ?? new Date();
  const windowKey = windowKeyFor(args.mode, now);
  try {
    const rows = await prisma.$queryRaw<{ count: number }[]>`
      INSERT INTO "StudyUsage" ("id", "userId", "licenseId", "moduleId", "mode", "windowKey", "count", "updatedAt")
      VALUES (${'su_' + randomUUID()}, ${args.userId}, ${args.licenseId},
              ${args.moduleId}, ${args.mode}, ${windowKey}, 1, ${now})
      ON CONFLICT ("userId", "licenseId", "moduleId", "mode", "windowKey")
      DO UPDATE SET "count" = "StudyUsage"."count" + 1, "updatedAt" = EXCLUDED."updatedAt"
      WHERE "StudyUsage"."count" < ${args.cap}
      RETURNING "count"
    `;
    if (rows.length > 0) return { ok: true, count: rows[0].count };
    // Sem RETURNING: a linha existe e o WHERE falhou → teto atingido.
    return { ok: false, reason: 'limit' };
  } catch {
    return { ok: false, reason: 'unavailable' };
  }
}
