import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getStripe, ALL_LICENCES } from '@/lib/stripe';

// Webhook do Stripe: pagamento confirmado -> libera a licença (plano premium + logbook).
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
    if (userId && licence === 'logbook') {
      // Plano avulso do logbook: liga o logbook em todas as licenças,
      // sem mudar o plano de estudos de nenhuma.
      for (const licenseId of ALL_LICENCES) {
        await prisma.licenseEntitlement.upsert({
          where: { userId_licenseId: { userId, licenseId } },
          update: { logbook: true },
          create: { userId, licenseId, plan: 'basic', logbook: true },
        });
      }
    } else if (userId && licence) {
      const targets = licence === 'bundle' ? ALL_LICENCES : [licence];
      for (const licenseId of targets) {
        await prisma.licenseEntitlement.upsert({
          where: { userId_licenseId: { userId, licenseId } },
          update: { plan: 'premium', logbook: true },
          create: { userId, licenseId, plan: 'premium', logbook: true },
        });
      }
    }
  }

  if (event.type === 'customer.subscription.deleted') {
    const sub: any = event.data.object;
    const userId = sub?.metadata?.userId;
    const licence = sub?.metadata?.licence;
    if (userId && (licence === 'bundle' || ALL_LICENCES.includes(licence))) {
      // Assinatura MENSAL de passe encerrada: rebaixa a(s) licença(s) dela
      // pra basic (bundle → as 5). Só o `plan` muda: o logbook NÃO é tocado
      // aqui (o conteúdo do logbook é permanente e o acesso avulso dele tem
      // o ramo próprio abaixo). Limitação conhecida: se o usuário também
      // tem passe único da mesma licença, o schema atual não distingue a
      // origem do premium — o rebaixamento vale pra licença inteira.
      const targets = licence === 'bundle' ? ALL_LICENCES : [licence];
      await prisma.licenseEntitlement.updateMany({
        where: { userId, licenseId: { in: targets } },
        data: { plan: 'basic' },
      });
    } else if (userId && (!licence || licence === 'logbook')) {
      // Comportamento original: assinatura do logbook avulso encerrada —
      // desliga o logbook das linhas basic (quem tem passe premium mantém).
      await prisma.licenseEntitlement.updateMany({
        where: { userId, plan: 'basic' },
        data: { logbook: false },
      });
    }
  }

  return NextResponse.json({ ok: true, received: true });
}
