import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { addDays, generateRawToken, hashToken } from '@/lib/token';
import { sendEmailDev } from '@/lib/email-dev';
import { getSessionUser, getOwnedLogbook } from '@/lib/serverAuth';

// Pre-launch audit A3: creating a signature request requires a session,
// ownership of the logbook, and a signatory that belongs to that same
// logbook (the pairing used to be unchecked).
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  const { logbookId, signatoryId, tasks } = body;

  if (!logbookId || !signatoryId || !Array.isArray(tasks) || tasks.length === 0) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  const { logbook, owned } = await getOwnedLogbook(user.id, String(logbookId));
  if (!logbook) {
    return NextResponse.json({ error: 'Logbook not found' }, { status: 404 });
  }
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const signatory = await prisma.signatory.findUnique({ where: { id: signatoryId } });
  if (!signatory) return NextResponse.json({ error: 'Signatory not found' }, { status: 404 });

  if (signatory.logbookId !== logbook.id) {
    return NextResponse.json(
      { error: 'Signatory does not belong to this logbook' },
      { status: 400 }
    );
  }

  if (signatory.status !== 'VERIFIED' || !signatory.signatureSvg) {
    return NextResponse.json(
      { error: 'Signatory must be VERIFIED and have a saved signature' },
      { status: 400 }
    );
  }

  const raw = generateRawToken();
  const tokenHash = hashToken(raw);

  const reqRecord = await prisma.taskSignatureRequest.create({
    data: {
      logbookId: logbook.id,
      signatoryId,
      tokenHash,
      expiresAt: addDays(7),
      payloadJson: JSON.stringify({ tasks }),
    },
  });

  const url =
    `${process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'}/sign/${raw}`;

  await sendEmailDev(signatory.email, 'AME ONE — Signature request', url);

  await prisma.auditEvent.create({
    data: {
      logbookId: logbook.id,
      actorType: 'APPLICANT',
      action: 'TASK_SIGNATURE_REQUEST_SENT',
      metaJson: JSON.stringify({
        taskSignatureRequestId: reqRecord.id,
        signatoryId,
        taskCount: tasks.length,
      }),
    },
  });

  return NextResponse.json({ ok: true });
}
