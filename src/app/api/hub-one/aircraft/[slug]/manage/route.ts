import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { mergeHubAircraftSpaces } from '@/lib/hub/aircraft';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

// POST /api/hub-one/aircraft/[slug]/manage — gestão mínima de espaço
// por moderador (fundador/admin): renomear, fundir em outro espaço ou
// desativar. Fundir = reescrever o slug nos posts + desativar a origem
// (posts, níveis e pins seguem o slug — nada se perde).
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  const profile = await getHubProfile(user);
  if (!profile.isModerator) {
    return NextResponse.json({ ok: false, error: 'Moderators only.' }, { status: 403 });
  }

  const { slug } = await params;
  const space = await prisma.hubAircraft.findUnique({ where: { slug } });
  if (!space) return NextResponse.json({ ok: false, error: 'Space not found' }, { status: 404 });

  const body = await req.json().catch(() => ({} as any));
  const action = String(body?.action ?? '');

  if (action === 'rename') {
    const name = clean(body?.name, 80);
    const shortLabel = clean(body?.shortLabel, 12).toUpperCase();
    if (!name || !shortLabel) {
      return NextResponse.json({ ok: false, error: 'Name and short code are required.' }, { status: 400 });
    }
    await prisma.hubAircraft.update({
      where: { slug },
      data: { name, shortLabel },
    });
    return NextResponse.json({ ok: true });
  }

  if (action === 'deactivate') {
    if (space.official) {
      return NextResponse.json({ ok: false, error: 'Official spaces cannot be deactivated.' }, { status: 400 });
    }
    await prisma.hubAircraft.update({ where: { slug }, data: { active: false } });
    return NextResponse.json({ ok: true });
  }

  if (action === 'merge') {
    const targetSlug = clean(body?.targetSlug, 60);
    if (!targetSlug || targetSlug === slug) {
      return NextResponse.json({ ok: false, error: 'Pick a different target space.' }, { status: 400 });
    }
    const target = await prisma.hubAircraft.findUnique({ where: { slug: targetSlug } });
    if (!target || !target.active) {
      return NextResponse.json({ ok: false, error: 'Target space not found.' }, { status: 400 });
    }
    await mergeHubAircraftSpaces(slug, targetSlug);
    return NextResponse.json({ ok: true, mergedInto: targetSlug });
  }

  return NextResponse.json({ ok: false, error: 'Unknown action.' }, { status: 400 });
}
