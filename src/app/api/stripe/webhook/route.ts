import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getStripe, ALL_LICENCES, ALL_FAA_LICENCES, ALL_ANAC_LICENCES } from '@/lib/stripe';
import {
  classifyRefund,
  revokedEntitlementUpdate,
  shouldRevokeEntitlement,
  shouldRevokeStandaloneLogbook,
} from '@/lib/refundPolicy';
import { computeExtendedExpiryMs, grantTargetsFor, passDurationMonths } from '@/lib/purchaseRules';
import { cancelMonthlyForUpgrade } from '@/lib/upgradeServer';

// Alvos de concessão de um produto de checkout (lib/purchaseRules.ts,
// partilhado com as guardas F17 do checkout): o pacote AME libera as
// 5 licenças; o pacote A&P (FAA One) libera as 3 provas; o pacote MMA
// (ANAC One) libera os 4 módulos. No ANAC, cada habilitação inclui o
// módulo Básico (pré-requisito das três), então a compra dela concede
// [a habilitação, o Básico]; o Básico avulso concede só ele.
const grantTargets = grantTargetsFor;

function isBundleLicence(licence: string | null | undefined): boolean {
  return licence === 'bundle' || licence === 'faa-bundle' || licence === 'anac-bundle';
}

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

  if (event.type === 'checkout.session.completed') {
    const s: any = event.data.object;
    // Só concede com o pagamento efetivamente confirmado (sessões com
    // métodos assíncronos podem "completar" ainda não pagas).
    if (s?.payment_status !== 'paid') {
      return NextResponse.json({ ok: true, received: true, granted: false });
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

    // Vigência espelhada no histórico de compras (WS2), calculada nos
    // ramos de concessão abaixo.
    let purchaseExpiresAt: Date | null = null;

    if (userId && licence === 'logbook') {
      // Plano avulso do logbook (assinatura anual): liga o logbook em
      // todas as licenças, sem mudar o plano de estudos de nenhuma, e
      // grava o fim do período vigente no relógio próprio do logbook.
      const logbookExpiresAt = await retrievePeriodEnd(stripe, s?.subscription);
      purchaseExpiresAt = logbookExpiresAt;
      for (const licenseId of ALL_LICENCES) {
        await prisma.licenseEntitlement.upsert({
          where: { userId_licenseId: { userId, licenseId } },
          update: { logbook: true, ...(logbookExpiresAt ? { logbookExpiresAt } : {}) },
          create: { userId, licenseId, plan: 'basic', logbook: true, logbookExpiresAt },
        });
      }
    } else if (userId && licence) {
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
        monthlyExpiresAt = await retrievePeriodEnd(stripe, s?.subscription);
        purchaseExpiresAt = monthlyExpiresAt;
      }
      for (const licenseId of targets) {
        const existing = await prisma.licenseEntitlement.findUnique({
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
        await prisma.licenseEntitlement.upsert({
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
    // idempotente pelo id da sessão. Defensivo como o perfil de
    // faturamento: se a tabela ainda não existir em produção, a
    // concessão acima já aconteceu e o webhook segue respondendo 200.
    if (userId && licence && amountCents !== null && typeof s?.id === 'string') {
      try {
        let stripeInvoiceId: string | null = null;
        let invoiceUrl: string | null = null;
        let stripeChargeId: string | null = null;
        if (typeof s?.invoice === 'string' && s.invoice) {
          stripeInvoiceId = s.invoice;
          try {
            const inv: any = await stripe.invoices.retrieve(s.invoice);
            invoiceUrl = typeof inv?.hosted_invoice_url === 'string' ? inv.hosted_invoice_url : null;
            stripeChargeId = typeof inv?.charge === 'string' ? inv.charge : null;
          } catch { /* sem fatura legível: a linha nasce sem o link */ }
        }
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
        await prisma.purchase.upsert({
          where: { stripeCheckoutSessionId: s.id },
          update: purchaseData,
          create: { ...purchaseData, stripeCheckoutSessionId: s.id },
        });
      } catch { /* tabela ausente = concessão vale, histórico nasce depois */ }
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
      } else if (
        licence &&
        (isBundleLicence(licence) ||
          ALL_LICENCES.includes(licence) ||
          ALL_FAA_LICENCES.includes(licence) ||
          ALL_ANAC_LICENCES.includes(licence))
      ) {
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
    if (
      userId &&
      (isBundleLicence(licence) ||
        ALL_LICENCES.includes(licence) ||
        ALL_FAA_LICENCES.includes(licence) ||
        ALL_ANAC_LICENCES.includes(licence))
    ) {
      // Assinatura MENSAL de passe encerrada: rebaixa a(s) licença(s) dela
      // pra basic (bundle → as 5; faa-bundle → as 3 provas; anac-bundle
      // → os 4 módulos). Só o `plan`
      // muda: o logbook NÃO é tocado aqui (o conteúdo do logbook é
      // permanente e o acesso avulso dele tem o ramo próprio abaixo).
      // F17 (3/dez/2026): o rebaixamento só toca linhas que AINDA são
      // do mensal (planType 'monthly' no where abaixo). Se a linha já
      // nasceu de um passe único — o caso do UPGRADE, em que este
      // cancelamento é despoletado pela activação dos 12 meses — o
      // passe único fica intocado. (Resolve a limitação conhecida
      // registada antes: o schema não distingue a origem do premium,
      // mas o planType da linha viva distingue a forma que a sustenta.)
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

  return NextResponse.json({ ok: true, received: true });
}
