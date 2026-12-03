// src/lib/refundPolicy.ts
//
// Missão 4 · F4 — política PURA de revogação por reembolso Stripe.
// Sem imports e sem acesso a banco de propósito: o webhook
// (api/stripe/webhook) busca as linhas e aplica as decisões daqui, e
// scripts/test-refund-policy.mjs exercita estas funções com dados
// fabricados. A régua (decisão registada na Missão 4):
//
//   - Reembolso TOTAL de uma compra → revoga/expira os
//     LicenseEntitlement NASCIDOS dessa compra.
//   - Reembolso PARCIAL → NÃO revoga nada; só regista (a compra fica
//     marcada 'refunded' no histórico, como já acontecia).
//   - Idempotência: reprocessar o mesmo evento é um no-op — a decisão
//     só casa linhas AINDA premium com a assinatura da compra
//     (planType + expiresAt); depois da revogação a linha está basic
//     e já não casa.
//   - F17 (decisão do dono, fora de âmbito): se OUTRA compra activa do
//     mesmo utilizador cobre a mesma licença, a licença NÃO é
//     rebaixada — o schema tem uma linha por (utilizador, licença) e
//     não distingue a origem do premium; quem protege é a outra
//     compra, não esta.

export type RefundKind = 'none' | 'partial' | 'full';

/**
 * Classifica o reembolso a partir do objecto Charge do Stripe.
 * `amount`/`amount_refunded` vêm em cêntimos; o booleano `refunded`
 * do Charge ("totalmente reembolsado") é o fallback quando os
 * montantes não vêm legíveis no evento.
 */
export function classifyRefund(charge: {
  amount?: unknown;
  amountRefunded?: unknown;
  refundedFlag?: unknown;
}): RefundKind {
  const refunded = Number(charge.amountRefunded);
  if (!Number.isFinite(refunded) || refunded <= 0) return 'none';
  const amount = Number(charge.amount);
  if (Number.isFinite(amount) && amount > 0) {
    return refunded >= amount ? 'full' : 'partial';
  }
  return charge.refundedFlag === true ? 'full' : 'partial';
}

export type EntitlementSnapshot = {
  plan: string;
  planType: string | null;
  expiresAtMs: number | null;
  logbook: boolean;
  logbookExpiresAtMs: number | null;
};

export type PurchaseSnapshot = {
  productKey: string;
  planType: string | null;
  expiresAtMs: number | null;
};

/**
 * Esta linha de entitlement NASCEU desta compra? Casa pela assinatura
 * que o webhook grava na concessão: mesmo planType e mesmo expiresAt
 * (tolerância de 1s para arredondamentos de serialização). Linha sem
 * relógio (expiresAt null dos dois lados) casa só por planType —
 * concessões manuais/legadas têm planType null e nunca casam com uma
 * compra (planType da compra é sempre preenchido pelo checkout).
 */
export function entitlementBornOfPurchase(
  row: EntitlementSnapshot,
  purchase: PurchaseSnapshot,
): boolean {
  if (row.plan !== 'premium') return false;
  if (!purchase.planType || row.planType !== purchase.planType) return false;
  if (row.expiresAtMs === null || purchase.expiresAtMs === null) {
    return row.expiresAtMs === null && purchase.expiresAtMs === null;
  }
  return Math.abs(row.expiresAtMs - purchase.expiresAtMs) <= 1000;
}

/**
 * Decisão final por linha: revoga só se (a) a linha nasceu desta
 * compra e (b) nenhuma OUTRA compra activa do utilizador cobre a
 * mesma licença (protecção F17).
 */
export function shouldRevokeEntitlement(args: {
  row: EntitlementSnapshot;
  purchase: PurchaseSnapshot;
  protectedByOtherPurchase: boolean;
}): boolean {
  if (args.protectedByOtherPurchase) return false;
  return entitlementBornOfPurchase(args.row, args.purchase);
}

/**
 * Dados da revogação de uma linha de passe: volta a basic e limpa o
 * relógio do passe. O LOGBOOK fica ligado SÓ se o relógio próprio do
 * logbook avulso ainda estiver vivo (logbookExpiresAt no futuro) —
 * esse acesso nasceu de outra compra e não é desta que se revoga.
 */
export function revokedEntitlementUpdate(
  row: EntitlementSnapshot,
  nowMs: number,
): { plan: 'basic'; planType: null; expiresAt: null; logbook: boolean; logbookExpiresAt: Date | null } {
  const standaloneAlive =
    row.logbook && row.logbookExpiresAtMs !== null && row.logbookExpiresAtMs > nowMs;
  return {
    plan: 'basic',
    planType: null,
    expiresAt: null,
    logbook: standaloneAlive,
    logbookExpiresAt: standaloneAlive ? new Date(row.logbookExpiresAtMs as number) : null,
  };
}

/**
 * Compra avulsa de logbook (productKey 'logbook', assinatura anual):
 * o reembolso total desliga o logbook das linhas cujo relógio próprio
 * é o DESTA compra. Linhas premium mantêm o logbook pelo passe (não
 * se toca). Outra compra avulsa activa protege (F17, mesma régua).
 */
export function shouldRevokeStandaloneLogbook(args: {
  row: EntitlementSnapshot;
  purchase: PurchaseSnapshot;
  protectedByOtherPurchase: boolean;
}): boolean {
  if (args.protectedByOtherPurchase) return false;
  if (!args.row.logbook || args.row.plan === 'premium') return false;
  if (args.row.logbookExpiresAtMs === null) return false;
  if (args.purchase.expiresAtMs === null) return false;
  return Math.abs(args.row.logbookExpiresAtMs - args.purchase.expiresAtMs) <= 1000;
}
