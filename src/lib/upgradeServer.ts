// src/lib/upgradeServer.ts
//
// F17 (decisão + emenda do dono, 3/dez/2026) — lado do SERVIDOR do
// upgrade mensal → passe de 12 meses. As DECISÕES puras vivem em
// lib/purchaseRules.ts; aqui só se BUSCA a verdade (linhas de
// entitlement, subscrições reais do Stripe, factura do período) e se
// calcula a conta com ela. Nada aqui confia em valores do cliente.
//
// Fontes das subscrições mensais a cancelar (por esta ordem, com
// deduplicação por id):
//   1. Compras gravadas (Purchase.stripeSubscriptionId, mensal activa);
//   2. Subscrições vivas do customer do Stripe (BillingProfile),
//      casadas pelo metadata (userId + planType 'monthly').
// As duas leituras são defensivas (try/catch): as tabelas WS2 podem
// ainda não existir em produção e a sua ausência nunca pode partir
// uma compra — degrada para "sem subscrições encontradas", e o
// webhook volta a tentar resolver no momento da activação.

import { prisma } from '@/lib/prisma';
import { hasActiveLogbook } from '@/lib/planEntitlements';
import {
  activeCoverage,
  computeExtendedExpiryMs,
  computeUpgradeDiscount,
  evaluatePurchase,
  grantTargetsFor,
  passDurationMonths,
  selectMonthlyCancellations,
  type EntitlementRowSnapshot,
  type PurchaseDecision,
  type SubscriptionSnapshot,
} from '@/lib/purchaseRules';

export type UpgradeSubscription = {
  id: string;
  licence: string | null;
  periodStartMs: number | null;
  periodEndMs: number | null;
  /** Valor efectivamente pago neste período (factura mais recente). */
  amountPaidCents: number;
  currency: string;
  discountCents: number;
};

export type UpgradeResolution = {
  decision: PurchaseDecision;
  subscriptions: UpgradeSubscription[];
  /** Soma dos descontos individuais (cada um já limitado ao pago). */
  discountCents: number;
  /** Soma dos valores pagos nos períodos correntes das subscrições. */
  monthlyPaidCents: number;
  currency: string;
};

export async function loadEntitlementSnapshots(
  userId: string,
  targets: string[],
): Promise<EntitlementRowSnapshot[]> {
  const rows = await prisma.licenseEntitlement.findMany({
    where: { userId, licenseId: { in: targets } },
    select: { licenseId: true, plan: true, planType: true, expiresAt: true },
  });
  return rows.map((r) => ({
    licenseId: r.licenseId,
    plan: r.plan,
    planType: r.planType ?? null,
    expiresAtMs: r.expiresAt ? r.expiresAt.getTime() : null,
  }));
}

// current_period_*: nas APIs novas do Stripe moram no item da
// subscrição; nas antigas, na própria subscrição. Aceita os dois
// (mesmo padrão do webhook).
function periodMs(sub: any, key: 'current_period_start' | 'current_period_end'): number | null {
  const sec = sub?.[key] ?? sub?.items?.data?.[0]?.[key];
  return typeof sec === 'number' && Number.isFinite(sec) ? sec * 1000 : null;
}

async function subscriptionAmountPaid(stripe: any, sub: any): Promise<{ cents: number; currency: string }> {
  // Verdade do período: a factura mais recente da subscrição.
  const invoiceId = typeof sub?.latest_invoice === 'string' ? sub.latest_invoice : sub?.latest_invoice?.id;
  if (invoiceId) {
    try {
      const inv: any = await stripe.invoices.retrieve(invoiceId);
      const paid = Number(inv?.amount_paid);
      if (Number.isFinite(paid) && paid >= 0) {
        return { cents: paid, currency: typeof inv?.currency === 'string' ? inv.currency : 'cad' };
      }
    } catch { /* cai para o preço do item */ }
  }
  const item = sub?.items?.data?.[0];
  const unit = Number(item?.price?.unit_amount);
  const qty = Number(item?.quantity ?? 1);
  if (Number.isFinite(unit) && unit >= 0) {
    return {
      cents: unit * (Number.isFinite(qty) && qty > 0 ? qty : 1),
      currency: typeof item?.price?.currency === 'string' ? item.price.currency : 'cad',
    };
  }
  return { cents: 0, currency: 'cad' };
}

async function candidateSubscriptionIds(stripe: any, userId: string): Promise<string[]> {
  const ids = new Set<string>();
  try {
    const purchases = await prisma.purchase.findMany({
      where: { userId, planType: 'monthly', status: 'active', NOT: { stripeSubscriptionId: null } },
      select: { stripeSubscriptionId: true },
    });
    for (const p of purchases) if (p.stripeSubscriptionId) ids.add(p.stripeSubscriptionId);
  } catch { /* tabela WS2 ausente = comportamento de hoje */ }
  try {
    const profile = await prisma.billingProfile.findUnique({ where: { userId } });
    if (profile?.stripeCustomerId) {
      const list = await stripe.subscriptions.list({
        customer: profile.stripeCustomerId,
        status: 'active',
        limit: 100,
      });
      for (const sub of list?.data ?? []) {
        if (sub?.metadata?.userId === userId && sub?.metadata?.planType === 'monthly') {
          ids.add(sub.id);
        }
      }
    }
  } catch { /* sem perfil/Stripe legível: fica o que houver */ }
  return [...ids];
}

/**
 * Resolve o estado F17 de uma compra: decisão pura + (se upgrade) as
 * subscrições mensais reais a cancelar e o desconto de cada uma,
 * calculado do período verdadeiro da subscrição.
 */
export async function resolveUpgrade(
  stripe: any,
  userId: string,
  product: string,
  plan: 'one-time' | 'monthly',
): Promise<UpgradeResolution> {
  const nowMs = Date.now();
  const targets = grantTargetsFor(product);
  // 'english' e 'math' entram sempre: a guarda de overlap dos
  // bundles precisa de ver as linhas mensais de inglês/matemática
  // mesmo comprando só M/bundle (é a linha mensal de 'math' que
  // distingue o math-bundle do english-bundle).
  const rows = await loadEntitlementSnapshots(userId, [...targets, 'english', 'math']);
  const decision = evaluatePurchase({ rows, product, plan, nowMs });
  const empty: UpgradeResolution = {
    decision,
    subscriptions: [],
    discountCents: 0,
    monthlyPaidCents: 0,
    currency: 'cad',
  };
  if (decision.kind !== 'upgrade') return empty;

  const ids = await candidateSubscriptionIds(stripe, userId);
  const detailed: UpgradeSubscription[] = [];
  const snapshots: SubscriptionSnapshot[] = [];
  const byId = new Map<string, any>();
  for (const id of ids) {
    try {
      const sub: any = await stripe.subscriptions.retrieve(id);
      if (!sub || sub.metadata?.userId !== userId) continue;
      byId.set(id, sub);
      snapshots.push({
        id,
        status: String(sub.status ?? ''),
        licence: typeof sub.metadata?.licence === 'string' ? sub.metadata.licence : null,
        planType: typeof sub.metadata?.planType === 'string' ? sub.metadata.planType : null,
      });
    } catch { /* subscrição ilegível: não é candidata */ }
  }

  const selected = selectMonthlyCancellations(snapshots, product);
  let discountCents = 0;
  let monthlyPaidCents = 0;
  let currency = 'cad';
  for (const id of selected) {
    const sub = byId.get(id);
    const periodStartMs = periodMs(sub, 'current_period_start');
    const periodEndMs = periodMs(sub, 'current_period_end');
    const { cents, currency: cur } = await subscriptionAmountPaid(stripe, sub);
    const discount =
      periodStartMs !== null && periodEndMs !== null
        ? computeUpgradeDiscount({ amountPaidCents: cents, periodStartMs, periodEndMs, nowMs })
        : 0;
    currency = cur;
    discountCents += discount;
    monthlyPaidCents += cents;
    detailed.push({
      id,
      licence: typeof sub?.metadata?.licence === 'string' ? sub.metadata.licence : null,
      periodStartMs,
      periodEndMs,
      amountPaidCents: cents,
      currency: cur,
      discountCents: discount,
    });
  }

  // Rede de segurança: se as linhas dizem "mensal activo" mas nenhuma
  // subscrição foi encontrada (ex.: tabelas WS2 ainda ausentes), o
  // desconto é 0 e o cancelamento resolve-se no webhook por metadata —
  // nunca se inventa valor nem subscrição.
  return { decision, subscriptions: detailed, discountCents, monthlyPaidCents, currency };
}

/**
 * Cancela as subscrições mensais que o upgrade substitui. Chamado
 * pelo webhook quando o passe de 12 meses ACTIVA. NÃO depende das
 * linhas de entitlement (nesse momento já foram reescritas pela
 * concessão): selecciona só por metadata das subscrições reais
 * (userId + planType 'monthly' + sobreposição de alvos), com os ids
 * gravados no metadata do checkout como candidatos extra.
 * Idempotente: subscrição já cancelada/inexistente é tratada como
 * feita; remarcar as compras como 'cancelled' é no-op na repetição.
 * Devolve os ids efectivamente cancelados nesta chamada.
 */
export async function cancelMonthlyForUpgrade(
  stripe: any,
  userId: string,
  product: string,
  extraIds: string[] = [],
): Promise<string[]> {
  const ids = new Set<string>(extraIds.filter(Boolean));
  for (const id of await candidateSubscriptionIds(stripe, userId)) ids.add(id);

  const snapshots: SubscriptionSnapshot[] = [];
  for (const id of ids) {
    try {
      const sub: any = await stripe.subscriptions.retrieve(id);
      if (!sub || sub.metadata?.userId !== userId) continue;
      snapshots.push({
        id,
        status: String(sub.status ?? ''),
        licence: typeof sub.metadata?.licence === 'string' ? sub.metadata.licence : null,
        planType: typeof sub.metadata?.planType === 'string' ? sub.metadata.planType : null,
      });
    } catch { /* ilegível: não é candidata */ }
  }

  const selected = selectMonthlyCancellations(snapshots, product);
  const cancelled: string[] = [];
  for (const id of selected) {
    try {
      await stripe.subscriptions.cancel(id);
      cancelled.push(id);
    } catch (e: any) {
      // Já cancelada/inexistente = objectivo cumprido (idempotência).
      const code = String(e?.code ?? e?.message ?? '');
      if (!/no such subscription|already canceled|cancelled/i.test(code)) {
        console.error(`[f17] failed to cancel monthly subscription ${id}:`, e?.message ?? e);
        continue;
      }
      cancelled.push(id);
    }
    // Registo no histórico: a compra mensal desta subscrição fica
    // 'cancelled' (o evento customer.subscription.deleted também o
    // faria — isto só antecipa e é no-op se ele chegar primeiro).
    try {
      await prisma.purchase.updateMany({
        where: { stripeSubscriptionId: id, status: 'active' },
        data: { status: 'cancelled' },
      });
    } catch { /* tabela WS2 ausente = comportamento de hoje */ }
  }
  return cancelled;
}

export type RenewalItem = {
  licence: string;
  /** Fim actual do passe activo dessa licença. */
  currentEndMs: number;
  /** Novo fim se a compra se concluir: max(fim actual, agora) + duração. */
  newEndMs: number;
};

export type RenewalResolution = {
  isRenewal: boolean;
  months: number;
  items: RenewalItem[];
};

/**
 * RENOVAÇÃO SOMA TEMPO, COM AVISO (correcção do dono, 3/dez/2026,
 * 16:00): as datas do aviso da revisão de compra, calculadas AQUI
 * das linhas reais — o passe está activo até <fim actual>; a compra
 * soma a duração; o novo fim será <novo fim>. A projecção usa a
 * MESMA função pura da concessão no webhook
 * (computeExtendedExpiryMs), com os MESMOS inputs (incl. planType),
 * para o aviso nunca divergir do que a concessão vai gravar. Só
 * entram licenças com PASSE ÚNICO activo (origem 'renew'): as que
 * vivem de mensal são alvos de UPGRADE — tratadas pelo painel do
 * desconto, e a concessão delas começa na compra, sem data de
 * extensão para anunciar (correcção do dono, 3/dez/2026, ~16:30).
 * Licenças premium sem relógio (expiresAt null) não têm data para
 * mostrar e ficam fora do aviso.
 */
export async function resolveRenewal(
  userId: string,
  product: string,
): Promise<RenewalResolution> {
  const nowMs = Date.now();
  const months = passDurationMonths(product);
  const targets = grantTargetsFor(product);
  const rows = await loadEntitlementSnapshots(userId, targets);
  const cov = activeCoverage(rows, targets, nowMs);
  const items: RenewalItem[] = [];
  for (const licence of cov.oneTimeTargets) {
    const row = rows.find((r) => r.licenseId === licence);
    if (!row || row.expiresAtMs === null) continue;
    const newEndMs = computeExtendedExpiryMs(
      { plan: row.plan, planType: row.planType, expiresAtMs: row.expiresAtMs },
      nowMs,
      months,
    );
    if (newEndMs === null) continue;
    items.push({ licence, currentEndMs: row.expiresAtMs, newEndMs });
  }
  return { isRenewal: items.length > 0, months, items };
}

/**
 * Guarda anti-duplicado do logbook avulso (09-SEX-01, 18/dez/2026 —
 * decisão do proprietário: lacuna, guarda no servidor). O logbook
 * ficava fora das guardas F17 (não tem as duas formas mensal/único),
 * mas isso deixava a segunda compra aberta: quem já tinha a
 * assinatura anual activa — ou o logbook incluído num passe vigente
 * — podia comprar outra vez e ficar com uma segunda subscrição pelo
 * mesmo acesso. Aqui busca-se a verdade (TODAS as linhas de
 * entitlement do utilizador, porque o logbook pode viver em
 * qualquer uma) e aplica-se a régua pura hasActiveLogbook. Acesso
 * vencido não conta: comprar depois de expirar é renovação legítima.
 */
export async function resolveLogbookAlreadyActive(
  userId: string,
): Promise<boolean> {
  const rows = await prisma.licenseEntitlement.findMany({
    where: { userId },
    select: { plan: true, logbook: true, expiresAt: true, logbookExpiresAt: true },
  });
  return hasActiveLogbook(rows);
}

export { activeCoverage, grantTargetsFor };
