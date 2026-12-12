import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { addDays, generateRawToken, hashToken } from '@/lib/token';
import { resend } from '@/lib/resend';
import {
  getSessionUser,
  getOwnedLogbook,
  getUserAccess,
  canUseLogbookFeatures,
  LOGBOOK_FEATURES_LOCKED_ERROR,
} from '@/lib/serverAuth';

// Pre-launch audit A3: owner-only (the token itself was already stored
// hashed and single-use — that part of the legacy family was correct).
//
// CRIT-3 Block 3 note (4 Dec 2026): this legacy route has NO caller in
// the UI (the live flow uses /api/signatories/send-verify), but it is
// still reachable, and it used the sendEmailDev console.log stub — the
// same dead-flow trap as sign-request/create. It now sends via the
// real Resend sender, in the same pattern as its sibling.
//
// Delta fix (review 05 MEDIUM-1, 4 Dec 2026): same send-failure guard
// as sign-request/create — the Resend SDK returns { data, error }
// without throwing on API errors (and the lazy client can throw). On
// failure the just-created verification row is deleted, no audit
// event is written, and the caller gets a 502.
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

  const { logbook, owned } = await getOwnedLogbook(user.id, signatory.logbookId);
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Modelo do dono (12/dez/2026): verificar signatário exige passe —
  // gate no servidor, igual à rota viva /api/signatories/send-verify.
  const access = await getUserAccess(user);
  if (!canUseLogbookFeatures(access, logbook?.licenceKey)) {
    return NextResponse.json(
      { error: LOGBOOK_FEATURES_LOCKED_ERROR },
      { status: 403 },
    );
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

  let sendFailed = false;
  try {
    const { error } = await resend.emails.send({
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
    if (error) sendFailed = true;
  } catch {
    sendFailed = true;
  }

  if (sendFailed) {
    // Roll back the verification row: no email went out, so no live
    // token and no SIGNATORY_VERIFY_SENT event may claim otherwise.
    await prisma.signatoryVerificationRequest.delete({ where: { id: verify.id } });
    return NextResponse.json(
      { error: 'Could not send the verification email — please try again' },
      { status: 502 },
    );
  }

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
