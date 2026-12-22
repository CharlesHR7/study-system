import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getStripe, ALL_LICENCES, ALL_EASA_LICENCES } from '@/lib/stripe';
import {
  classifyRefund,
  revokedEntitlementUpdate,
  shouldRevokeEntitlement,
  shouldRevokeStandaloneLogbook,
} from '@/lib/refundPolicy';
import { computeExtendedExpiryMs, grantTargetsFor, passDurationMonths } from '@/lib/purchaseRules';
import {
  claimWebhookEvent,
  completeWebhookEventClaim,
  releaseWebhookEventClaim,
} from '@/lib/webhookEventClaim';
import { cancelMonthlyForUpgrade } from '@/lib/upgradeServer';
import {
  disputeCloseAction,
  parseSnapshot,
  purchaseStatusOnDisputeLost,
  purchaseStatusOnDisputeOpened,
  purchaseStatusOnDisputeWon,
  restoredEntitlementUpdate,
  serializeSnapshot,
  shouldSuspendEntitlement,
  suspendedEntitlementUpdate,
  suspensionExtensionMs,
  type DisputeEntitlementEntry,
} from '@/lib/disputePolicy';
import {
  DISPUTE_LOST_KIND,
  DISPUTE_OPENED_KIND,
  DISPUTE_WON_KIND,
  notifyDispute,
} from '@/lib/notifications';
import { notifyOwnerOfPurchase } from '@/lib/purchaseNotify';

// Alvos de concessão de um produto de checkout (lib/purchaseRules.ts,
// partilhado com as guardas F17 do checkout): o pacote AME libera as
// 5 licenças; o pacote A&P (FAA One) libera as 3 provas; o pacote MMA
// (ANAC One) libera os 4 módulos; o pacote EASA (fiação comercial,
// 12/dez/2026) libera as 4 trilhas Part-66. No ANAC, cada habilitação
// inclui o módulo Básico (pré-requisito das três), então a compra
// dela concede [a habilitação, o Básico]; o Básico avulso concede só
// ele.
const grantTargets = grantTargetsFor;

// Webhook do Stripe: pagamento confirmado -> libera a licença (plano premium + logbook).
//
// Desde 29/nov/2026 a concessão grava o relógio da compra na linha
// LicenseEntitlement: planType ("one-time" | "monthly"), expiresAt
// (passe único = compra + 12 meses; mensal = fim do período vigente da
// assinatura), amountCents/currency da sessão. O logbook avulso
// (assinatura anual) grava o próprio relógio em logbookExpiresAt.
// Linhas sem esses campos (basic/legadas) = sem expiração registrada.

// current_period_end: nas APIs novas do Stripe ele mora no item da
// assinatura; nas antigas, na própria assinatura. Aceita os dois.
function subscriptionPeriodEnd(sub: any): Date | null {
  const sec = sub?.current_period_end ?? sub?.items?.data?.[0]?.current_period_end;
  return typeof sec === 'number' && Number.isFinite(sec) ? new Date(sec * 1000) : null;
}

async function retrievePeriodEnd(stripe: any, subscriptionId: unknown): Promise<Date | null> {
  if (typeof subscriptionId !== 'string' || !subscriptionId) return null;
  try {
    const sub = await stripe.subscriptions.retrieve(subscriptionId);
    return subscriptionPeriodEnd(sub);
  } catch {
    return null;
  }
}

// ─── Disputas bancárias (chargebacks) — política do dono, 4/dez/2026 ──
// Desenho: compass-qualidade/politica-disputas-chargebacks-rascunho.md;
// decisões puras em lib/disputePolicy.ts (testadas por
// scripts/test-dispute-policy.mjs). Abrir a disputa SUSPENDE o passe
// (fotografia em Dispute.snapshot); fechar em "won" restaura +
// estende pelos dias suspensos; fechar em "lost" revoga como um
// reembolso total + cancela a assinatura. A leitura/registo é
// fail-safe (a tabela Dispute pode ainda não existir em produção —
// o SQL é passo manual do dono no Neon); desde o HIGH-3
// (7/dez/2026), aplicar a suspensão e fechar a disputa PROPAGAM
// falhas pro POST — o claim do evento é libertado e o retry do
// Stripe completa o trabalho, em vez de a falha ser engolida com a
// disputa aberta e o passe activo. Os 4 eventos antigos nunca são
// afectados.
// NOTA: o endpoint do webhook no dashboard do Stripe precisa ter os
// eventos charge.dispute.created / .updated / .closed habilitados
// pra estes ramos dispararem (passo do dono no dashboard).

type PurchaseRow = {
  id: string;
  userId: string;
  productKey: string;
  planType: string | null;
  expiresAt: Date | null;
  status: string;
  stripeSubscriptionId: string | null;
};

function disputeEntryOf(row: {
  licenseId: string;
  plan: string;
  planType: string | null;
  expiresAt: Date | null;
  logbook: boolean;
  logbookExpiresAt: Date | null;
}): DisputeEntitlementEntry {
  return {
    licenseId: row.licenseId,
    plan: row.plan,
    planType: row.planType ?? null,
    expiresAtMs: row.expiresAt ? row.expiresAt.getTime() : null,
    logbook: row.logbook,
    logbookExpiresAtMs: row.logbookExpiresAt ? row.logbookExpiresAt.getTime() : null,
  };
}

/** Protecção F17 partilhada com o ramo de reembolso: licenças que
 *  OUTRA compra activa e vigente do mesmo utilizador cobre, e se há
 *  outra compra avulsa de logbook activa. */
async function disputeProtectionFor(userId: string, exceptPurchaseId: string) {
  const now = new Date();
  const others = await prisma.purchase.findMany({
    where: { userId, status: 'active', NOT: { id: exceptPurchaseId } },
    select: { productKey: true, expiresAt: true },
  });
  const protectedLicences = new Set<string>();
  let otherStandaloneLogbook = false;
  for (const o of others) {
    if (o.expiresAt && o.expiresAt.getTime() <= now.getTime()) continue;
    if (o.productKey === 'logbook') otherStandaloneLogbook = true;
    for (const t of grantTargets(o.productKey)) protectedLicences.add(t);
  }
  return { protectedLicences, otherStandaloneLogbook };
}

/**
 * PLANO de rebaixamento de uma compra (só leituras): as linhas que
 * nasceram desta compra e nenhuma outra compra activa protege — é a
 * fotografia a guardar na suspensão e o alvo da revogação na derrota.
 * A decisão por linha é a de lib/disputePolicy/lib/refundPolicy.
 */
async function planDowngradeForPurchase(purchase: PurchaseRow): Promise<DisputeEntitlementEntry[]> {
  const purchaseSnap = {
    productKey: purchase.productKey,
    planType: purchase.planType,
    expiresAtMs: purchase.expiresAt ? purchase.expiresAt.getTime() : null,
  };
  const { protectedLicences, otherStandaloneLogbook } = await disputeProtectionFor(
    purchase.userId,
    purchase.id,
  );
  const entries: DisputeEntitlementEntry[] = [];
  if (purchase.productKey === 'logbook') {
    const rows = await prisma.licenseEntitlement.findMany({
      where: { userId: purchase.userId },
    });
    for (const row of rows) {
      const snap = disputeEntryOf(row);
      if (
        shouldRevokeStandaloneLogbook({
          row: snap,
          purchase: purchaseSnap,
          protectedByOtherPurchase: otherStandaloneLogbook,
        })
      ) {
        entries.push(snap);
      }
    }
  } else {
    for (const licenseId of grantTargets(purchase.productKey)) {
      const row = await prisma.licenseEntitlement.findUnique({
        where: { userId_licenseId: { userId: purchase.userId, licenseId } },
      });
      if (!row) continue;
      const snap = disputeEntryOf(row);
      if (
        shouldSuspendEntitlement({
          row: snap,
          purchase: purchaseSnap,
          protectedByOtherPurchase: protectedLicences.has(licenseId),
        })
      ) {
        entries.push(snap);
      }
    }
  }
  return entries;
}

/** APLICA o rebaixamento planeado: linhas de passe → basic sem
 *  relógio (o logbook avulso com relógio próprio vivo sobrevive);
 *  linhas de logbook avulso → logbook desligado. */
async function applyDowngrade(userId: string, entries: DisputeEntitlementEntry[]): Promise<void> {
  const nowMs = Date.now();
  for (const entry of entries) {
    if (entry.plan === 'premium') {
      await prisma.licenseEntitlement.updateMany({
        where: { userId, licenseId: entry.licenseId },
        data: suspendedEntitlementUpdate(entry, nowMs),
      });
    } else if (entry.logbook) {
      await prisma.licenseEntitlement.updateMany({
        where: { userId, licenseId: entry.licenseId },
        data: { logbook: false, logbookExpiresAt: null },
      });
    }
  }
}

/** Casa a compra de um objecto Dispute do Stripe pela charge ou pelo
 *  payment_intent (o mesmo padrão do ramo charge.refunded). */
async function matchPurchaseForDispute(dispute: any): Promise<PurchaseRow | null> {
  const or: any[] = [];
  if (typeof dispute?.charge === 'string' && dispute.charge) {
    or.push({ stripeChargeId: dispute.charge });
  }
  if (typeof dispute?.payment_intent === 'string' && dispute.payment_intent) {
    or.push({ stripePaymentIntentId: dispute.payment_intent });
  }
  if (or.length === 0) return null;
  const purchase = await prisma.purchase.findFirst({ where: { OR: or } });
  return purchase as PurchaseRow | null;
}

async function setPurchaseStatus(purchase: PurchaseRow, next: string): Promise<void> {
  if (next === purchase.status) return;
  await prisma.purchase.update({ where: { id: purchase.id }, data: { status: next } });
  purchase.status = next;
}

/** Cancela a assinatura Stripe de uma compra (derrota na disputa):
 *  fail-soft — assinatura já cancelada/inexistente não é erro. */
async function cancelPurchaseSubscription(stripe: any, purchase: PurchaseRow): Promise<void> {
  if (!purchase.stripeSubscriptionId) return;
  try {
    await stripe.subscriptions.cancel(purchase.stripeSubscriptionId);
  } catch {
    /* já cancelada ou inexistente: o efeito pretendido já vale */
  }
}

/**
 * Fecho de uma disputa com linha Dispute aberta (partilhado por
 * charge.dispute.closed e por um charge.dispute.updated que já traga
 * o estado final). Idempotente: disputeCloseAction só age sobre
 * 'open'. won → restaura a fotografia + extensão D2; lost → revoga
 * (o rebaixamento planeado; sobre linhas já suspensas é no-op) +
 * cancela a assinatura.
 */
async function closeDispute(stripe: any, dispute: any, row: any): Promise<void> {
  const action = disputeCloseAction(row.status, dispute?.status);
  if (action === 'noop') return;
  const now = new Date();
  const purchase: PurchaseRow | null = row.purchaseId
    ? ((await prisma.purchase.findUnique({ where: { id: row.purchaseId } })) as PurchaseRow | null)
    : null;

  if (action === 'restore') {
    const entries = parseSnapshot(row.snapshot);
    const suspendedFrom = (row.suspendedAt ?? row.createdAt) as Date;
    const extensionMs = suspensionExtensionMs(suspendedFrom.getTime(), now.getTime());
    for (const entry of entries) {
      const current = await prisma.licenseEntitlement.findUnique({
        where: { userId_licenseId: { userId: row.userId, licenseId: entry.licenseId } },
      });
      if (!current) continue;
      const upd = restoredEntitlementUpdate(entry, disputeEntryOf(current), extensionMs);
      if (upd) {
        await prisma.licenseEntitlement.update({ where: { id: current.id }, data: upd });
      }
    }
    if (purchase) await setPurchaseStatus(purchase, purchaseStatusOnDisputeWon(purchase.status));
    await prisma.dispute.update({
      where: { id: row.id },
      data: { status: 'won', resolvedAt: now },
    });
    await notifyDispute(row.userId, DISPUTE_WON_KIND, row.stripeDisputeId);
    return;
  }

  // action === 'revoke'
  if (purchase) {
    await applyDowngrade(purchase.userId, await planDowngradeForPurchase(purchase));
    await cancelPurchaseSubscription(stripe, purchase);
    await setPurchaseStatus(purchase, purchaseStatusOnDisputeLost(purchase.status));
  }
  await prisma.dispute.update({
    where: { id: row.id },
    data: { status: 'lost', resolvedAt: now },
  });
  await notifyDispute(row.userId, DISPUTE_LOST_KIND, row.stripeDisputeId);
}

export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json({ ok: false, error: 'Webhooks are not configured yet' }, { status: 501 });
  }

  const sig = req.headers.get('stripe-signature');
  if (!sig) return NextResponse.json({ ok: false, error: 'Missing signature' }, { status: 400 });

  const rawBody = await req.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, secret);
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid signature' }, { status: 400 });
  }

  // CRIT-1 completo (Bloco 1, 4/dez/2026): registo de eventos
  // processados como porta atómica — o evento é RECLAMADO antes de
  // qualquer ramo correr (lib/webhookEventClaim.ts). Duplicado →
  // 200 sem tocar em acessos. Erro ao reclamar → 500 fail-closed
  // (nenhum ramo corre; o Stripe tenta outra vez). Sem event.id
  // utilizável, processa sem registo (fallback defensivo, como hoje).
  const eventId: string | null =
    typeof (event as any)?.id === 'string' && (event as any).id ? (event as any).id : null;
  let claimed = false;
  if (eventId) {
    try {
      const claim = await claimWebhookEvent(
        prisma,
        eventId,
        String((event as any).type ?? ''),
        Date.now(),
      );
      claimed = claim.claimed;
    } catch (err) {
      console.error('[webhook] event claim failed (fail-closed):', eventId, err);
      return NextResponse.json(
        { ok: false, error: 'Webhook processing unavailable' },
        { status: 500 },
      );
    }
    if (!claimed) {
      return NextResponse.json({ ok: true, received: true, duplicate: true });
    }
  }

  try {
    const response = await processEvent(event, stripe);
    if (claimed && eventId) await completeWebhookEventClaim(prisma, eventId);
    return response;
  } catch (err) {
    console.error('[webhook] event processing failed; claim released for retry:', eventId, err);
    if (claimed && eventId) await releaseWebhookEventClaim(prisma, eventId);
    return NextResponse.json(
      { ok: false, error: 'Webhook processing failed' },
      { status: 500 },
    );
  }
}

/**
 * Despacho dos ramos do webhook (o corpo histórico do POST). Corre
 * DEPOIS da reclamação do evento: qualquer excepção que escape de um
 * ramo sobe para o POST, que liberta a reclamação e responde 500 —
 * o retry do Stripe reprocessa do início e, com a concessão atómica
 * do ramo de checkout, exactamente uma vez. Os retornos antecipados
 * históricos (ex.: payment_status !== 'paid') são retornos normais
 * deste despacho: o evento FOI processado e a reclamação completa-se.
 */
async function processEvent(event: any, stripe: any): Promise<NextResponse> {
  if (event.type === 'checkout.session.completed') {
    const s: any = event.data.object;
    // Só concede com o pagamento efetivamente confirmado (sessões com
    // métodos assíncronos podem "completar" ainda não pagas).
    if (s?.payment_status !== 'paid') {
      return NextResponse.json({ ok: true, received: true, granted: false });
    }

    // CRIT-1 containment (Block 0, 4 Dec 2026): minimal per-session
    // idempotency guard. The Purchase row for a session is written at
    // the END of this branch (upsert by stripeCheckoutSessionId, a
    // @unique field), so if a row already exists for THIS checkout
    // session, this delivery is a duplicate (Stripe retry/resend of
    // the same session) and the grant cycle must NOT run again —
    // computeExtendedExpiryMs would add another full pass duration on
    // top of the already-extended expiry (+12 months per redelivery).
    // Skipping still answers 200 so Stripe stops retrying. Fail-open
    // on lookup error, in this branch's defensive style: if the
    // Purchase table is unavailable, today's behaviour is preserved
    // rather than breaking every grant. A genuine NEW purchase is a
    // NEW session id, so renewals/upgrades are never blocked. The
    // full processed-events registry is Block 1 (not this containment).
    if (typeof s?.id === 'string' && s.id) {
      try {
        const existingPurchase = await prisma.purchase.findUnique({
          where: { stripeCheckoutSessionId: s.id },
          select: { id: true },
        });
        if (existingPurchase) {
          return NextResponse.json({
            ok: true,
            received: true,
            granted: false,
            duplicate: true,
          });
        }
      } catch { /* lookup unavailable = proceed exactly as before */ }
    }
    const userId = s?.metadata?.userId;
    const licence = s?.metadata?.licence;
    const planType: string =
      s?.metadata?.planType ?? (s?.mode === 'subscription' ? 'subscription' : 'one-time');
    const amountCents: number | null =
      typeof s?.amount_total === 'number' ? s.amount_total : null;
    const currency: string | null = typeof s?.currency === 'string' ? s.currency : null;

    // Perfil de faturamento (WS3): grava o customer id do Stripe na
    // conta — resolve o comprador cujo e-mail no Stripe difere do
    // e-mail da conta (ex.: Stripe Link). Defensivo: tabela pode ainda
    // não existir em produção (SQL separado) — nunca bloqueia a concessão.
    if (userId && typeof s?.customer === 'string' && s.customer) {
      try {
        await prisma.billingProfile.upsert({
          where: { userId },
          update: {
            stripeCustomerId: s.customer,
            email: s?.customer_details?.email ?? s?.customer_email ?? null,
          },
          create: {
            userId,
            stripeCustomerId: s.customer,
            email: s?.customer_details?.email ?? s?.customer_email ?? null,
          },
        });
      } catch { /* tabela ausente = comportamento de hoje */ }
    }

    // Leituras à API do Stripe de que a concessão precisa, TODAS
    // antes da transacção (nenhuma chamada Stripe vive dentro dela):
    // os fins de período (logbook avulso e mensal) e a fatura da
    // compra (a linha Purchase nasce dentro da transacção, mas a
    // leitura da fatura é externa e continua fail-soft).
    const logbookPeriodEnd =
      userId && licence === 'logbook' ? await retrievePeriodEnd(stripe, s?.subscription) : null;
    const monthlyPeriodEnd =
      userId && licence && licence !== 'logbook' && planType === 'monthly'
        ? await retrievePeriodEnd(stripe, s?.subscription)
        : null;
    let stripeInvoiceId: string | null = null;
    let invoiceUrl: string | null = null;
    let stripeChargeId: string | null = null;
    if (
      userId &&
      licence &&
      amountCents !== null &&
      typeof s?.id === 'string' &&
      typeof s?.invoice === 'string' &&
      s.invoice
    ) {
      stripeInvoiceId = s.invoice;
      try {
        const inv: any = await stripe.invoices.retrieve(s.invoice);
        invoiceUrl = typeof inv?.hosted_invoice_url === 'string' ? inv.hosted_invoice_url : null;
        stripeChargeId = typeof inv?.charge === 'string' ? inv.charge : null;
      } catch { /* sem fatura legível: a linha nasce sem o link */ }
    }

    // Vigência espelhada no histórico de compras (WS2), calculada nos
    // ramos de concessão abaixo.
    let purchaseExpiresAt: Date | null = null;

    // Aviso ao dono (16/dez/2026): sinal de que ESTA entrega gravou a
    // linha Purchase dentro da transacção — é ele, e só ele, que
    // dispara a notificação ao dono depois da transacção (ver
    // lib/purchaseNotify.ts). Reentregas da mesma sessão saem antes
    // (registo de eventos + guarda por sessão) ou, se chegarem aqui
    // com um evento novo, a guarda por sessão responde duplicado —
    // em nenhum desses caminhos este sinal acende.
    let purchaseRecorded = false;
    let purchaseRecordedAt: Date | null = null;

    // Concessão ATÓMICA (Bloco 1, fecha os resíduos R1+R2 do CRIT-1):
    // as concessões E a linha Purchase da sessão gravam-se numa
    // ÚNICA transacção. Uma falha a meio desfaz TUDO — sem concessões
    // parciais e sem Purchase gravada — a excepção sobe, a reclamação
    // do evento é libertada e o retry do Stripe processa do início,
    // exactamente uma vez. A escrita da Purchase deixou de ser
    // fail-soft de propósito: ela é a âncora da guarda por sessão do
    // Bloco 0, e o seu silêncio era o resíduo R2.
    if (userId && licence) {
      await prisma.$transaction(async (tx) => {
        if (licence === 'logbook') {
          // Plano avulso do logbook (assinatura anual): liga o logbook em
          // todas as licenças, sem mudar o plano de estudos de nenhuma, e
          // grava o fim do período vigente no relógio próprio do logbook.
          // Desde 22/dez/2026 a lista inclui as trilhas EASA: o logbook
          // de experiência prática Part-66 existe e o avulso destrava-o
          // como destrava os logbooks AME. (FAA/ANAC não têm logbook —
          // decisão do dono do mesmo dia — e não entram.)
          const logbookExpiresAt = logbookPeriodEnd;
          purchaseExpiresAt = logbookExpiresAt;
          for (const licenseId of [...ALL_LICENCES, ...ALL_EASA_LICENCES]) {
            await tx.licenseEntitlement.upsert({
              where: { userId_licenseId: { userId, licenseId } },
              update: { logbook: true, ...(logbookExpiresAt ? { logbookExpiresAt } : {}) },
              create: { userId, licenseId, plan: 'basic', logbook: true, logbookExpiresAt },
            });
          }
        } else {
          const targets = grantTargets(licence);
          const now = new Date();
          // Mensal: a vigência é o fim do período vigente da assinatura
          // (renovações chegam por customer.subscription.updated). Único:
          // o novo fim de cada licença depende da ORIGEM do alvo
          // (grantOriginFor, lib/purchaseRules):
          //  - licença que já vive de PASSE ÚNICO → RENOVAÇÃO SOMA TEMPO
          //    (correcção do dono, 3/dez/2026, 16:00): a duração soma-se
          //    à data de fim ACTUAL dessa licença (pacote com fins
          //    diferentes estende cada uma do seu próprio fim);
          //  - licença que vive de plano MENSAL e é CONVERTIDA (upgrade)
          //    → o passe começa NA COMPRA (agora + duração): no upgrade,
          //    os dias não usados do mês são compensados SÓ pelo desconto
          //    proporcional — estender do fim do período mensal
          //    contá-los-ia duas vezes (correcção do dono, 3/dez/2026,
          //    ~16:30);
          //  - sem premium vigente → começa de agora (compra normal).
          // Linha premium sem relógio (concessão manual sem prazo) fica
          // sem relógio. A matemática é a função pura de
          // lib/purchaseRules, partilhada com o aviso da revisão de
          // compra — o que o aviso promete é o que aqui se grava. (Quem
          // comprou FAM com 12 meses gravados antes da regra dos 6 meses
          // mantém esse fim: a extensão parte dele, nunca o encurta.)
          let monthlyExpiresAt: Date | null = null;
          if (planType === 'monthly') {
            monthlyExpiresAt = monthlyPeriodEnd;
            purchaseExpiresAt = monthlyExpiresAt;
          }
          for (const licenseId of targets) {
            const existing = await tx.licenseEntitlement.findUnique({
              where: { userId_licenseId: { userId, licenseId } },
              select: { plan: true, planType: true, expiresAt: true },
            });
            let expiresAt = monthlyExpiresAt;
            if (planType !== 'monthly') {
              const extendedMs = computeExtendedExpiryMs(
                existing
                  ? {
                      plan: existing.plan,
                      planType: existing.planType ?? null,
                      expiresAtMs: existing.expiresAt ? existing.expiresAt.getTime() : null,
                    }
                  : null,
                now.getTime(),
                passDurationMonths(licence),
              );
              expiresAt = extendedMs !== null ? new Date(extendedMs) : null;
              // O histórico da compra regista o fim mais tardio concedido
              // nesta sessão (num pacote com fins mistos, cada licença
              // tem o seu próprio fim).
              if (
                expiresAt &&
                (!purchaseExpiresAt || expiresAt.getTime() > purchaseExpiresAt.getTime())
              ) {
                purchaseExpiresAt = expiresAt;
              }
            }
            // Nova concessão (sem linha, linha não-premium ou passe já
            // vencido) reinicia o "ativo desde"; renovação de passe vigente
            // preserva o grantedAt original.
            const isNewGrant =
              !existing ||
              existing.plan !== 'premium' ||
              (existing.expiresAt !== null && existing.expiresAt.getTime() <= now.getTime());
            await tx.licenseEntitlement.upsert({
              where: { userId_licenseId: { userId, licenseId } },
              update: {
                plan: 'premium',
                logbook: true,
                planType,
                expiresAt,
                amountCents,
                currency,
                ...(isNewGrant ? { grantedAt: now } : {}),
              },
              create: {
                userId,
                licenseId,
                plan: 'premium',
                logbook: true,
                planType,
                expiresAt,
                amountCents,
                currency,
              },
            });
          }
        }

        // Histórico de compras (WS2): uma linha por sessão de checkout,
        // idempotente pelo id da sessão — dentro da MESMA transacção
        // das concessões (Bloco 1): se esta escrita falhar, as
        // concessões desfazem-se com ela e o retry repete tudo uma
        // só vez.
        if (amountCents !== null && typeof s?.id === 'string') {
          const purchaseData = {
            userId,
            productKey: licence,
            planType,
            amountCents,
            currency: currency ?? 'cad',
            status: 'active',
            expiresAt: purchaseExpiresAt,
            stripeCustomerId: typeof s?.customer === 'string' ? s.customer : null,
            stripePaymentIntentId: typeof s?.payment_intent === 'string' ? s.payment_intent : null,
            stripeSubscriptionId: typeof s?.subscription === 'string' ? s.subscription : null,
            stripeChargeId,
            stripeInvoiceId,
            invoiceUrl,
          };
          await tx.purchase.upsert({
            where: { stripeCheckoutSessionId: s.id },
            update: purchaseData,
            create: { ...purchaseData, stripeCheckoutSessionId: s.id },
          });
          purchaseRecorded = true;
          purchaseRecordedAt = new Date();
        }
      });
    }

    // Aviso ao dono de compra nova (despacho do proprietário,
    // 16/dez/2026 — a venda do Rafael a 13/dez passou despercebida
    // porque as compras não avisavam ninguém). Corre DEPOIS da
    // transacção e só quando esta entrega gravou a Purchase:
    // exactamente um aviso por compra, chaveado ao registo da
    // compra/sessão. Fail-soft absoluto (lib/purchaseNotify nunca
    // lança; a leitura do comprador é defensiva): uma falha aqui
    // nunca desfaz a concessão nem parte a resposta 200.
    if (purchaseRecorded && userId && licence) {
      try {
        const buyer = await prisma.user
          .findUnique({
            where: { id: userId },
            select: { email: true, username: true },
          })
          .catch(() => null);
        await notifyOwnerOfPurchase({
          buyerUsername: buyer?.username ?? null,
          buyerEmail:
            buyer?.email ??
            (typeof s?.customer_details?.email === 'string' ? s.customer_details.email : null) ??
            (typeof s?.customer_email === 'string' ? s.customer_email : null),
          userId,
          productKey: licence,
          planType,
          amountCents,
          currency,
          purchasedAt: purchaseRecordedAt ?? new Date(),
          stripeSubscriptionId: typeof s?.subscription === 'string' ? s.subscription : null,
          stripeCheckoutSessionId: typeof s?.id === 'string' ? s.id : null,
        });
      } catch (e) {
        console.error('[purchase-notify] owner notification failed:', e);
      }
    }

    // F17 (decisão + emenda do dono, 3/dez/2026): um passe de 12 meses
    // que ACTIVA sobre um mensal da mesma licença é um UPGRADE — a
    // subscrição mensal substituída é cancelada AQUI, depois da
    // concessão, para nunca haver duas cobranças pelo mesmo acesso.
    // A selecção é por metadata das subscrições reais (as linhas já
    // foram reescritas pela concessão) e só cancela o que o upgrade
    // substitui por inteiro. Idempotente e fail-soft: repetir o
    // evento não cancela duas vezes e uma falha aqui nunca desfaz a
    // concessão nem parte a resposta 200.
    if (userId && licence && licence !== 'logbook' && planType === 'one-time') {
      try {
        const extraIds = String(s?.metadata?.upgradeFrom ?? '')
          .split(',')
          .map((x) => x.trim())
          .filter(Boolean);
        await cancelMonthlyForUpgrade(stripe, userId, licence, extraIds);
      } catch (e) {
        console.error('[f17] upgrade cancellation failed:', e);
      }
    }
  }

  if (event.type === 'customer.subscription.updated') {
    // Renovação/mudança da assinatura: atualiza o fim da vigência com o
    // novo current_period_end. Não muda plano — quem concede/rebaixa são
    // checkout.session.completed e customer.subscription.deleted.
    const sub: any = event.data.object;
    const userId = sub?.metadata?.userId;
    const licence = sub?.metadata?.licence;
    const periodEnd = subscriptionPeriodEnd(sub);
    if (userId && periodEnd) {
      if (licence === 'logbook') {
        await prisma.licenseEntitlement.updateMany({
          where: { userId, logbook: true },
          data: { logbookExpiresAt: periodEnd },
        });
      } else if (licence) {
        // Generalizado a 21/dez/2026 (tabela final: mensal em TUDO):
        // qualquer produto com plano mensal renova as linhas
        // 'monthly' dos seus alvos pelo novo fim de período — antes
        // a lista fechada (licenças/bundles) deixava de fora os
        // mensais novos: FAM aeronave, cursos Training e pacote,
        // Skills avulsos (english/math/metrology). Os alvos vêm de
        // grantTargetsFor, a mesma fonte da concessão; produto
        // desconhecido concede [ele próprio] e não casa linha nenhuma.
        const targets = grantTargets(licence);
        await prisma.licenseEntitlement.updateMany({
          where: { userId, licenseId: { in: targets }, planType: 'monthly' },
          data: { expiresAt: periodEnd },
        });
      }
    }
    // Histórico de compras (WS2): a vigência da compra acompanha o novo
    // fim de período da assinatura. Defensivo (tabela pode não existir).
    if (periodEnd && typeof sub?.id === 'string' && sub.id) {
      try {
        await prisma.purchase.updateMany({
          where: { stripeSubscriptionId: sub.id },
          data: { expiresAt: periodEnd },
        });
      } catch { /* tabela ausente = comportamento de hoje */ }
    }
  }

  if (event.type === 'customer.subscription.deleted') {
    const sub: any = event.data.object;
    const userId = sub?.metadata?.userId;
    const licence = sub?.metadata?.licence;
    if (userId && licence && licence !== 'logbook') {
      // Generalizado a 21/dez/2026 como o subscription.updated
      // acima: o fim de QUALQUER assinatura mensal rebaixa as
      // linhas 'monthly' dos alvos do produto (grantTargetsFor).
      // O logbook (anual ou o mensal novo) mantém o ramo próprio
      // no else-if abaixo.
      // Assinatura MENSAL de passe encerrada: rebaixa a(s) licença(s) dela
      // pra basic (bundle → as 5; faa-bundle → as 3 provas; anac-bundle
      // → os 4 módulos; easa-bundle → as 4 trilhas; english-bundle →
      // M+English; licence-math-bundle → M+Math; math-bundle →
      // M+English+Math). Só o `plan`
      // muda: o logbook NÃO é tocado aqui (o conteúdo do logbook é
      // permanente e o acesso avulso dele tem o ramo próprio abaixo).
      // F17 (3/dez/2026): o rebaixamento só toca linhas que AINDA são
      // do mensal (planType 'monthly' no where abaixo). Se a linha já
      // nasceu de um passe único — o caso do UPGRADE, em que este
      // cancelamento é despoletado pela activação dos 12 meses — o
      // passe único fica intocado. (Resolve a limitação conhecida
      // registada antes: o schema não distingue a origem do premium,
      // mas o planType da linha viva distingue a forma que a sustenta.)
      // Math (20/dez/2026): o mesmo filtro protege o passe único de
      // matemática comprado como add-on sobre o english-bundle (e o
      // passe único de inglês sobre o licence-math-bundle) — o
      // fim desse bundle rebaixa M/English mensais e nunca encurta
      // nem rebaixa a linha 'math' one-time; idem no ramo
      // subscription.updated acima (só linhas monthly recebem o novo
      // fim de período). Metrology (20/dez/2026): o passe único
      // 'metrology' comprado como add-on sobre qualquer bundle está
      // fora dos targets de todos os bundles — o fim/renovação de um
      // bundle mensal nunca encurta nem rebaixa a linha 'metrology'
      // one-time (e o filtro planType 'monthly' protege-a mesmo se
      // um dia entrar num bundle).
      const targets = grantTargets(licence);
      await prisma.licenseEntitlement.updateMany({
        where: { userId, licenseId: { in: targets }, planType: 'monthly' },
        data: { plan: 'basic', planType: null, expiresAt: null },
      });
    } else if (userId && (!licence || licence === 'logbook')) {
      // Comportamento original: assinatura do logbook avulso encerrada —
      // desliga o logbook das linhas basic (quem tem passe premium mantém).
      await prisma.licenseEntitlement.updateMany({
        where: { userId, plan: 'basic' },
        data: { logbook: false, logbookExpiresAt: null },
      });
    }
    // Histórico de compras (WS2): compras ativas desta assinatura viram
    // "cancelled". Defensivo (tabela pode ainda não existir).
    if (typeof sub?.id === 'string' && sub.id) {
      try {
        await prisma.purchase.updateMany({
          where: { stripeSubscriptionId: sub.id, status: 'active' },
          data: { status: 'cancelled' },
        });
      } catch { /* tabela ausente = comportamento de hoje */ }
    }
  }

  if (event.type === 'charge.refunded') {
    // Reembolso (WS2 + Missão 4 · F4): casa a compra pela charge ou
    // pelo payment_intent gravados no checkout e marca 'refunded'
    // (o registo financeiro NUNCA é apagado). Reembolso TOTAL também
    // REVOGA os entitlements nascidos dessa compra; reembolso PARCIAL
    // não revoga nada (só regista) — a decisão pura vive em
    // lib/refundPolicy.ts e é testada por scripts/test-refund-policy.mjs.
    // Idempotente: reprocessar o mesmo evento é no-op (a revogação só
    // casa linhas ainda premium com a assinatura da compra, e a marca
    // 'refunded' só é gravada uma vez). Defensivo como os outros
    // ramos: tabela ausente não quebra o webhook.
    // NOTA: o endpoint do webhook no dashboard do Stripe precisa ter o
    // evento charge.refunded habilitado pra este ramo disparar.
    const charge: any = event.data.object;
    try {
      const or: any[] = [];
      if (typeof charge?.id === 'string' && charge.id) or.push({ stripeChargeId: charge.id });
      if (typeof charge?.payment_intent === 'string' && charge.payment_intent) {
        or.push({ stripePaymentIntentId: charge.payment_intent });
      }
      if (or.length > 0) {
        const kind = classifyRefund({
          amount: charge?.amount,
          amountRefunded: charge?.amount_refunded,
          refundedFlag: charge?.refunded,
        });
        const purchases = await prisma.purchase.findMany({ where: { OR: or } });
        for (const purchase of purchases) {
          if (purchase.status !== 'refunded') {
            await prisma.purchase.update({
              where: { id: purchase.id },
              data: { status: 'refunded' },
            });
          }
          if (kind !== 'full') continue; // parcial: regista apenas

          const purchaseSnap = {
            productKey: purchase.productKey,
            planType: purchase.planType,
            expiresAtMs: purchase.expiresAt ? purchase.expiresAt.getTime() : null,
          };
          // Protecção F17: outra compra ACTIVA e vigente do mesmo
          // utilizador que cubra a mesma licença impede o rebaixamento
          // dela (o schema não distingue a origem do premium).
          const now = new Date();
          const others = await prisma.purchase.findMany({
            where: { userId: purchase.userId, status: 'active', NOT: { id: purchase.id } },
            select: { productKey: true, expiresAt: true },
          });
          const protectedLicences = new Set<string>();
          let otherStandaloneLogbook = false;
          for (const o of others) {
            if (o.expiresAt && o.expiresAt.getTime() <= now.getTime()) continue;
            if (o.productKey === 'logbook') otherStandaloneLogbook = true;
            for (const t of grantTargets(o.productKey)) protectedLicences.add(t);
          }

          if (purchase.productKey === 'logbook') {
            // Logbook avulso: desliga só onde o relógio próprio é o
            // desta compra (linhas premium mantêm pelo passe).
            const rows = await prisma.licenseEntitlement.findMany({
              where: { userId: purchase.userId },
            });
            for (const row of rows) {
              const snap = {
                plan: row.plan,
                planType: row.planType,
                expiresAtMs: row.expiresAt ? row.expiresAt.getTime() : null,
                logbook: row.logbook,
                logbookExpiresAtMs: row.logbookExpiresAt ? row.logbookExpiresAt.getTime() : null,
              };
              if (
                shouldRevokeStandaloneLogbook({
                  row: snap,
                  purchase: purchaseSnap,
                  protectedByOtherPurchase: otherStandaloneLogbook,
                })
              ) {
                await prisma.licenseEntitlement.update({
                  where: { id: row.id },
                  data: { logbook: false, logbookExpiresAt: null },
                });
              }
            }
          } else {
            for (const licenseId of grantTargets(purchase.productKey)) {
              const row = await prisma.licenseEntitlement.findUnique({
                where: { userId_licenseId: { userId: purchase.userId, licenseId } },
              });
              if (!row) continue;
              const snap = {
                plan: row.plan,
                planType: row.planType,
                expiresAtMs: row.expiresAt ? row.expiresAt.getTime() : null,
                logbook: row.logbook,
                logbookExpiresAtMs: row.logbookExpiresAt ? row.logbookExpiresAt.getTime() : null,
              };
              if (
                shouldRevokeEntitlement({
                  row: snap,
                  purchase: purchaseSnap,
                  protectedByOtherPurchase: protectedLicences.has(licenseId),
                })
              ) {
                await prisma.licenseEntitlement.update({
                  where: { id: row.id },
                  data: revokedEntitlementUpdate(snap, now.getTime()),
                });
              }
            }
          }
        }
      }
    } catch { /* tabela ausente = comportamento de hoje */ }
  }

  if (event.type === 'charge.dispute.created') {
    // Disputa ABERTA (política do dono, 4/dez/2026): cria a linha
    // Dispute com a fotografia do acesso e SUSPENDE o passe — o aluno
    // fica no free tier, com dados/logbook/progresso intocados, até o
    // banco decidir. Idempotente pelo stripeDisputeId.
    //
    // HIGH-3 (trilho P1, autorizado 7/dez/2026): a suspensão passou a
    // ser RECUPERÁVEL. Antes, registo da disputa → applyDowngrade →
    // estado da compra corriam dentro de um try/catch que engolia
    // qualquer falha: se o downgrade falhasse depois do registo, a
    // linha já existia, o claim do evento completava, e nenhum retry
    // voltava a suspender — a disputa ficava aberta e o passe activo,
    // em silêncio. Agora o ramo tem duas fases:
    //   Fase 1 (fail-safe, como antes): ler ou criar a linha Dispute.
    //     Se a tabela ainda não existir em produção, nada pode ser
    //     registado nem suspenso — log e retorno, sem partir os
    //     outros eventos.
    //   Fase 2 (propaga falhas): com a linha gravada e ainda 'open',
    //     GARANTIR a suspensão a partir da fotografia guardada —
    //     na primeira entrega e em qualquer reentrega/retry. Uma
    //     falha aqui sobe pro POST, que liberta o claim do evento e
    //     responde 500: o Stripe tenta outra vez e a nova entrega
    //     encontra a linha e completa a suspensão. Cada passo é
    //     idempotente (applyDowngrade reaplicado é no-op sobre linhas
    //     já suspensas; o estado da compra só transita de 'active';
    //     o aviso tem id determinístico por disputa).
    const dispute: any = event.data.object;
    const stripeDisputeId = typeof dispute?.id === 'string' ? dispute.id : '';
    if (stripeDisputeId) {
      let row: any = null;
      let purchase: PurchaseRow | null = null;
      try {
        row = await prisma.dispute.findUnique({ where: { stripeDisputeId } });
        if (!row) {
          purchase = await matchPurchaseForDispute(dispute);
          if (!purchase) {
            // Sem compra casada não há utilizador a suspender nem a
            // avisar (Dispute.userId é obrigatório): fica registado
            // no log pra o admin ver no dashboard do Stripe.
            console.error(
              '[dispute] created without a matching purchase:',
              stripeDisputeId,
              dispute?.charge ?? null,
            );
          } else {
            // Fotografia ANTES de qualquer escrita de acesso; a
            // linha Dispute nasce primeiro — se ela falhar (tabela
            // ausente), nenhum acesso foi tocado.
            const entries = await planDowngradeForPurchase(purchase);
            const suspendedAt =
              typeof dispute?.created === 'number' && Number.isFinite(dispute.created)
                ? new Date(dispute.created * 1000)
                : new Date();
            row = await prisma.dispute.create({
              data: {
                stripeDisputeId,
                userId: purchase.userId,
                purchaseId: purchase.id,
                stripeChargeId: typeof dispute?.charge === 'string' ? dispute.charge : null,
                amountCents:
                  typeof dispute?.amount === 'number' && Number.isFinite(dispute.amount)
                    ? Math.trunc(dispute.amount)
                    : null,
                currency: typeof dispute?.currency === 'string' ? dispute.currency : null,
                reason: typeof dispute?.reason === 'string' ? dispute.reason : null,
                status: 'open',
                suspendedAt,
                snapshot: entries.length > 0 ? serializeSnapshot(entries) : null,
              },
            });
          }
        }
      } catch (e) {
        console.error('[dispute] created branch failed:', e);
        row = null;
      }
      // Fase 2 — fora do try/catch de propósito (ver o desenho acima).
      if (row && row.status === 'open') {
        if (!purchase && row.purchaseId) {
          purchase = (await prisma.purchase.findUnique({
            where: { id: row.purchaseId },
          })) as PurchaseRow | null;
        }
        const entries = parseSnapshot(row.snapshot);
        if (entries.length > 0) await applyDowngrade(row.userId, entries);
        if (purchase) {
          await setPurchaseStatus(purchase, purchaseStatusOnDisputeOpened(purchase.status));
        }
        await notifyDispute(row.userId, DISPUTE_OPENED_KIND, stripeDisputeId);
      }
    }
  }

  if (event.type === 'charge.dispute.updated') {
    // Actualização intermédia: actualiza o MOTIVO no registo, sem
    // mudança de acesso. Se o evento já trouxer o estado final
    // (won/lost), o fecho corre pelo mesmo caminho idempotente do
    // charge.dispute.closed. HIGH-3 (7/dez/2026): a leitura é
    // fail-safe como antes, mas com a linha lida o fecho PROPAGA
    // falhas — o retry do Stripe volta a correr closeDispute sobre
    // a disputa ainda 'open' e completa o fecho (a restauração é
    // absoluta a partir da fotografia e a revogação é no-op sobre
    // linhas já rebaixadas: reprocessar é seguro).
    const dispute: any = event.data.object;
    const stripeDisputeId = typeof dispute?.id === 'string' ? dispute.id : '';
    if (stripeDisputeId) {
      let row: any = null;
      try {
        row = await prisma.dispute.findUnique({ where: { stripeDisputeId } });
        if (row && typeof dispute?.reason === 'string' && dispute.reason !== row.reason) {
          await prisma.dispute.update({
            where: { id: row.id },
            data: { reason: dispute.reason },
          });
        }
      } catch (e) {
        console.error('[dispute] updated branch failed:', e);
        row = null;
      }
      if (row && (dispute?.status === 'won' || dispute?.status === 'lost')) {
        await closeDispute(stripe, dispute, row);
      }
    }
  }

  if (event.type === 'charge.dispute.closed') {
    // Fecho da disputa: won → restaura + estende; lost → revoga +
    // cancela a assinatura (closeDispute). SEM linha Dispute (a
    // abertura chegou antes da tabela existir, ou nunca casou na
    // abertura), a DERROTA cai no comportamento do reembolso total
    // (desenho, secção 7.3): revoga pela compra casada agora.
    // HIGH-3 (7/dez/2026): com a linha lida, closeDispute PROPAGA
    // falhas pro POST (claim libertado, retry completa o fecho —
    // idempotente, ver o ramo updated); a leitura e o fallback sem
    // linha continuam fail-safe como antes.
    const dispute: any = event.data.object;
    const stripeDisputeId = typeof dispute?.id === 'string' ? dispute.id : '';
    if (stripeDisputeId) {
      let row: any = null;
      let rowRead = false;
      try {
        row = await prisma.dispute.findUnique({ where: { stripeDisputeId } });
        rowRead = true;
      } catch (e) {
        console.error('[dispute] closed branch lookup failed:', e);
      }
      if (rowRead && row) {
        await closeDispute(stripe, dispute, row);
      } else if (rowRead && !row && dispute?.status === 'lost') {
        try {
          const purchase = await matchPurchaseForDispute(dispute);
          if (purchase) {
            await applyDowngrade(purchase.userId, await planDowngradeForPurchase(purchase));
            await cancelPurchaseSubscription(stripe, purchase);
            await setPurchaseStatus(purchase, purchaseStatusOnDisputeLost(purchase.status));
            await notifyDispute(purchase.userId, DISPUTE_LOST_KIND, stripeDisputeId);
          } else {
            console.error(
              '[dispute] closed(lost) without dispute row or matching purchase:',
              stripeDisputeId,
            );
          }
        } catch (e) {
          console.error('[dispute] closed branch failed:', e);
        }
      }
    }
  }

  return NextResponse.json({ ok: true, received: true });
}
