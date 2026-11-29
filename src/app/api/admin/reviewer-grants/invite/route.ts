import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { sendModeratorInvite } from '@/lib/moderatorInvite';

// Admin: (re)envia o e-mail de convite de moderador para uma concessão ativa.
async function adminUser() {
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return null;
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return null;
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user || !(await isSiteAdmin(user.email))) return null;
  return user;
}

export async function POST(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const email = String(body?.email ?? '').trim().toLowerCase();
  if (!email || !email.includes('@')) {
    return NextResponse.json({ ok: false, error: 'Valid email is required' }, { status: 400 });
  }

  const grant = await prisma.reviewerGrant.findFirst({
    where: { email, revokedAt: null, expiresAt: { gt: new Date() } },
    orderBy: { createdAt: 'desc' },
  });
  if (!grant) {
    return NextResponse.json({ ok: false, error: 'No active grant for this email' }, { status: 404 });
  }

  const invite = await sendModeratorInvite(grant.email, grant.expiresAt);
  if (!invite.ok) {
    return NextResponse.json({ ok: false, error: invite.error ?? 'Email failed' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
