// src/lib/disputePolicy.ts
//
// Política de disputas / chargebacks — aprovada pelo dono em
// 4/dez/2026 (desenho completo em
// compass-qualidade/politica-disputas-chargebacks-rascunho.md).
// Funções PURAS, como lib/refundPolicy.ts: o webhook
// (api/stripe/webhook) busca as linhas e aplica as decisões daqui, e
// scripts/test-dispute-policy.mjs exercita estas funções com dados
// fabricados. A máquina de estados:
//
//   charge.dispute.created → SUSPENDE o passe (fotografia do acesso
//     guardada em Dispute.snapshot; o aluno fica no free tier; dados,
//     logbook e progresso NUNCA são apagados)
//   charge.dispute.closed = won → RESTAURA a fotografia e ESTENDE a
//     vigência pelos dias de suspensão (decisão D2 do dono: o aluno
//     pagou esse tempo; o relógio anda para a frente)
//   charge.dispute.closed = lost → REVOGA como um reembolso total
//     (a mesma régua de lib/refundPolicy) + cancela a assinatura
//
// Idempotência: reprocessar o mesmo evento é no-op — a suspensão só
// casa linhas AINDA nascidas da compra disputada, a restauração só
// toca linhas que a suspensão deixou em basic, e o fecho só age sobre
// uma disputa ainda 'open'.
// Protecção F17 (a mesma do ramo de reembolso): outra compra ACTIVA e
// vigente do mesmo utilizador que cubra a mesma licença impede a
// suspensão/revogação dela.

import {
  revokedEntitlementUpdate,
  shouldRevokeEntitlement,
  type EntitlementSnapshot,
  type PurchaseSnapshot,
} from './refundPolicy';

export type { EntitlementSnapshot, PurchaseSnapshot };

/** Uma linha da fotografia: o entitlement tal como estava ANTES da
 *  suspensão, identificado pela licença. É o que `Dispute.snapshot`
 *  guarda (serializado por serializeSnapshot). */
export type DisputeEntitlementEntry = EntitlementSnapshot & { licenseId: string };

function msToIso(ms: number | null): string | null {
  return ms === null ? null : new Date(ms).toISOString();
}

function isoToMs(v: unknown): number | null {
  if (typeof v !== 'string' || !v) return null;
  const ms = Date.parse(v);
  return Number.isFinite(ms) ? ms : null;
}

/**
 * Serializa a fotografia no formato do desenho (secção 5):
 * [{licenseId, plan, planType, expiresAt, logbook, logbookExpiresAt}]
 * com as datas em ISO (o campo Dispute.snapshot é TEXT/JSON).
 */
export function serializeSnapshot(entries: DisputeEntitlementEntry[]): string {
  return JSON.stringify(
    entries.map((e) => ({
      licenseId: e.licenseId,
      plan: e.plan,
      planType: e.planType,
      expiresAt: msToIso(e.expiresAtMs),
      logbook: e.logbook,
      logbookExpiresAt: msToIso(e.logbookExpiresAtMs),
    })),
  );
}

/** Parse defensivo da fotografia: qualquer desvio → a entrada é
 *  descartada (nunca inventa acesso). Nunca lança. */
export function parseSnapshot(json: string | null | undefined): DisputeEntitlementEntry[] {
  if (!json) return [];
  try {
    const v = JSON.parse(json);
    if (!Array.isArray(v)) return [];
    const out: DisputeEntitlementEntry[] = [];
    for (const raw of v) {
      if (!raw || typeof raw !== 'object') continue;
      const e = raw as Record<string, unknown>;
      if (typeof e.licenseId !== 'string' || !e.licenseId) continue;
      if (e.plan !== 'basic' && e.plan !== 'premium') continue;
      out.push({
        licenseId: e.licenseId,
        plan: e.plan,
        planType: typeof e.planType === 'string' ? e.planType : null,
        expiresAtMs: isoToMs(e.expiresAt),
        logbook: e.logbook === true,
        logbookExpiresAtMs: isoToMs(e.logbookExpiresAt),
      });
    }
    return out;
  } catch {
    return [];
  }
}

/**
 * Suspender = a MESMA decisão de revogar do reembolso total (a linha
 * nasceu desta compra e nenhuma outra compra activa a protege) —
 * a diferença é o que acontece depois: a suspensão guarda a
 * fotografia e é reversível; a revogação, não.
 */
export const shouldSuspendEntitlement = shouldRevokeEntitlement;

/**
 * Dados da suspensão de uma linha de passe: volta a basic e limpa o
 * relógio do passe — exactamente o estado da revogação
 * (revokedEntitlementUpdate). O logbook avulso com relógio próprio
 * vivo SOBREVIVE à suspensão do passe (esse acesso é de outra
 * compra); o resto volta exactamente pela fotografia na restauração.
 */
export const suspendedEntitlementUpdate = revokedEntitlementUpdate;

/** Duração da suspensão em ms (nunca negativa) — é o que a decisão
 *  D2 soma de volta à vigência na restauração. */
export function suspensionExtensionMs(suspendedAtMs: number, resolvedAtMs: number): number {
  if (!Number.isFinite(suspendedAtMs) || !Number.isFinite(resolvedAtMs)) return 0;
  return Math.max(0, resolvedAtMs - suspendedAtMs);
}

export type RestoredEntitlementUpdate = {
  plan: 'premium' | 'basic';
  planType: string | null;
  expiresAt: Date | null;
  logbook: boolean;
  logbookExpiresAt: Date | null;
};

/**
 * Dados da RESTAURAÇÃO de uma linha a partir da fotografia — ou null
 * quando a linha já não é da casa restaurar:
 *
 * - Entrada de PASSE (plan premium na fotografia): só restaura se a
 *   linha estiver basic agora (foi a suspensão que a deixou assim).
 *   Se entretanto nasceu um premium novo (o aluno comprou outro
 *   passe durante a suspensão), a linha é DESSE passe — não se toca.
 *   O expiresAt restaurado = fim original + duração da suspensão
 *   (D2). O relógio do logbook avulso, quando existia, NÃO foi
 *   suspenso (sobreviveu à suspensão) — volta SEM extensão.
 * - Entrada de LOGBOOK AVULSO (linha basic com logbook na
 *   fotografia): o relógio próprio FOI suspenso (desligado), por
 *   isso volta COM extensão. Se o logbook já estiver ligado outra
 *   vez (compra nova durante a suspensão), não se toca.
 */
export function restoredEntitlementUpdate(
  entry: DisputeEntitlementEntry,
  current: EntitlementSnapshot,
  extensionMs: number,
): RestoredEntitlementUpdate | null {
  if (entry.plan === 'premium') {
    if (current.plan === 'premium') return null; // passe novo manda na linha
    return {
      plan: 'premium',
      planType: entry.planType,
      expiresAt:
        entry.expiresAtMs !== null ? new Date(entry.expiresAtMs + extensionMs) : null,
      logbook: entry.logbook || current.logbook,
      logbookExpiresAt:
        entry.logbookExpiresAtMs !== null
          ? new Date(entry.logbookExpiresAtMs)
          : current.logbookExpiresAtMs !== null
            ? new Date(current.logbookExpiresAtMs)
            : null,
    };
  }
  if (entry.logbook) {
    if (current.logbook) return null; // logbook novo manda na linha
    return {
      plan: 'basic',
      planType: current.planType,
      expiresAt: current.expiresAtMs !== null ? new Date(current.expiresAtMs) : null,
      logbook: true,
      logbookExpiresAt:
        entry.logbookExpiresAtMs !== null
          ? new Date(entry.logbookExpiresAtMs + extensionMs)
          : null,
    };
  }
  return null;
}

/** Acção do fecho de uma disputa: só uma disputa ainda 'open' pode
 *  transitar; reprocessar o fecho (ou fechar duas vezes) é no-op. */
export type DisputeCloseAction = 'restore' | 'revoke' | 'noop';

export function disputeCloseAction(
  existingStatus: string,
  closedStatus: unknown,
): DisputeCloseAction {
  if (existingStatus !== 'open') return 'noop';
  if (closedStatus === 'won') return 'restore';
  if (closedStatus === 'lost') return 'revoke';
  return 'noop';
}

/** Transições de Purchase.status (a linha nunca é apagada — só muda
 *  de estado; estados alheios à disputa ficam intocados). */
export function purchaseStatusOnDisputeOpened(current: string): string {
  return current === 'active' ? 'disputed' : current;
}

export function purchaseStatusOnDisputeWon(current: string): string {
  return current === 'disputed' ? 'active' : current;
}

export function purchaseStatusOnDisputeLost(current: string): string {
  return current === 'disputed' || current === 'active' ? 'chargeback_lost' : current;
}
