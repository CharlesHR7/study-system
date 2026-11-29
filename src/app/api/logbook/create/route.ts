import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/serverAuth';

// Pre-launch audit A3: a logbook is always bound to the session user.
// The old unauthenticated branch minted orphan logbooks (userId = null)
// that the signatory routes then treated as anyone's — it is gone.
export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => ({} as any));
  const licenceKey =
    String(body?.licenceKey ?? '').trim().toLowerCase() || null;

  // Um logbook por usuário/licença, pra sempre
  if (licenceKey) {
    const existing = await prisma.logbook.findFirst({
      where: { userId: user.id, licenceKey },
    });
    if (existing) {
      return NextResponse.json({ logbookId: existing.id, bound: true });
    }
    const created = await prisma.logbook.create({
      data: { userId: user.id, licenceKey },
    });
    return NextResponse.json({ logbookId: created.id, bound: true });
  }

  const logbook = await prisma.logbook.create({
    data: { userId: user.id, licenceKey: null },
  });
  return NextResponse.json({ logbookId: logbook.id, bound: true });
}
