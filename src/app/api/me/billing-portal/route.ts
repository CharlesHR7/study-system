import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

import { prisma } from '@/lib/prisma';
import { verifySignedSession } from '@/lib/auth';
import { getStripe } from '@/lib/stripe';

// Abre o Stripe Billing Portal do usuário logado: métodos de pagamento,
// faturas e cancelamento da assinatura mensal vivem no portal hospedado
// do Stripe. Desde o WS3 o webhook grava o customer id no BillingProfile
// — ele é a fonte preferida (a busca por e-mail não acha quem pagou com
// um e-mail diferente no Stripe, ex.: Stripe Link); sem perfil válido,
// cai pra busca por e-mail da conta, como antes.

async function getUserIdOrNull() {
  const cookie = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(cookie);
  if (!sessionId) return null;

  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return null;
  return session.userId;
}

export async function POST(req: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { ok: false, error: 'payments_not_configured' },
      { status: 501 },
    );
  }

  const userId = await getUserIdOrNull();
  if (!userId) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true },
  });
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  // Customer preferido: o gravado no BillingProfile, conferido ao vivo
  // (se foi apagado no Stripe, cai pra busca por e-mail). Defensivo:
  // tabela pode ainda não existir em produção.
  let customerId: string | null = null;
  try {
    const profile = await prisma.billingProfile.findUnique({
      where: { userId },
      select: { stripeCustomerId: true },
    });
    if (profile?.stripeCustomerId) {
      try {
        const stored: any = await stripe.customers.retrieve(profile.stripeCustomerId);
        if (stored && !stored.deleted) customerId = stored.id;
      } catch { /* customer sumiu no Stripe = busca por e-mail */ }
    }
  } catch { /* tabela ausente = busca por e-mail */ }

  if (!customerId) {
    const customers = await stripe.customers.list({ email: user.email, limit: 10 });
    const customer = customers.data[0];
    if (!customer) {
      return NextResponse.json({ ok: false, error: 'no_customer' }, { status: 404 });
    }
    customerId = customer.id;
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? req.nextUrl.origin;

  try {
    const portal = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${appUrl}/app/account`,
    });
    return NextResponse.json({ ok: true, url: portal.url });
  } catch (e: any) {
    // Caso típico antes da ativação: o Stripe exige ativar o Customer
    // Portal no dashboard (Settings → Billing → Customer portal).
    // A UI mostra uma mensagem graciosa; nada é fingido aqui.
    return NextResponse.json(
      {
        ok: false,
        error: 'portal_unavailable',
        message: String(e?.message || 'Billing portal unavailable'),
      },
      { status: 502 },
    );
  }
}
