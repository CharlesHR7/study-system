import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { mergeHubAircraftSpaces } from '@/lib/hub/aircraft';

export const runtime = 'nodejs';

/**
 * POST /api/hub-one/moderation { action, id }
 * Execução do moderador sobre a fila (Charles, 2026-11-29):
 * - 'flag-resolve': marca uma sinalização como resolvida
 * - 'proposal-dismiss': dispensa uma proposta de fusão
 * - 'proposal-execute': executa a fusão proposta e fecha a proposta
 */
export async function POST(req: Request) {
  const user = await getHubUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const profile = await getHubProfile(user);
  if (!profile.isModerator) {
    return NextResponse.json({ ok: false, error: 'Moderators only.' }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const action = typeof body?.action === 'string' ? body.action : '';
  const id = typeof body?.id === 'string' ? body.id : '';
  if (!id) {
    return NextResponse.json({ ok: false, error: 'Missing id.' }, { status: 400 });
  }
  const now = new Date();

  if (action === 'flag-resolve') {
    await prisma.hubModerationFlag.updateMany({
      where: { id, status: 'open' },
      data: { status: 'resolved', resolvedBy: user.id, resolvedAt: now },
    });
    return NextResponse.json({ ok: true });
  }

  // Sinalização do Fórum (Dúvidas & Respostas) — mesma fila, mesmo gesto.
  if (action === 'forum-flag-resolve') {
    await prisma.forumFlag.updateMany({
      where: { id, status: 'open' },
      data: { status: 'resolved', resolvedBy: user.id, resolvedAt: now },
    });
    return NextResponse.json({ ok: true });
  }

  if (action === 'proposal-dismiss' || action === 'proposal-execute') {
    const proposal = await prisma.hubAircraftMergeProposal.findUnique({ where: { id } });
    if (!proposal || proposal.status !== 'pending') {
      return NextResponse.json({ ok: false, error: 'Proposal not found or already closed.' }, { status: 404 });
    }
    if (action === 'proposal-execute') {
      const [source, target] = await Promise.all([
        prisma.hubAircraft.findUnique({ where: { slug: proposal.sourceSlug }, select: { active: true } }),
        prisma.hubAircraft.findUnique({ where: { slug: proposal.targetSlug }, select: { active: true } }),
      ]);
      if (!source?.active || !target?.active) {
        return NextResponse.json({ ok: false, error: 'One of the spaces no longer exists.' }, { status: 400 });
      }
      await mergeHubAircraftSpaces(proposal.sourceSlug, proposal.targetSlug);
    }
    await prisma.hubAircraftMergeProposal.update({
      where: { id },
      data: {
        status: action === 'proposal-execute' ? 'done' : 'dismissed',
        resolvedBy: user.id,
        resolvedAt: now,
      },
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: false, error: 'Unknown action.' }, { status: 400 });
}
