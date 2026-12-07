import { NextRequest, NextResponse } from 'next/server';

import { getSessionUser, getUserAccess } from '@/lib/serverAuth';
import { getFamCourse } from '@/lib/fam/courses';
import { getFamQuestions } from '@/lib/fam/questions.server';
import { courseMedalCourse } from '@/lib/courseMedals';
import { stratifiedDraw } from '@/lib/courseFinal';
import { startCourseFinal } from '@/lib/courseMedalsServer';

export const runtime = 'nodejs';

// POST /api/fam/<slug>/final/start — abre (ou retoma) a Prova Final
// de um curso com Medalhas de Curso (K-17). O sorteio é feito e
// GRAVADO no servidor; a resposta leva as questões SEM a resposta
// certa nem a explicação — a correção é recomputada no servidor na
// submissão, o cliente nunca declara nota.
//
// Portas: sessão válida · acesso completo ao curso (no HF1, a conta
// registada do período fundador, Alternativa F) · curso concluído
// NESTE APARELHO (a conclusão dos cursos vive no aparelho — regra
// documentada em lib/fam/completion.ts; o cliente afirma e o
// servidor regista a sessão sobre essa afirmação; a integridade da
// medalha vem da prova, não da afirmação).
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

  const access = await getUserAccess(user);
  if (access.famTiers[course.product] !== 'premium') {
    return NextResponse.json(
      { ok: false, error: 'Locked for your current plan' },
      { status: 403 },
    );
  }

  const body = await req.json().catch(() => ({} as any));
  if (body?.completed !== true) {
    return NextResponse.json(
      { ok: false, error: 'Course not completed', reason: 'not_completed' },
      { status: 403 },
    );
  }

  // Pools por módulo (só ids) + mapa id→questão pra montar a folha.
  const pools: { moduleId: string; questionIds: string[] }[] = [];
  const byId = new Map<string, any>();
  for (const mod of course.modules) {
    const qs = await getFamQuestions(slug, mod.num);
    pools.push({ moduleId: mod.id, questionIds: qs.map((q) => q.id) });
    for (const q of qs) byId.set(q.id, q);
  }

  const result = await startCourseFinal({
    userId: user.id,
    course: slug,
    drawIds: () => stratifiedDraw(pools, reg.perModule),
  });

  if (result.kind === 'cooldown') {
    return NextResponse.json(
      { ok: false, error: 'Too soon', reason: 'cooldown', retryAt: result.retryAt.toISOString() },
      { status: 429 },
    );
  }
  if (result.kind === 'unavailable') {
    return NextResponse.json(
      { ok: false, error: 'Final test unavailable', reason: 'unavailable' },
      { status: 503 },
    );
  }

  // Folha da prova: enunciado + opções, SEM correctOptionId,
  // explicação ou referências (nada que entregue a resposta).
  const questions = result.questionIds
    .map((id) => byId.get(id))
    .filter(Boolean)
    .map((q: any) => ({
      id: q.id,
      stem: q.stem,
      questionType: q.questionType ?? 'single_choice',
      options: (q.options ?? []).map((o: any) => ({ id: o.id, text: o.text })),
    }));

  return NextResponse.json({
    ok: true,
    sessionId: result.sessionId,
    resumed: result.kind === 'resumed',
    total: questions.length,
    questions,
  });
}
