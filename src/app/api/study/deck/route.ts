import { NextResponse } from 'next/server';

import { getSessionUser, getUserAccess, canAccessModule } from '@/lib/serverAuth';
import { getDeckBuilder } from '@/lib/study/decks.server';

// GET /api/study/deck?license=m&module=standard-practices
//
// Serves a module's full study deck (sections + questions) ONLY to a
// logged-in user entitled to that licence. This replaces the old static
// client-side imports that shipped the whole question bank — answers
// included — in the public JS bundles (pre-launch audit A2).
export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const license = String(searchParams.get('license') ?? '').trim().toLowerCase();
  const module = String(searchParams.get('module') ?? '')
    .trim()
    .toLowerCase()
    .replace(/_/g, '-');

  const entry = getDeckBuilder(license, module);
  if (!entry) {
    return NextResponse.json({ ok: false, error: 'Unknown deck' }, { status: 404 });
  }

  const access = await getUserAccess(user);
  if (!canAccessModule(access, entry.guardModuleKey)) {
    return NextResponse.json({ ok: false, error: 'Locked for your current plan' }, { status: 403 });
  }

  const deck = await entry.build();
  return NextResponse.json({ ok: true, deck });
}
