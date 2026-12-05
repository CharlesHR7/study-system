import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { addDays, generateRawToken, hashToken } from '@/lib/token';
import { resend } from '@/lib/resend';
import { getSessionUser, getOwnedLogbook } from '@/lib/serverAuth';

// Pre-launch audit A3: owner-only (the token itself was already stored
// hashed and single-use — that part of the legacy family was correct).
//
// CRIT-3 Block 3 note (4 Dec 2026): this legacy route has NO caller in
// the UI (the live flow uses /api/signatories/send-verify), but it is
// still reachable, and it used the sendEmailDev console.log stub — the
// same dead-flow trap as sign-request/create. It now sends via the
// real Resend sender, in the same pattern as its sibling.
export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const signatory = await prisma.signatory.findUnique({ where: { id } });
  if (!signatory) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const { owned } = await getOwnedLogbook(user.id, signatory.logbookId);
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const raw = generateRawToken();
  const tokenHash = hashToken(raw);

  const verify = await prisma.signatoryVerificationRequest.create({
    data: {
      signatoryId: signatory.id,
      tokenHash,
      expiresAt: addDays(7),
    },
  });

  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000').replace(/\/$/, '');
  const url = `${baseUrl}/signatory/verify/${raw}`;
  const from = process.env.RESEND_FROM || 'Hangar 101 <no-reply@hangar101.app>';

  await resend.emails.send({
    from,
    to: signatory.email,
    subject: 'AME ONE — Confirm Signatory Profile',
    html: `
      <p>Hello ${signatory.name || ''},</p>
      <p>Please confirm your signatory profile and provide your signature for AME ONE.</p>
      <p><a href="${url}">Open verification link</a></p>
      <p>This link expires in 7 days.</p>
    `,
  });

  await prisma.auditEvent.create({
    data: {
      logbookId: signatory.logbookId,
      actorType: 'APPLICANT',
      action: 'SIGNATORY_VERIFY_SENT',
      metaJson: JSON.stringify({ signatoryId: signatory.id, verifyRequestId: verify.id }),
    },
  });

  return NextResponse.json({ ok: true });
}
