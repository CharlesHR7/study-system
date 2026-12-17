import { NextRequest, NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { getFamCourse } from '@/lib/fam/courses';
import { getFamQuestions } from '@/lib/fam/questions.server';
import { courseMedalCourse } from '@/lib/courseMedals';
import { submitCourseFinal } from '@/lib/courseMedalsServer';
import { evaluateAndRecordCompletion } from '@/lib/fam/completionServer';
import type { FinalAnswer } from '@/lib/courseFinal';

export const runtime = 'nodejs';

// POST /api/fam/<slug>/final/submit — submete a Prova Final. O
// servidor RECOMPUTA o score das respostas contra o banco (a sessão
// gravada no arranque é a verdade do sorteio), fecha a sessão, atualiza
// o standing, concede as medalhas acumuladas do escalão e avisa na
// caixa. Respostas forjadas (fora do sorteio, duplicadas) são
// descartadas na recomputação (lib/courseFinal.ts).
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ course: string }> },
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { course: slug } = await params;
  const course = getFamCourse(slug);
  const reg = courseMedalCourse(slug);
  if (!course || !reg) {
    return NextResponse.json({ ok: false, error: 'Unknown course' }, { status: 404 });
  }

  const body = await req.json().catch(() => ({} as any));
  const sessionId = String(body?.sessionId ?? '').slice(0, 80);
  const rawAnswers = Array.isArray(body?.answers) ? body.answers : [];
  const answers: FinalAnswer[] = rawAnswers
    .filter(
      (a: any) =>
        a && typeof a.questionId === 'string' && typeof a.optionId === 'string',
    )
    .slice(0, 500)
    .map((a: any) => ({ questionId: a.questionId, optionId: a.optionId }));
  if (!sessionId) {
    return NextResponse.json({ ok: false, error: 'sessionId required' }, { status: 400 });
  }

  const correctById = new Map<string, string>();
  for (const mod of course.modules) {
    const qs = await getFamQuestions(slug, mod.num);
    for (const q of qs) correctById.set(q.id, q.correctOptionId);
  }

  const result = await submitCourseFinal({
    userId: user.id,
    course: slug,
    sessionId,
    answers,
    correctById,
  });

  if (result.kind === 'invalid') {
    return NextResponse.json(
      { ok: false, error: 'Session not open', reason: 'session_invalid' },
      { status: 409 },
    );
  }
  if (result.kind === 'unavailable') {
    return NextResponse.json(
      { ok: false, error: 'Final test unavailable', reason: 'unavailable' },
      { status: 503 },
    );
  }

  // Fase 1 do enquadramento FAA (16/dez/2026): uma Prova Final
  // aprovada pode fechar a régua da conclusão do curso — avalia a
  // partir dos registos do servidor e regista a conclusão se for o
  // caso. Fail-soft: nunca pode partir a submissão da prova.
  let courseComplete = false;
  try {
    const evalResult = await evaluateAndRecordCompletion(user.id, slug);
    courseComplete = evalResult?.completion != null;
  } catch {
    courseComplete = false;
  }

  return NextResponse.json({
    ok: true,
    pct: result.pct,
    correct: result.correct,
    total: result.total,
    tier: result.tier,
    newTiers: result.newTiers,
    totalAttempts: result.totalAttempts,
    position: result.position,
    passMark: reg.passMark,
    courseComplete,
  });
}
