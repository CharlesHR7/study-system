import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser, getOwnedLogbook } from '@/lib/serverAuth';

// Pre-launch audit A3: listing a logbook's signatories (names, emails,
// licence numbers, signature SVGs) requires a session AND ownership of
// the logbook — it used to be open to anyone who knew the logbookId.
export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const logbookId = searchParams.get('logbookId')?.trim();

  if (!logbookId) {
    return NextResponse.json({ error: 'Missing logbookId' }, { status: 400 });
  }

  const { logbook, owned } = await getOwnedLogbook(user.id, logbookId);
  if (!logbook) {
    return NextResponse.json({ error: 'Logbook not found' }, { status: 404 });
  }
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const rows = await prisma.signatory.findMany({
    where: { logbookId },
    orderBy: { slotNumber: 'asc' },
  });

  return NextResponse.json({ signatories: rows });
}
