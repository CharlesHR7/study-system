import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateRawToken, hashToken } from '@/lib/token';
import { resend } from '@/lib/resend';
import {
  getSessionUser,
  getOwnedLogbook,
  getUserAccess,
  canUseLogbookFeatures,
  LOGBOOK_FEATURES_LOCKED_ERROR,
} from '@/lib/serverAuth';

// Pre-launch audit A3: sending a verification invite requires a session
// AND ownership of the signatory's logbook, and the token is now stored
// HASHED only (the raw token exists solely in the emailed link), matching
// the legacy family's pattern. The verify route accepts the hash lookup,
// so the flow is unchanged for the signatory.
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });

  const signatoryId = String(body.signatoryId || '').trim();
  if (!signatoryId) return NextResponse.json({ error: 'Missing signatoryId' }, { status: 400 });

  const signatory = await prisma.signatory.findUnique({ where: { id: signatoryId } });
  if (!signatory) return NextResponse.json({ error: 'Signatory not found' }, { status: 404 });

  const { logbook, owned } = await getOwnedLogbook(user.id, signatory.logbookId);
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Modelo do dono (12/dez/2026): verificar signatário faz parte da
  // gestão de signatários — exige passe. Gate no servidor.
  const access = await getUserAccess(user);
  if (!canUseLogbookFeatures(access, logbook?.licenceKey)) {
    return NextResponse.json(
      { error: LOGBOOK_FEATURES_LOCKED_ERROR },
      { status: 403 },
    );
  }

  const email = (signatory.email || '').trim();
  if (!email) return NextResponse.json({ error: 'Signatory email missing' }, { status: 400 });

  // gera token (bruto só no link; no banco fica o hash)
  const token = generateRawToken();
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7); // 7 dias

  await prisma.signatoryVerificationRequest.create({
    data: {
      signatoryId: signatory.id,
      token: null,
      tokenHash: hashToken(token),
      expiresAt,
      status: 'SENT',
    },
  });

  await prisma.signatory.update({
    where: { id: signatory.id },
    data: { status: 'PENDING' },
  });

  await prisma.auditEvent.create({
    data: {
      logbookId: signatory.logbookId,
      type: 'SIGNATORY_VERIFY_SENT',
      message: `Verification email sent to slot ${signatory.slotNumber} (${email})`,
    },
  });

  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '');
  const verifyUrl = `${baseUrl}/signatory/verify/${token}`;
  const from = process.env.RESEND_FROM || 'Hangar 101 <no-reply@hangar101.app>';

  await resend.emails.send({
    from,
    to: email,
    subject: 'AME ONE — Signatory verification',
    html: `
      <p>Hello ${signatory.name || ''},</p>
      <p>Please verify your signatory profile and provide your signature for AME ONE.</p>
      <p><a href="${verifyUrl}">Open verification link</a></p>
      <p>This link expires in 7 days.</p>
    `,
  });

  return NextResponse.json({ ok: true });
}
