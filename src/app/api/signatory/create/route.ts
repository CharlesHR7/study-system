import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import {
  getSessionUser,
  getOwnedLogbook,
  getUserAccess,
  canUseLogbookFeatures,
  LOGBOOK_FEATURES_LOCKED_ERROR,
} from '@/lib/serverAuth';

// Pre-launch audit A3: creating a signatory requires a session AND
// ownership of the logbook.
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  const { logbookId, name, email, licenceOrAuthNo, licenceNumber, initials } = body;

  if (!logbookId || !name || !email) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  const { logbook, owned } = await getOwnedLogbook(user.id, String(logbookId));
  if (!logbook) {
    return NextResponse.json({ error: 'Logbook not found' }, { status: 404 });
  }
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Modelo do dono (12/dez/2026): criar signatário exige passe —
  // gate no servidor via canUseLogbookFeatures.
  const access = await getUserAccess(user);
  if (!canUseLogbookFeatures(access, logbook.licenceKey)) {
    return NextResponse.json(
      { error: LOGBOOK_FEATURES_LOCKED_ERROR },
      { status: 403 },
    );
  }

  // slotNumber is required by the schema (unique per logbook): honour an
  // explicit slot, otherwise take the next free one (max 15 slots).
  let slotNumber = Number(body.slotNumber);
  if (!Number.isInteger(slotNumber) || slotNumber < 1 || slotNumber > 15) {
    const last = await prisma.signatory.findFirst({
      where: { logbookId: logbook.id },
      orderBy: { slotNumber: 'desc' },
      select: { slotNumber: true },
    });
    slotNumber = (last?.slotNumber ?? 0) + 1;
    if (slotNumber > 15) {
      return NextResponse.json({ error: 'Signatory slots are full (15)' }, { status: 400 });
    }
  }

  const signatory = await prisma.signatory.create({
    data: {
      logbookId: logbook.id,
      slotNumber,
      name: String(name),
      email: String(email),
      // The schema field is licenceNumber (the old licenceOrAuthNo name
      // never existed in the schema and silently failed at runtime).
      licenceNumber: String(licenceNumber ?? licenceOrAuthNo ?? ''),
      initials: initials ?? '',
      status: 'DRAFT',
    },
  });

  await prisma.auditEvent.create({
    data: {
      logbookId: logbook.id,
      actorType: 'APPLICANT',
      action: 'SIGNATORY_CREATED',
      metaJson: JSON.stringify({ signatoryId: signatory.id }),
    },
  });

  return NextResponse.json({ signatory });
}
