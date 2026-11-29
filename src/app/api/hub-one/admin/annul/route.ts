import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { isSiteAdmin } from '@/lib/siteAdmin';

// POST /api/hub-one/admin/annul — admin anula uma validação final.
// Os pontos que ela gerou são estornados no ledger (trilha completa:
// quem validou, quem anulou, quando e por quê — anéis de validação mútua
// ficam visíveis e reversíveis).
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user || !(await isSiteAdmin(user.email))) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json().catch(() => ({} as any));
  const validationId = String(body?.validationId ?? '');
  const reason = String(body?.reason ?? '').trim().slice(0, 500) || null;
  if (!validationId) {
    return NextResponse.json({ ok: false, error: 'validationId is required' }, { status: 400 });
  }

  const validation = await prisma.hubValidation.findUnique({
    where: { id: validationId },
    include: { post: { select: { authorId: true } } },
  });
  if (!validation) {
    return NextResponse.json({ ok: false, error: 'Validation not found' }, { status: 404 });
  }
  if (validation.annulledAt) {
    return NextResponse.json({ ok: false, error: 'Already annulled' }, { status: 409 });
  }

  await prisma.$transaction(async (tx) => {
    await tx.hubValidation.update({
      where: { id: validation.id },
      data: { annulledAt: new Date(), annulledBy: user.id, annulReason: reason },
    });
    // Estorna TODOS os prêmios que esta validação gerou (autor e, na
    // divisão 4+1, o relator do caso) — um lançamento negativo por
    // prêmio original, casado pelo validationId.
    const awards = await tx.hubPointsLedger.findMany({
      where: {
        validationId: validation.id,
        reason: { in: ['VALIDATION_AWARD', 'VALIDATION_AWARD_REPORTER'] },
        delta: { gt: 0 },
      },
    });
    if (awards.length > 0) {
      for (const a of awards) {
        await tx.hubPointsLedger.create({
          data: {
            userId: a.userId,
            delta: -a.delta,
            reason: 'VALIDATION_ANNULLED',
            postId: validation.postId,
            validationId: validation.id,
            createdBy: user.id,
          },
        });
      }
    } else if (validation.pointsAwarded > 0) {
      // Legado: validação antiga sem lançamentos localizáveis.
      await tx.hubPointsLedger.create({
        data: {
          userId: validation.post.authorId,
          delta: -validation.pointsAwarded,
          reason: 'VALIDATION_ANNULLED',
          postId: validation.postId,
          validationId: validation.id,
          createdBy: user.id,
        },
      });
    }
  });

  return NextResponse.json({ ok: true });
}
