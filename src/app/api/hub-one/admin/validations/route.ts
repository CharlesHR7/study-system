import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { HUB_CREDIT_CENTS_PER_POINT } from '@/lib/hub/constants';
import { getHubAircraftNames } from '@/lib/hub/aircraft';

// GET /api/hub-one/admin/validations — log completo de validações (admin)
// + saldos de pontos/crédito por usuário, pra auditoria e emissão de cupom.
export async function GET() {
  const user = await getHubUser();
  if (!user || !(await isSiteAdmin(user.email))) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }

  const validations = await prisma.hubValidation.findMany({
    orderBy: { createdAt: 'desc' },
    take: 200,
    include: {
      post: {
        select: {
          id: true,
          title: true,
          aircraft: true,
          author: { select: { email: true, username: true } },
        },
      },
      validator: { select: { email: true, username: true } },
    },
  });

  // Saldos calculados do ledger (fonte única da verdade).
  const ledger = await prisma.hubPointsLedger.groupBy({
    by: ['userId'],
    _sum: { delta: true },
  });
  const balances: Array<{
    userId: string;
    email: string;
    points: number;
    creditCents: number;
  }> = [];
  for (const row of ledger) {
    const points = row._sum.delta ?? 0;
    if (points <= 0) continue;
    const u = await prisma.user.findUnique({
      where: { id: row.userId },
      select: { email: true },
    });
    if (!u) continue;
    balances.push({
      userId: row.userId,
      email: u.email,
      points,
      creditCents: points * HUB_CREDIT_CENTS_PER_POINT,
    });
  }
  balances.sort((a, b) => b.points - a.points);

  const issuances = await prisma.hubCouponIssuance.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: { user: { select: { email: true } } },
  });

  const aircraftNames = await getHubAircraftNames();
  return NextResponse.json({
    ok: true,
    validations: validations.map((v) => ({
      id: v.id,
      postId: v.post.id,
      postTitle: v.post.title,
      aircraft: v.post.aircraft,
      aircraftName: aircraftNames[v.post.aircraft] ?? v.post.aircraft,
      authorEmail: v.post.author.email,
      validatorEmail: v.validator.email,
      note: v.note,
      pointsAwarded: v.pointsAwarded,
      reporterPointsAwarded: v.reporterPointsAwarded,
      annulledAt: v.annulledAt?.toISOString() ?? null,
      annulReason: v.annulReason,
      createdAt: v.createdAt.toISOString(),
    })),
    balances,
    issuances: issuances.map((i) => ({
      id: i.id,
      userEmail: i.user.email,
      amountCents: i.amountCents,
      code: i.code,
      note: i.note,
      createdAt: i.createdAt.toISOString(),
    })),
  });
}
