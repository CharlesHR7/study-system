import { NextRequest, NextResponse } from 'next/server';
import { getSessionUserId } from '@/lib/serverAuth';
import { getStripe, LICENCE_PRICE_ENV } from '@/lib/stripe';
import { resolveUpgrade } from '@/lib/upgradeServer';

// F17 (emenda do dono, 3/dez/2026): a conta do upgrade, ANTES de pagar.
// O ecrã de confirmação mostra ao utilizador o mensal já pago, o
// desconto pelos dias não usados, o preço do passe e o valor final —
// tudo calculado AQUI, no servidor, da subscrição real. O POST
// /api/checkout recalcula tudo no momento da compra (esta cotação é
// só a antevisão honesta; quem manda é o recálculo).
export async function GET(req: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ ok: false, error: 'Payments are not configured yet' }, { status: 501 });
  }

  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const product = String(req.nextUrl.searchParams.get('product') ?? '');
  const envName = LICENCE_PRICE_ENV[product];
  const priceId = envName ? process.env[envName] : undefined;
  if (!priceId || product === 'logbook') {
    return NextResponse.json({ ok: false, error: 'Invalid product' }, { status: 400 });
  }

  const resolution = await resolveUpgrade(stripe, userId, product, 'one-time');
  if (resolution.decision.kind !== 'upgrade') {
    return NextResponse.json({ ok: true, isUpgrade: false });
  }

  let oneTimeCents: number | null = null;
  let currency = resolution.currency;
  try {
    const priceObj: any = await stripe.prices.retrieve(priceId);
    const unit = Number(priceObj?.unit_amount);
    if (Number.isFinite(unit)) oneTimeCents = unit;
    if (typeof priceObj?.currency === 'string') currency = priceObj.currency;
  } catch { /* sem preço legível: o ecrã mostra o que houver */ }

  // A mesma régua do checkout: o desconto aplicado nunca deixa a
  // cobrança abaixo de C$0.50.
  let discountCents = resolution.discountCents;
  if (oneTimeCents !== null && oneTimeCents > 50) {
    discountCents = Math.min(discountCents, oneTimeCents - 50);
  }

  return NextResponse.json({
    ok: true,
    isUpgrade: true,
    monthlyTargets: resolution.decision.monthlyTargets,
    monthlyPaidCents: resolution.monthlyPaidCents,
    discountCents,
    oneTimeCents,
    finalCents: oneTimeCents !== null ? oneTimeCents - discountCents : null,
    currency,
    subscriptions: resolution.subscriptions.map((s) => ({
      licence: s.licence,
      periodEnd: s.periodEndMs ? new Date(s.periodEndMs).toISOString() : null,
      amountPaidCents: s.amountPaidCents,
      discountCents: s.discountCents,
    })),
  });
}
