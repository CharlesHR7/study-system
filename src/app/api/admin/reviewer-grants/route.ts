import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isAdminEmail } from '@/lib/adminAuth';
import { sendModeratorInvite } from '@/lib/moderatorInvite';

// Admin: concede, lista e revoga acessos temporários de validador.
async function adminUser() {
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return null;
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return null;
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user || !isAdminEmail(user.email)) return null;
  return user;
}

export async function GET() {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  const grants = await prisma.reviewerGrant.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json({ ok: true, grants });
}

export async function POST(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const email = String(body?.email ?? '').trim().toLowerCase();
  if (!email || !email.includes('@')) {
    return NextResponse.json({ ok: false, error: 'Valid email is required' }, { status: 400 });
  }
  const days = Math.min(365, Math.max(1, Number(body?.days ?? 30) || 30));
  const note = body?.note ? String(body.note).slice(0, 200) : null;

  const existing = await prisma.user.findUnique({ where: { email } });
  const grant = await prisma.reviewerGrant.create({
    data: {
      email,
      userId: existing?.id ?? null,
      note,
      grantedBy: admin.email,
      expiresAt: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
    },
  });
  const invite = await sendModeratorInvite(grant.email, grant.expiresAt);
  return NextResponse.json({ ok: true, grant, inviteSent: invite.ok, inviteError: invite.ok ? undefined : invite.error });
}

export async function DELETE(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  const id = req.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ ok: false, error: 'id is required' }, { status: 400 });
  await prisma.reviewerGrant.update({ where: { id }, data: { revokedAt: new Date() } });
  return NextResponse.json({ ok: true });
}
