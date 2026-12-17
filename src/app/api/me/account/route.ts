import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { getSessionUserId } from '@/lib/serverAuth';
import { getStripe } from '@/lib/stripe';
import { getHubProfile, hubPinDescriptors } from '@/lib/hub/server';
import { getForumProfileStats } from '@/lib/forum/server';
import { getHubAircraftLabels, getHubAircraftList } from '@/lib/hub/aircraft';
import { hubLevelLabel } from '@/lib/hub/constants';
import { getReviewerGrantScope } from '@/lib/grants';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { getUserFullName, getUserProfileDetails } from '@/lib/userNameServer';

// Painel completo do usuário ("My Account"): agrega SOMENTE o que o
// schema realmente guarda — conta, acessos/compras (entitlements e
// grants), Hub One (perfil calculado das tabelas), logbooks (linhas do
// banco) e a existência de um cliente Stripe pra fatura.
//
// Lacunas conhecidas do schema (não inventar na UI):
// - User NÃO guarda o provedor de login (e-mail × Google).
// - Assinaturas mensais vivem no Stripe (status = portal), mas a
//   vigência gravada pelo webhook (planType/expiresAt/amountCents) é
//   exibida aqui. Bundle: amountCents é o total da sessão, repetido em
//   cada linha de licença do pacote (não somar as linhas).

// F9 (Missão 4): getUserIdOrNull() era uma cópia inline da resolução de
// sessão — substituído pelo helper partilhado getSessionUserId.
const getUserIdOrNull = getSessionUserId;

export async function GET() {
  const userId = await getUserIdOrNull();
  if (!userId) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, username: true, createdAt: true },
  });
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const grantScope = await getReviewerGrantScope(user.email);
  const [accessRows, reviewerGrant, logbookRows, hubProfile] = await Promise.all([
    prisma.licenseEntitlement.findMany({
      where: { userId },
      select: {
        licenseId: true,
        plan: true,
        logbook: true,
        grantedAt: true,
        planType: true,
        expiresAt: true,
        amountCents: true,
        currency: true,
        logbookExpiresAt: true,
      },
      orderBy: { grantedAt: 'asc' },
    }),
    prisma.reviewerGrant.findFirst({
      where: {
        email: user.email.toLowerCase(),
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { expiresAt: 'desc' },
      select: { expiresAt: true, createdAt: true },
    }),
    prisma.logbook.findMany({
      where: { userId },
      select: {
        licenceKey: true,
        createdAt: true,
        signatories: { select: { status: true } },
        taskSignatureRequests: { select: { usedAt: true } },
      },
      orderBy: { createdAt: 'asc' },
    }),
    getHubProfile({ id: user.id, email: user.email, username: user.username }),
  ]);

  // Cliente Stripe? Desde o WS3 o webhook grava o customer id no
  // BillingProfile — é a fonte primária, porque a busca por e-mail não
  // acha quem pagou com um e-mail diferente no Stripe (ex.: Stripe
  // Link). Sem perfil gravado, cai pra busca por e-mail de hoje.
  // Defensivo: tabela pode ainda não existir em produção.
  let hasStripeCustomer = false;
  try {
    const profile = await prisma.billingProfile.findUnique({
      where: { userId },
      select: { id: true },
    });
    hasStripeCustomer = !!profile;
  } catch { /* tabela ausente = comportamento de hoje */ }
  const stripe = getStripe();
  if (stripe && !hasStripeCustomer) {
    try {
      const list = await stripe.customers.list({ email: user.email, limit: 1 });
      hasStripeCustomer = list.data.length > 0;
    } catch {
      hasStripeCustomer = false;
    }
  }

  // Histórico de compras (WS2): linhas gravadas pelo webhook.
  // Defensivo: sem a tabela, a lista vai vazia e a página não muda.
  let purchases: {
    id: string;
    productKey: string;
    planType: string | null;
    amountCents: number;
    currency: string;
    status: string;
    purchasedAt: string;
    expiresAt: string | null;
    invoiceUrl: string | null;
  }[] = [];
  try {
    const rows = await prisma.purchase.findMany({
      where: { userId },
      select: {
        id: true,
        productKey: true,
        planType: true,
        amountCents: true,
        currency: true,
        status: true,
        purchasedAt: true,
        expiresAt: true,
        invoiceUrl: true,
      },
      orderBy: { purchasedAt: 'desc' },
    });
    purchases = rows.map((p) => ({
      id: p.id,
      productKey: p.productKey,
      planType: p.planType ?? null,
      amountCents: p.amountCents,
      currency: p.currency,
      status: p.status,
      purchasedAt: p.purchasedAt.toISOString(),
      expiresAt: p.expiresAt ? p.expiresAt.toISOString() : null,
      invoiceUrl: p.invoiceUrl ?? null,
    }));
  } catch { /* tabela ausente = sem histórico */ }

  // Painel admin (WS6): a MESMA função que protege /app/admin no
  // servidor — a página só desenha a entrada quando isto é true.
  const siteAdmin = await isSiteAdmin(user.email);

  // Nome legal (Fase 1 FAA, 16/dez/2026): RAW SQL fail-soft — sem a
  // coluna em produção, fullName volta null e a conta renderiza igual.
  // Detalhes do certificado (extensão 16/dez/2026): idem — o formulário
  // de perfil da conta inicializa deles; nunca são públicos.
  const fullName = await getUserFullName(userId);
  const profileDetails = await getUserProfileDetails(userId);

  return NextResponse.json({
    ok: true,
    user: {
      name: user.username,
      fullName,
      ...profileDetails,
      email: user.email,
      memberSince: user.createdAt.toISOString(),
    },
    access: accessRows.map((r) => ({
      licenseId: r.licenseId,
      plan: r.plan,
      logbook: !!r.logbook,
      grantedAt: r.grantedAt ? r.grantedAt.toISOString() : null,
      planType: r.planType ?? null,
      expiresAt: r.expiresAt ? r.expiresAt.toISOString() : null,
      amountCents: r.amountCents ?? null,
      currency: r.currency ?? null,
      logbookExpiresAt: r.logbookExpiresAt ? r.logbookExpiresAt.toISOString() : null,
    })),
    reviewer: reviewerGrant
      ? {
          active: true,
          grantedAt: reviewerGrant.createdAt.toISOString(),
          expiresAt: reviewerGrant.expiresAt.toISOString(),
          // Escopo da concessão (extensão 3 do painel): plena = todos os
          // produtos; com escopo, só os listados destravam.
          blanket: grantScope.kind === 'blanket',
          products: grantScope.kind === 'scoped' ? [...grantScope.products] : null,
        }
      : { active: false },
    hub: {
      level: hubLevelLabel({
        validatedTotal: hubProfile.validatedTotal,
        specialistAircraft: hubProfile.specialistAircraft,
      }),
      validatedTotal: hubProfile.validatedTotal,
      validatedByAircraft: hubProfile.validatedByAircraft,
      specialistAircraft: hubProfile.specialistAircraft,
      pointsBalance: hubProfile.pointsBalance,
      couponCreditCents: hubProfile.couponCreditCents,
      couponIssuedCents: hubProfile.couponIssuedCents,
      postsCount: hubProfile.postsCount,
      isAdmin: hubProfile.isAdmin,
      isFoundingModerator: hubProfile.isFoundingModerator,
      pins: hubPinDescriptors(hubProfile, { labels: await getHubAircraftLabels() }),
      aircraftList: (await getHubAircraftList()).map((a) => ({ slug: a.slug, name: a.name })),
    },
    forum: await getForumProfileStats(user.id),
    logbooks: logbookRows.map((lb) => ({
      licenceKey: lb.licenceKey,
      createdAt: lb.createdAt.toISOString(),
      signatoriesTotal: lb.signatories.length,
      signatoriesVerified: lb.signatories.filter((s) => s.status === 'VERIFIED').length,
      tasksSigned: lb.taskSignatureRequests.filter((r) => r.usedAt != null).length,
      tasksPending: lb.taskSignatureRequests.filter((r) => r.usedAt == null).length,
    })),
    billing: { hasStripeCustomer },
    purchases,
    admin: { isSiteAdmin: siteAdmin },
  });
}
