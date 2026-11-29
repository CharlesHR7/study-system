import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser } from '@/lib/hub/server';

export const runtime = 'nodejs';

/**
 * POST /api/hub-one/proposals { sourceSlug, targetSlug, note? }
 * Propor a fusão de um espaço duplicado — privilégio do Colaborador
 * (1ª solução validada) pra cima. Um moderador executa (ou dispensa)
 * pela fila de moderação.
 */
export async function POST(req: Request) {
  const user = await getHubUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const sourceSlug = typeof body?.sourceSlug === 'string' ? body.sourceSlug : '';
  const targetSlug = typeof body?.targetSlug === 'string' ? body.targetSlug : '';
  const note = typeof body?.note === 'string' ? body.note.trim().slice(0, 300) || null : null;

  if (!sourceSlug || !targetSlug || sourceSlug === targetSlug) {
    return NextResponse.json({ ok: false, error: 'Pick two different spaces.' }, { status: 400 });
  }

  const profile = await getHubProfile(user);
  if (profile.validatedTotal < 1 && !profile.isModerator) {
    return NextResponse.json(
      { ok: false, error: 'Merge proposals unlock at Contributor level (first validated solution).' },
      { status: 403 },
    );
  }

  const [source, target] = await Promise.all([
    prisma.hubAircraft.findUnique({ where: { slug: sourceSlug }, select: { active: true } }),
    prisma.hubAircraft.findUnique({ where: { slug: targetSlug }, select: { active: true } }),
  ]);
  if (!source?.active || !target?.active) {
    return NextResponse.json({ ok: false, error: 'Space not found.' }, { status: 404 });
  }

  const existing = await prisma.hubAircraftMergeProposal.findFirst({
    where: { sourceSlug, targetSlug, status: 'pending' },
    select: { id: true },
  });
  if (existing) {
    return NextResponse.json({ ok: true, id: existing.id, duplicate: true });
  }

  const proposal = await prisma.hubAircraftMergeProposal.create({
    data: { sourceSlug, targetSlug, proposerId: user.id, note },
    select: { id: true },
  });
  return NextResponse.json({ ok: true, id: proposal.id });
}
