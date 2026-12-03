import { prisma } from '@/lib/prisma';
import { getAdminUser } from '@/lib/serverAuth';
import { NextRequest, NextResponse } from 'next/server';
import { sendModeratorInvite } from '@/lib/moderatorInvite';

// Admin: (re)envia o e-mail de convite de moderador para uma concessão ativa.
// F9 (Missão 4): adminUser() era uma cópia byte-idêntica em 7 rotas
// admin — agora é o helper partilhado getAdminUser (serverAuth):
// sessão→BD→expiração→isSiteAdmin. Os chamadores usam só o gate e
// admin.email, que é o que o helper devolve.
const adminUser = getAdminUser;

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
