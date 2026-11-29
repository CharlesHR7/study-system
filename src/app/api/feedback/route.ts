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
  const items = await prisma.feedback.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
  });
  return NextResponse.json({ ok: true, items });
}
