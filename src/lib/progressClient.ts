'use client';

// src/lib/progressClient.ts
//
// Sync do progresso no cliente (Charles, 30/nov/2026): o servidor é a
// fonte da verdade e o localStorage continua como CACHE/offline.
//
//   - ABERTURA do módulo: busca o mapa do servidor e mescla com o
//     local valendo o MAIOR score por questão (quem estudou em outro
//     aparelho não perde nada; quem estudou offline sobe o que tem).
//   - DURANTE o estudo: cada mudança de score sobe como delta pro
//     servidor (o servidor também grava com GREATEST — nunca rebaixa).
//   - SESSÃO FECHADA (prática/teste): entra na FILA local (outbox) com
//     uma sessionKey única e sobe na hora; se o servidor não gravou
//     (sem rede ou tabelas ainda não aplicadas em produção), a sessão
//     fica na fila e tenta de novo nas próximas aberturas — quando o
//     SQL de produção rodar, a fila sobe sozinha, sem deploy.
//   - Sem login / sem rede: tudo falha em silêncio e o estudo segue
//     100% local, como era antes deste recurso.

export type ProgressCtx = { agency: string; world: string };

type SessionPayload = {
  agency: string;
  world: string;
  moduleId: string;
  mode: 'practice' | 'test';
  total: number;
  correct: number;
  sessionKey: string;
  /** HIGH-1 (7/dez/2026): folha de respostas da prova (uma entrada
   *  por questão servida; chosen null = não respondida). O servidor
   *  recomputa total/correct dela — os declarados são ignorados. */
  answers?: { questionId: string; chosen: string | null }[];
};

const OUTBOX_KEY = 'progress_outbox_v1';
const OUTBOX_MAX = 100;

function newSessionKey(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `sk_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
  }
}

function loadOutbox(): SessionPayload[] {
  if (typeof window === 'undefined') return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(OUTBOX_KEY) ?? '[]');
    return Array.isArray(parsed) ? (parsed as SessionPayload[]) : [];
  } catch {
    return [];
  }
}

function saveOutbox(items: SessionPayload[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(OUTBOX_KEY, JSON.stringify(items.slice(-OUTBOX_MAX)));
  } catch {
    /* ignore */
  }
}

/** Mapa de scores do servidor pra um módulo (null = indisponível). */
export async function fetchServerScoreMap(
  ctx: ProgressCtx,
  moduleId: string,
): Promise<Record<string, number> | null> {
  try {
    const qs = new URLSearchParams({ agency: ctx.agency, world: ctx.world, module: moduleId });
    const res = await fetch(`/api/progress/scores?${qs.toString()}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const j = await res.json().catch(() => null);
    if (!j?.ok || !j.scores || typeof j.scores !== 'object') return null;
    return j.scores as Record<string, number>;
  } catch {
    return null;
  }
}

/** Mescla dois mapas valendo o MAIOR score por questão (régua do desenho). */
export function mergeScoreMaps(
  local: Record<string, number>,
  server: Record<string, number>,
): Record<string, number> {
  const merged: Record<string, number> = { ...local };
  for (const [k, v] of Object.entries(server)) {
    merged[k] = Math.max(merged[k] ?? Number.NEGATIVE_INFINITY, v);
  }
  return merged;
}

/** Sobe um delta de scores. Retorna true se o servidor confirmou. */
export async function reportScoreDelta(
  ctx: ProgressCtx,
  moduleId: string,
  entries: { questionId: string; score: number }[],
): Promise<boolean> {
  if (entries.length === 0) return true;
  try {
    const res = await fetch('/api/progress/report', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        agency: ctx.agency,
        world: ctx.world,
        moduleId,
        scores: entries,
      }),
    });
    if (!res.ok) return false;
    const j = await res.json().catch(() => null);
    return !!j?.ok;
  } catch {
    return false;
  }
}

/**
 * Enfileira uma sessão fechada e tenta subir a fila na hora.
 * Devolve a sessionKey gerada — Missão 4 · F3: o reporte de mérito
 * usa-a pra apontar a sessão que o servidor deve verificar (o mérito
 * nasce da StudySession gravada, nunca de valores declarados).
 */
export function queueProgressSession(args: {
  ctx: ProgressCtx;
  moduleId: string;
  mode: 'practice' | 'test';
  total: number;
  correct: number;
  answers?: { questionId: string; chosen: string | null }[];
}): string {
  const sessionKey = newSessionKey();
  const items = loadOutbox();
  items.push({
    agency: args.ctx.agency,
    world: args.ctx.world,
    moduleId: args.moduleId,
    mode: args.mode,
    total: args.total,
    correct: args.correct,
    sessionKey,
    ...(args.answers && args.answers.length > 0 ? { answers: args.answers } : {}),
  });
  saveOutbox(items);
  void flushProgressOutbox();
  return sessionKey;
}

/**
 * Sobe a fila de sessões. Uma sessão sai da fila quando o servidor
 * confirma que gravou OU que já tinha (duplicada); se não gravou
 * (tabelas pendentes/sem rede), ela FICA na fila pra próxima tentativa.
 */
export async function flushProgressOutbox(): Promise<void> {
  const items = loadOutbox();
  if (items.length === 0) return;
  const remaining: SessionPayload[] = [];
  for (const item of items) {
    let acked = false;
    try {
      const res = await fetch('/api/progress/report', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ session: item }),
      });
      if (res.ok) {
        const j = await res.json().catch(() => null);
        acked = !!j?.ok && (j.sessionStored === true || j.sessionDuplicate === true);
      }
    } catch {
      acked = false;
    }
    if (!acked) remaining.push(item);
  }
  saveOutbox(remaining);
}
