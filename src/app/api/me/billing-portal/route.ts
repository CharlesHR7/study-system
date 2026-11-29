import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

import { prisma } from '@/lib/prisma';
import { verifySignedSession } from '@/lib/auth';
import { getStripe } from '@/lib/stripe';

// Abre o Stripe Billing Portal do usuário logado: métodos de pagamento,
// faturas e cancelamento da assinatura mensal vivem no portal hospedado
// do Stripe. O customer id nunca foi gravado no nosso banco (o checkout
// não o armazena) — ele é resolvido pelo e-mail da conta, o mesmo
// e-mail usado nas sessões de checkout.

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

  const customers = await stripe.customers.list({ email: user.email, limit: 10 });
  const customer = customers.data[0];
  if (!customer) {
    return NextResponse.json({ ok: false, error: 'no_customer' }, { status: 404 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? req.nextUrl.origin;

  try {
    const portal = await stripe.billingPortal.sessions.create({
      customer: customer.id,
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
