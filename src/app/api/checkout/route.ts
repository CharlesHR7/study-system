import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { getStripe, LICENCE_PRICE_ENV, LICENCE_MONTHLY_PRICE_ENV, SUBSCRIPTION_LICENCES } from '@/lib/stripe';

// Cria a sessão de checkout do Stripe pro passe de uma licença (ou o pacote).
export async function POST(req: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ ok: false, error: 'Payments are not configured yet' }, { status: 501 });
  }

  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => ({} as any));
  const licence = String(body?.licence ?? '');
  // Plano: sem o campo `plan` (ou 'one-time') o comportamento é o de hoje —
  // passe único, ou assinatura no caso do logbook. 'monthly' é a opção
  // mensal dos passes de licença (assinatura com o preço mensal).
  const plan = String(body?.plan ?? 'one-time');

  let price: string | undefined;
  let mode: 'payment' | 'subscription';
  let planType: string;

  if (plan === 'monthly') {
    // FAM One (compra única) e logbook (já é assinatura anual) não têm
    // preço mensal no mapa — rejeita aqui, antes de qualquer chamada.
    const monthlyEnvName = LICENCE_MONTHLY_PRICE_ENV[licence];
    if (!monthlyEnvName) {
      return NextResponse.json({ ok: false, error: 'Monthly plan is not available for this product' }, { status: 400 });
    }
    price = process.env[monthlyEnvName];
    if (!price) {
      return NextResponse.json({ ok: false, error: 'Monthly plan is not available yet' }, { status: 400 });
    }
    mode = 'subscription';
    planType = 'monthly';
  } else {
    const envName = LICENCE_PRICE_ENV[licence];
    price = envName ? process.env[envName] : undefined;
    if (!price) {
      return NextResponse.json({ ok: false, error: 'Invalid licence or price not configured' }, { status: 400 });
    }
    mode = SUBSCRIPTION_LICENCES.includes(licence) ? 'subscription' : 'payment';
    planType = mode === 'subscription' ? 'subscription' : 'one-time';
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? req.nextUrl.origin;
  const checkout = await stripe.checkout.sessions.create({
    mode,
    line_items: [{ price, quantity: 1 }],
    // Campo de código promocional no Stripe: é onde os cupons do Hub
    // One (emitidos pelo admin contra o saldo de pontos do usuário)
    // são aplicados na compra (30/nov/2026).
    allow_promotion_codes: true,
    success_url: `${appUrl}/app/hub?checkout=success`,
    cancel_url: `${appUrl}/pricing?checkout=cancelled`,
    metadata: { userId: session.userId, licence, planType },
    ...(mode === 'subscription'
      ? { subscription_data: { metadata: { userId: session.userId, licence, planType } } }
      : // Compras únicas também geram fatura no Stripe (assinatura já
        // fatura automaticamente) — é a fatura do histórico de compras.
        { invoice_creation: { enabled: true } }),
  });

  return NextResponse.json({ ok: true, url: checkout.url });
}
