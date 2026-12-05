import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashToken } from '@/lib/token';
import { canonicalizeSignatureSvg } from '@/lib/signature-svg';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });

  const token = String(body.token || '').trim();
  const signatureSvg = String(body.signatureSvg || '').trim();

  if (!token || !signatureSvg) {
    return NextResponse.json({ error: 'Missing token or signatureSvg' }, { status: 400 });
  }

  // CRIT-4 (Block 2): fail-closed canonical reconstruction — only a
  // signature the real pads could have produced is accepted, and only
  // its canonical form is ever stored (never the raw input).
  const canonical = canonicalizeSignatureSvg(signatureSvg);
  if (!canonical) {
    return NextResponse.json({ error: 'signatureSvg is not a valid signature SVG' }, { status: 400 });
  }

  const reqRow =
    (await prisma.signatoryVerificationRequest.findUnique({
      where: { token },
      include: { signatory: true },
    })) ??
    (await prisma.signatoryVerificationRequest.findUnique({
      where: { tokenHash: hashToken(token) },
      include: { signatory: true },
    }));

  if (!reqRow) return NextResponse.json({ error: 'Invalid token' }, { status: 404 });
  if (reqRow.status !== 'SENT') return NextResponse.json({ error: 'Token already used/expired' }, { status: 400 });
  if (reqRow.expiresAt.getTime() < Date.now()) {
    await prisma.signatoryVerificationRequest.update({
      where: { id: reqRow.id },
      data: { status: 'EXPIRED' },
    });
    return NextResponse.json({ error: 'Token expired' }, { status: 400 });
  }

  await prisma.signatory.update({
    where: { id: reqRow.signatoryId },
    data: { signatureSvg: canonical, status: 'VERIFIED' },
  });

  await prisma.signatoryVerificationRequest.update({
    where: { id: reqRow.id },
    data: { status: 'USED', usedAt: new Date() },
  });

  await prisma.auditEvent.create({
    data: {
      logbookId: reqRow.signatory.logbookId,
      type: 'SIGNATORY_VERIFIED',
      message: `Signatory slot ${reqRow.signatory.slotNumber} verified`,
    },
  });

  return NextResponse.json({ ok: true });
}
