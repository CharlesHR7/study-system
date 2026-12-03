import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isAdminEmail } from '@/lib/adminAuth';

export const runtime = 'nodejs';

// DONO APENAS — o controle mais protegido do painel (Charles, 2026-11-29):
// conceder/revogar o papel de ADMIN. O gate é isAdminEmail (ADMIN_EMAILS,
// o dono-bootstrap do env) — NÃO isSiteAdmin: um admin concedido usa o
// painel inteiro, mas não concede nem revoga admin. Cada concessão e
// revogação é uma linha na tabela AdminGrant (grantedBy/revokedBy +
// timestamps) — a tabela É o log. Nenhum segundo admin é hardcoded:
// nascem só daqui, pela mão do dono.
// F9 (Missão 4): variante LEGÍTIMA, mantida de propósito — o gate é o
// DONO (isAdminEmail do env), não isSiteAdmin; NÃO migrar para
// getAdminUser (alargaria quem pode conceder/revogar admins).
async function ownerUser() {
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
  const owner = await ownerUser();
  if (!owner) return NextResponse.json({ ok: false, error: 'Forbidden — owner only' }, { status: 403 });
  try {
    const grants = await prisma.adminGrant.findMany({
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { username: true } } },
    });
    return NextResponse.json({ ok: true, pendingSql: false, grants });
  } catch {
    return NextResponse.json({ ok: true, pendingSql: true, grants: [] });
  }
}

export async function POST(req: NextRequest) {
  const owner = await ownerUser();
  if (!owner) return NextResponse.json({ ok: false, error: 'Forbidden — owner only' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const email = String(body?.email ?? '').trim().toLowerCase();
  const note = body?.note ? String(body.note).slice(0, 200) : null;
  if (!email || !email.includes('@')) {
    return NextResponse.json({ ok: false, error: 'Valid email is required' }, { status: 400 });
  }
  if (isAdminEmail(email)) {
    return NextResponse.json(
      { ok: false, error: 'That email is already an owner via ADMIN_EMAILS — nothing to grant.' },
      { status: 400 },
    );
  }
  const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
  try {
    const already = await prisma.adminGrant.findFirst({
      where: { email, revokedAt: null },
      select: { id: true },
    });
    if (already) return NextResponse.json({ ok: true, grant: already, already: true });
    const grant = await prisma.adminGrant.create({
      data: { email, userId: existing?.id ?? null, grantedBy: owner.email, note },
    });
    return NextResponse.json({ ok: true, grant });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Admin grants need the database step first (table pending).' },
      { status: 503 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  const owner = await ownerUser();
  if (!owner) return NextResponse.json({ ok: false, error: 'Forbidden — owner only' }, { status: 403 });
  const id = req.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ ok: false, error: 'id is required' }, { status: 400 });
  try {
    await prisma.adminGrant.update({
      where: { id },
      data: { revokedAt: new Date(), revokedBy: owner.email },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Grant not found or table pending.' }, { status: 404 });
  }
}
