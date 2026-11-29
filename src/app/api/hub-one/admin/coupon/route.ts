import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { HUB_CREDIT_CENTS_PER_POINT } from '@/lib/hub/constants';

// POST /api/hub-one/admin/coupon — admin emite um cupom contra o saldo de
// crédito do usuário. O código é registrado manualmente (a geração do
// Promotion Code no Stripe entra com o Stripe live); a baixa é completa:
// HubCouponIssuance + lançamento negativo no ledger de pontos.
// Valores em dólares inteiros (1 ponto = C$1) pra manter o ledger exato.
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user || !(await isSiteAdmin(user.email))) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json().catch(() => ({} as any));
  const targetUserId = String(body?.userId ?? '');
  const code = String(body?.code ?? '').trim().slice(0, 80);
  const amountDollars = Math.floor(Number(body?.amountDollars ?? 0));
  const note = String(body?.note ?? '').trim().slice(0, 300) || null;
  if (!targetUserId || !code || !(amountDollars > 0)) {
    return NextResponse.json(
      { ok: false, error: 'userId, code and a positive whole-dollar amount are required' },
      { status: 400 },
    );
  }

  const target = await prisma.user.findUnique({ where: { id: targetUserId } });
  if (!target) return NextResponse.json({ ok: false, error: 'User not found' }, { status: 404 });

  const agg = await prisma.hubPointsLedger.aggregate({
    where: { userId: targetUserId },
    _sum: { delta: true },
  });
  const pointsBalance = agg._sum.delta ?? 0;
  const pointsNeeded = amountDollars; // 1 ponto = C$1
  if (pointsNeeded > pointsBalance) {
    return NextResponse.json(
      {
        ok: false,
        error: `Insufficient credit: user has C$${(pointsBalance * HUB_CREDIT_CENTS_PER_POINT) / 100} available.`,
      },
      { status: 400 },
    );
  }

  const amountCents = amountDollars * 100;
  await prisma.$transaction(async (tx) => {
    await tx.hubCouponIssuance.create({
      data: {
        userId: targetUserId,
        amountCents,
        code,
        issuedBy: user.id,
        note,
      },
    });
    await tx.hubPointsLedger.create({
      data: {
        userId: targetUserId,
        delta: -pointsNeeded,
        reason: 'COUPON_ISSUED',
        createdBy: user.id,
      },
    });
  });

  return NextResponse.json({ ok: true, amountCents });
}
