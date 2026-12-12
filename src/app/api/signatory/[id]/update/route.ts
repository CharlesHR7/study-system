import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import {
  getSessionUser,
  getOwnedLogbook,
  getUserAccess,
  canUseLogbookFeatures,
  LOGBOOK_FEATURES_LOCKED_ERROR,
} from '@/lib/serverAuth';

// Pre-launch audit A3: editing a signatory (including changing the email
// that receives verification links) is owner-only.
export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  const { name, email, licenceOrAuthNo, licenceNumber, initials } = body;

  const existing = await prisma.signatory.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const { logbook, owned } = await getOwnedLogbook(user.id, existing.logbookId);
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Modelo do dono (12/dez/2026): editar signatário exige passe —
  // gate no servidor via canUseLogbookFeatures.
  const access = await getUserAccess(user);
  if (!canUseLogbookFeatures(access, logbook?.licenceKey)) {
    return NextResponse.json(
      { error: LOGBOOK_FEATURES_LOCKED_ERROR },
      { status: 403 },
    );
  }

  const signatory = await prisma.signatory.update({
    where: { id },
    data: {
      name: name ?? existing.name,
      email: email ?? existing.email,
      // Schema field is licenceNumber (licenceOrAuthNo never existed).
      licenceNumber: licenceNumber ?? licenceOrAuthNo ?? existing.licenceNumber,
      initials: initials ?? existing.initials,
      status: 'NEEDS_REVERIFY',
    },
  });

  await prisma.auditEvent.create({
    data: {
      logbookId: existing.logbookId,
      actorType: 'APPLICANT',
      action: 'SIGNATORY_UPDATED_NEEDS_REVERIFY',
      metaJson: JSON.stringify({ signatoryId: signatory.id }),
    },
  });

  return NextResponse.json({ signatory });
}
