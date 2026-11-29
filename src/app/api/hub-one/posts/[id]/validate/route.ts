import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { canValidatePost, getHubProfile, getHubUser } from '@/lib/hub/server';
import {
  HUB_MONTHLY_POINTED_CAP,
  HUB_POINTS_PER_VALIDATION,
} from '@/lib/hub/constants';

// POST /api/hub-one/posts/[id]/validate — VALIDAÇÃO FINAL de um post.
// Só moderador (fundador/grant ou admin) ou Aircraft Specialist daquela
// aeronave. Anti-esquema: autor não se valida; quem respondeu não valida;
// teto de 10 posts pontuados por autor por mês; tudo fica no ledger.
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const post = await prisma.hubPost.findUnique({
    where: { id },
    include: {
      validation: true,
      replies: { select: { authorId: true } },
    },
  });
  if (!post) return NextResponse.json({ ok: false, error: 'Post not found' }, { status: 404 });
  if (post.validation && !post.validation.annulledAt) {
    return NextResponse.json({ ok: false, error: 'This post is already validated.' }, { status: 409 });
  }

  const profile = await getHubProfile(user);
  const replierIds = [...new Set(post.replies.map((r) => r.authorId))];
  const check = await canValidatePost(
    user,
    profile,
    { authorId: post.authorId, aircraft: post.aircraft },
    replierIds,
  );
  if (!check.ok) {
    return NextResponse.json({ ok: false, error: check.reason }, { status: 403 });
  }

  const body = await req.json().catch(() => ({} as any));
  const note = String(body?.note ?? '').trim().slice(0, 500) || null;

  // Teto mensal: quantos posts DESTE AUTOR já geraram pontos neste mês.
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const pointedThisMonth = await prisma.hubValidation.count({
    where: {
      post: { authorId: post.authorId },
      pointsAwarded: { gt: 0 },
      createdAt: { gte: monthStart },
    },
  });
  const pointsAwarded =
    pointedThisMonth >= HUB_MONTHLY_POINTED_CAP ? 0 : HUB_POINTS_PER_VALIDATION;

  const result = await prisma.$transaction(async (tx) => {
    // Se havia uma validação anulada, ela é substituída (postId é único).
    if (post.validation) {
      await tx.hubValidation.delete({ where: { id: post.validation.id } });
    }
    const validation = await tx.hubValidation.create({
      data: {
        postId: post.id,
        validatorId: user.id,
        note,
        pointsAwarded,
      },
    });
    if (pointsAwarded > 0) {
      await tx.hubPointsLedger.create({
        data: {
          userId: post.authorId,
          delta: pointsAwarded,
          reason: 'VALIDATION_AWARD',
          postId: post.id,
          validationId: validation.id,
          createdBy: user.id,
        },
      });
    }
    return validation;
  });

  return NextResponse.json({
    ok: true,
    validationId: result.id,
    pointsAwarded,
    capped: pointsAwarded === 0,
  });
}
