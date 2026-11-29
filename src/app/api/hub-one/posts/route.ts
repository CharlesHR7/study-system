import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { hubAircraftBySlug } from '@/lib/hub/constants';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

// POST /api/hub-one/posts — cria um post estruturado de pane.
export async function POST(req: NextRequest) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({} as any));
  const aircraft = clean(body?.aircraft, 20);
  if (!hubAircraftBySlug(aircraft)) {
    return NextResponse.json({ ok: false, error: 'Invalid aircraft' }, { status: 400 });
  }
  const title = clean(body?.title, 160);
  const symptom = clean(body?.symptom, 4000);
  const investigation = clean(body?.investigation, 6000);
  const rootCause = clean(body?.rootCause, 4000);
  const fix = clean(body?.fix, 6000);
  const ataChapter = clean(body?.ataChapter, 20);
  const reference = clean(body?.reference, 200);
  if (!title || !symptom || !investigation || !rootCause || !fix) {
    return NextResponse.json(
      { ok: false, error: 'Title, symptom, investigation, root cause and fix are required.' },
      { status: 400 },
    );
  }

  const post = await prisma.hubPost.create({
    data: {
      aircraft,
      title,
      ataChapter: ataChapter || null,
      symptom,
      investigation,
      rootCause,
      fix,
      reference: reference || null,
      authorId: user.id,
    },
  });
  return NextResponse.json({ ok: true, id: post.id, aircraft: post.aircraft });
}
