// Registo de eventos do webhook do Stripe — a reclamação (claim)
// atómica que torna o webhook idempotente por EVENTO (CRIT-1
// completo, Bloco 1, dono aprovou 4/dez/2026; parecer
// auditoria/parecer-p0-criticos-2026-12-04.md).
//
// O defeito que isto fecha: o ramo checkout.session.completed concede
// SOMANDO tempo ao fim actual (purchaseRules.computeExtendedExpiryMs),
// por isso cada re-entrega do mesmo evento somava outra vez (+12
// meses). A guarda por sessão do Bloco 0 fecha o vector principal,
// mas deixa resíduos: (R1) uma falha A MEIO do ramo fazia o retry
// re-estender as licenças já gravadas, porque a linha Purchase só
// nasce no fim; (R2) a escrita da Purchase era fail-soft — se ela
// falhasse em silêncio, a guarda nunca existia e a re-entrega somava;
// (R3) a guarda (ler-depois-escrever) não é atómica contra entregas
// concorrentes do mesmo evento.
//
// Desenho: ANTES de qualquer ramo correr, o evento é reclamado na
// tabela StripeWebhookEvent (stripeEventId @unique). Criar a linha é
// a operação atómica — só uma entrega ganha. Estados:
//   processing → a entrega dona está a processar (ou morreu a meio:
//                passado o prazo de STALE, outra entrega reclama);
//   done       → processado; qualquer re-entrega é duplicado (200);
//   failed     → a entrega falhou e libertou a reclamação; o retry
//                do Stripe reclama e processa do início, uma só vez.
// Falhar FECHADO: um erro inesperado ao reclamar propaga-se — a rota
// responde 500 sem conceder nada e o Stripe tenta outra vez.
//
// Este ficheiro só importa TIPOS do Prisma (import type), para poder
// ser transpilado sozinho pelos testes da casa
// (scripts/test-webhook-idempotency.mjs), como lib/purchaseRules.
import type { PrismaClient } from '@prisma/client';

/** Um claim "processing" mais velho que isto é considerado abandonado
 *  (a entrega morreu sem completar nem libertar) e pode ser reclamado
 *  por uma re-entrega. */
export const WEBHOOK_CLAIM_STALE_MS = 15 * 60 * 1000;

export type ClaimDecision = 'process' | 'duplicate' | 'reclaim';

/**
 * Decisão PURA sobre o que fazer com uma entrega, dada a linha
 * existente (ou a sua ausência) e o relógio:
 *   sem linha            → process (criar o claim)
 *   done                 → duplicate (já processado: responder 200)
 *   failed               → reclaim (o retry processa do início)
 *   processing fresco    → duplicate (a entrega dona ainda trabalha)
 *   processing envelhecido (> STALE) → reclaim (dona morreu a meio)
 */
export function claimDecision(
  existing: { status: string; claimedAtMs: number } | null,
  nowMs: number,
): ClaimDecision {
  if (!existing) return 'process';
  if (existing.status === 'done') return 'duplicate';
  if (existing.status === 'failed') return 'reclaim';
  // 'processing' (ou qualquer estado inesperado: trata-se como
  // processing — fresco bloqueia, envelhecido liberta).
  return nowMs - existing.claimedAtMs <= WEBHOOK_CLAIM_STALE_MS ? 'duplicate' : 'reclaim';
}

type ClaimDb = Pick<PrismaClient, 'stripeWebhookEvent'>;

function isUniqueViolation(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    (err as { code?: unknown }).code === 'P2002'
  );
}

/**
 * Reclama o evento para ESTA entrega. Devolve { claimed: true } se
 * esta entrega é a dona (deve processar e, no fim, completar ou
 * libertar o claim) e { claimed: false } se é duplicado (responder
 * 200 sem tocar em nada). Qualquer erro que não seja o conflito de
 * unicidade esperado PROPAGA (fail-closed: sem claim, sem concessão;
 * a rota responde 500 e o Stripe tenta outra vez).
 */
export async function claimWebhookEvent(
  db: ClaimDb,
  eventId: string,
  type: string,
  nowMs: number,
): Promise<{ claimed: boolean }> {
  try {
    await db.stripeWebhookEvent.create({
      data: {
        stripeEventId: eventId,
        type,
        status: 'processing',
        claimedAt: new Date(nowMs),
      },
    });
    return { claimed: true };
  } catch (err) {
    if (!isUniqueViolation(err)) throw err;
  }

  // A linha já existe: a decisão depende do estado gravado.
  const row = await db.stripeWebhookEvent.findUnique({
    where: { stripeEventId: eventId },
  });
  if (!row) {
    // Conflito de unicidade sem linha visível (apagada entre as duas
    // operações?): não é duplicado provado — fail-closed.
    throw new Error(`webhook claim: unique conflict but no row for event ${eventId}`);
  }
  const decision = claimDecision(
    { status: row.status, claimedAtMs: row.claimedAt.getTime() },
    nowMs,
  );
  if (decision === 'duplicate') return { claimed: false };

  // 'reclaim' ('process' é impossível aqui: a linha existe). A tomada
  // é CONDICIONAL ao estado exacto que a decisão leu — se outra
  // entrega reclamou entretanto, o updateMany casa 0 linhas e ESTA
  // entrega é o duplicado (fecha o R3: corrida entre reclaims).
  const taken = await db.stripeWebhookEvent.updateMany({
    where: {
      stripeEventId: eventId,
      status: row.status,
      claimedAt: row.claimedAt,
    },
    data: { status: 'processing', type, claimedAt: new Date(nowMs), completedAt: null },
  });
  return { claimed: taken.count === 1 };
}

/**
 * Marca o claim como concluído. Engole os próprios erros (com log):
 * se a conclusão falhar, a linha fica "processing", envelhece em
 * WEBHOOK_CLAIM_STALE_MS e uma re-entrega reclama e reprocessa — os
 * ramos são idempotentes, por isso reprocessar é seguro.
 */
export async function completeWebhookEventClaim(db: ClaimDb, eventId: string): Promise<void> {
  try {
    await db.stripeWebhookEvent.update({
      where: { stripeEventId: eventId },
      data: { status: 'done', completedAt: new Date() },
    });
  } catch (err) {
    console.error('[webhook-claim] completion failed (claim will go stale):', eventId, err);
  }
}

/**
 * Liberta o claim após uma falha de processamento, para o retry do
 * Stripe poder reclamar de imediato. Engole os próprios erros (com
 * log): sem libertação, a reclamação resolve-se pelo envelhecimento.
 */
export async function releaseWebhookEventClaim(db: ClaimDb, eventId: string): Promise<void> {
  try {
    await db.stripeWebhookEvent.update({
      where: { stripeEventId: eventId },
      data: { status: 'failed' },
    });
  } catch (err) {
    console.error('[webhook-claim] release failed (claim will go stale):', eventId, err);
  }
}
