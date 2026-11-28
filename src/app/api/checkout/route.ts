import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { getStripe, LICENCE_PRICE_ENV, SUBSCRIPTION_LICENCES } from '@/lib/stripe';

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
  const envName = LICENCE_PRICE_ENV[licence];
  const price = envName ? process.env[envName] : undefined;
  if (!price) {
    return NextResponse.json({ ok: false, error: 'Invalid licence or price not configured' }, { status: 400 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? req.nextUrl.origin;
  const checkout = await stripe.checkout.sessions.create({
    mode: SUBSCRIPTION_LICENCES.includes(licence) ? 'subscription' : 'payment',
    line_items: [{ price, quantity: 1 }],
    success_url: `${appUrl}/app/hub?checkout=success`,
    cancel_url: `${appUrl}/pricing?checkout=cancelled`,
    metadata: { userId: session.userId, licence },
    ...(SUBSCRIPTION_LICENCES.includes(licence)
      ? { subscription_data: { metadata: { userId: session.userId, licence } } }
      : {}),
  });

  return NextResponse.json({ ok: true, url: checkout.url });
}
