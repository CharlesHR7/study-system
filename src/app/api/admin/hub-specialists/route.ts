import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { getHubAircraftList } from '@/lib/hub/aircraft';

export const runtime = 'nodejs';

// Admin: designa e revoga Especialistas do Hub One por aeronave
// (Charles, 2026-11-29 — o caminho que faltava pro dono: antes o
// Specialist só nascia de 5 soluções validadas). A designação é por
// e-mail (como o ReviewerGrant): vale mesmo antes da conta existir.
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

export async function GET() {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  try {
    const grants = await prisma.hubSpecialistGrant.findMany({
      orderBy: [{ aircraft: 'asc' }, { createdAt: 'desc' }],
      include: { user: { select: { username: true } } },
    });
    return NextResponse.json({ ok: true, pendingSql: false, grants });
  } catch {
    // Tabela ainda não existe (SQL pendente) — a página mostra o aviso.
    return NextResponse.json({ ok: true, pendingSql: true, grants: [] });
  }
}

export async function POST(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const aircraft = String(body?.aircraft ?? '').trim();
  const note = body?.note ? String(body.note).slice(0, 200) : null;

  // A pessoa pode ser indicada por e-mail OU por nome de usuário.
  let email = String(body?.email ?? '').trim().toLowerCase();
  const username = String(body?.username ?? '').trim();
  let userId: string | null = null;
  if (!email && username) {
    const byName = await prisma.user.findFirst({
      where: { username: { equals: username, mode: 'insensitive' } },
      select: { id: true, email: true },
    });
    if (!byName) {
      return NextResponse.json({ ok: false, error: `No account with username "${username}".` }, { status: 404 });
    }
    email = byName.email.toLowerCase();
    userId = byName.id;
  }
  if (!email || !email.includes('@')) {
    return NextResponse.json({ ok: false, error: 'A valid email (or a username) is required.' }, { status: 400 });
  }
  if (!userId) {
    const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    userId = existing?.id ?? null;
  }

  const spaces = await getHubAircraftList();
  if (!spaces.some((s) => s.slug === aircraft)) {
    return NextResponse.json({ ok: false, error: `Unknown aircraft space: ${aircraft}` }, { status: 400 });
  }

  try {
    const already = await prisma.hubSpecialistGrant.findFirst({
      where: {
        email,
        aircraft,
        revokedAt: null,
        OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
      },
      select: { id: true },
    });
    if (already) {
      return NextResponse.json({ ok: true, grant: already, already: true });
    }
    const grant = await prisma.hubSpecialistGrant.create({
      data: { email, userId, aircraft, grantedBy: admin.email, note },
    });
    return NextResponse.json({ ok: true, grant });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Specialist designations need the database step first (table pending).' },
      { status: 503 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  const id = req.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ ok: false, error: 'id is required' }, { status: 400 });
  try {
    await prisma.hubSpecialistGrant.update({
      where: { id },
      data: { revokedAt: new Date(), revokedBy: admin.email },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Grant not found or table pending.' }, { status: 404 });
  }
}
