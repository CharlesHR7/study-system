import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';

const TYPES = ['QUESTION_REPORT', 'EXAM_REPORT', 'GENERAL'];

async function currentUser() {
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return null;
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return null;
  return prisma.user.findUnique({ where: { id: session.userId } });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({} as any));
  const type = String(body?.type ?? '');
  if (!TYPES.includes(type)) {
    return NextResponse.json({ ok: false, error: 'Invalid type' }, { status: 400 });
  }
  const message = String(body?.message ?? '').trim();
  const topicsSeen = String(body?.topicsSeen ?? '').trim();
  const missingTopics = String(body?.missingTopics ?? '').trim();
  if (!message && !topicsSeen && !missingTopics) {
    return NextResponse.json({ ok: false, error: 'Message is required' }, { status: 400 });
  }

  const user = await currentUser();

  const fb = await prisma.feedback.create({
    data: {
      type,
      userId: user?.id ?? null,
      questionId: body?.questionId ? String(body.questionId).slice(0, 80) : null,
      licence: body?.licence ? String(body.licence).slice(0, 20) : null,
      examDate: body?.examDate ? String(body.examDate).slice(0, 20) : null,
      passed: typeof body?.passed === 'boolean' ? body.passed : null,
      score: body?.score ? String(body.score).slice(0, 20) : null,
      topicsSeen: topicsSeen || null,
      missingTopics: missingTopics || null,
      message: message || '(exam report)',
    },
  });

  return NextResponse.json({ ok: true, id: fb.id });
}

export async function GET() {
  const user = await currentUser();
  if (!user || !(await isSiteAdmin(user.email))) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }
  // NF-01: a página /app/admin/feedback consome esta lista — inclui o
  // autor (email/username da conta, quando o envio foi feito logado)
  // para o admin saber quem reportou sem cruzar userId à mão.
  const items = await prisma.feedback.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: { user: { select: { email: true, username: true } } },
  });
  return NextResponse.json({ ok: true, items });
}

// NF-01: marcar um feedback como tratado (NEW → DONE) ou reabri-lo
// (DONE → NEW). Vive NESTA rota (e não em /api/admin/*) porque é a
// mesma recurso/colecção do GET admin acima e reutiliza o mesmo gate
// (sessão-BD + isSiteAdmin); as rotas /api/admin/* são colecções
// próprias sem GET público irmão. Sem migração: Feedback.status já
// existe com default "NEW".
export async function PATCH(req: NextRequest) {
  const user = await currentUser();
  if (!user || !(await isSiteAdmin(user.email))) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }
  const body = await req.json().catch(() => ({} as any));
  const id = String(body?.id ?? '').trim();
  const status = String(body?.status ?? '');
  if (!id) {
    return NextResponse.json({ ok: false, error: 'id is required' }, { status: 400 });
  }
  if (status !== 'NEW' && status !== 'DONE') {
    return NextResponse.json({ ok: false, error: 'status must be NEW or DONE' }, { status: 400 });
  }
  const existing = await prisma.feedback.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: 'Feedback not found' }, { status: 404 });
  }
  const item = await prisma.feedback.update({
    where: { id },
    data: { status },
    include: { user: { select: { email: true, username: true } } },
  });
  return NextResponse.json({ ok: true, item });
}
