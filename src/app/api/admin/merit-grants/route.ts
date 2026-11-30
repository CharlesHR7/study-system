import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { isMeritKind, meritWorld, type MeritKind } from '@/lib/merit';
import { deleteMeritEvent, grantMeritEvent, listRecentMeritEvents } from '@/lib/meritServer';

export const runtime = 'nodejs';

// Admin: concessão manual de mérito pros caminhos que NÃO são
// automáticos — 'question' (questão contribuída aceita no banco) e
// 'exam_result' (resultado real de prova compartilhado e aceito, ex.:
// via um EXAM_REPORT no feedback). Hoje esses dois eventos NÃO nascem
// de nenhum fluxo estruturado do app: a concessão é esta rota (e a
// página /app/admin/merit), que grava o evento e avisa o usuário na
// caixa de notificações dele, já com a posição no ranking se ele
// entrar no quadro. O caminho 'exam' (>90% no app) é automático e NÃO
// é concedido por aqui.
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
  const events = await listRecentMeritEvents(50);
  return NextResponse.json({ ok: true, events });
}

export async function POST(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const email = String(body?.email ?? '').trim().toLowerCase();
  const world = String(body?.world ?? '');
  const kind = body?.kind as MeritKind;
  const note = body?.note ? String(body.note).slice(0, 200) : null;

  if (!email || !email.includes('@')) {
    return NextResponse.json({ ok: false, error: 'Valid email is required' }, { status: 400 });
  }
  if (!meritWorld(world)) {
    return NextResponse.json({ ok: false, error: 'Unknown licence world' }, { status: 400 });
  }
  if (!isMeritKind(kind) || kind === 'exam') {
    return NextResponse.json(
      { ok: false, error: "kind must be 'question' or 'exam_result' (exam merit is automatic)" },
      { status: 400 },
    );
  }

  const target = await prisma.user.findUnique({ where: { email } });
  if (!target) {
    return NextResponse.json(
      { ok: false, error: 'No account with that email yet — merit attaches to an account.' },
      { status: 404 },
    );
  }

  const res = await grantMeritEvent({ userId: target.id, world, kind, note });
  if (!res.recorded) {
    return NextResponse.json(
      { ok: false, error: 'Could not record (the MeritEvent table may still be pending in production).', pendingSql: true },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true, standing: res.standing });
}

export async function DELETE(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  const id = req.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ ok: false, error: 'id is required' }, { status: 400 });
  const removed = await deleteMeritEvent(id);
  return NextResponse.json({ ok: true, removed });
}
