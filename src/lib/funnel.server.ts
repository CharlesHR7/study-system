// src/lib/funnel.server.ts
//
// D6 — gravação dos eventos do funil (ver lib/funnel.ts para o
// desenho). Acesso por RAW SQL, padrão StudyUsage/StudySession: a
// tabela FunnelEvent é criada pelo SQL do proprietário
// (funnel-events-prod.sql, na raiz do repo).
//
// FAIL-SOFT POR DESENHO: um evento de analytics nunca pode partir um
// fluxo do aluno. Sem a tabela (SQL ainda não corrido), com a BD em
// baixo ou com qualquer erro, recordFunnelEvent devolve false e o
// chamador continua — exactamente como a persistência da folha de
// respostas faz desde 16/dez/2026. (O StudyUsage é fail-CLOSED porque
// é imposição de limites pagos; analytics é o oposto: perde-se o
// evento, nunca a venda nem o estudo.)

import { randomUUID } from 'node:crypto';
import type { NextRequest } from 'next/server';

import { prisma } from '@/lib/prisma';
import { FUNNEL_COOKIE, type FunnelEventName } from '@/lib/funnel';

export interface FunnelEventInput {
  name: FunnelEventName;
  visitorId?: string | null;
  isNew?: boolean | null;
  userId?: string | null;
  lang?: string | null;
  path?: string | null;
  shelf?: string | null;
  meta?: Record<string, string | number | boolean> | null;
}

/**
 * Grava um evento. NUNCA lança: devolve true se a linha entrou,
 * false se foi descartada em silêncio (tabela ausente, BD, etc.).
 */
export async function recordFunnelEvent(input: FunnelEventInput): Promise<boolean> {
  try {
    const meta =
      input.meta && Object.keys(input.meta).length
        ? JSON.stringify(input.meta).slice(0, 1000)
        : null;
    await prisma.$executeRawUnsafe(
      `INSERT INTO "FunnelEvent" ("id","name","visitorId","isNew","userId","lang","path","shelf","meta","createdAt")
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      randomUUID(),
      String(input.name).slice(0, 40),
      input.visitorId ?? null,
      input.isNew ?? null,
      input.userId ?? null,
      input.lang ?? null,
      input.path ? String(input.path).slice(0, 200) : null,
      input.shelf ?? null,
      meta,
      new Date(),
    );
    return true;
  } catch {
    return false;
  }
}

/**
 * Identidade anónima do visitante a partir do cookie first-party.
 * isNew = true quando o pedido NÃO trazia o cookie (primeira vez que
 * o vemos); a rota /api/events emite o cookie na resposta.
 */
export function visitorFromRequest(req: NextRequest): {
  visitorId: string | null;
  isNew: boolean;
} {
  const existing = req.cookies.get(FUNNEL_COOKIE)?.value?.trim();
  if (existing) return { visitorId: existing.slice(0, 64), isNew: false };
  return { visitorId: null, isNew: true };
}
