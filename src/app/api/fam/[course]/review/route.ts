import { NextResponse } from 'next/server';

import { getSessionUser, getUserAccess } from '@/lib/serverAuth';
import { getFamCourse } from '@/lib/fam/courses';
import { getFamQuestions } from '@/lib/fam/questions.server';
import { courseMedalCourse } from '@/lib/courseMedals';
import { stratifiedDraw } from '@/lib/courseFinal';

export const runtime = 'nodejs';

/** Questões de aquecimento por módulo (8 módulos × 2 = 16 no INSP1). */
const WARMUP_PER_MODULE = 2;

// GET /api/fam/<slug>/review — quiz de AQUECIMENTO pré-Prova Final
// (camada de revisão ao modelo da referência, decisão do proprietário
// 16/dez/2026 22:42): sorteio estratificado do banco do curso, COM
// resposta certa e explicações, porque é treino formativo — o aluno
// vê o feedback pergunta a pergunta. NADA é gravado: sem sessão, sem
// nota, sem efeito na Prova Final, nas medalhas ou no intervalo de
// 24 h. É a mesma fronteira técnica dos testes rápidos de lição
// (banco servido ao cliente autenticado com direito ao módulo); a
// Prova Final continua a ser o único instrumento corrigido no
// servidor. Portas: sessão válida + acesso premium ao curso (o mesmo
// patamar que a Prova Final exige para abrir).
export async function GET(
  _req: Request,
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

  const pools: { moduleId: string; questionIds: string[] }[] = [];
  const byId = new Map<string, any>();
  for (const mod of course.modules) {
    const qs = await getFamQuestions(slug, mod.num);
    pools.push({ moduleId: mod.id, questionIds: qs.map((q) => q.id) });
    for (const q of qs) byId.set(q.id, q);
  }

  const drawn = stratifiedDraw(pools, WARMUP_PER_MODULE);
  const questions = drawn
    .map((id) => byId.get(id))
    .filter(Boolean)
    .map((q: any) => ({
      id: q.id,
      stem: q.stem,
      options: (q.options ?? []).map((o: any) => ({ id: o.id, text: o.text })),
      correctOptionId: q.correctOptionId,
      explanation: q.explanation ?? null,
    }));

  return NextResponse.json(
    { ok: true, total: questions.length, questions },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
