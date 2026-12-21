import { NextResponse } from 'next/server';

import { getSessionUser, getUserAccess, canAccessFamModule } from '@/lib/serverAuth';
import { getFamCourse, parseFamModuleParam } from '@/lib/fam/courses';
import { isDemoFamProduct } from '@/lib/fam/foundingAccess';
import { getFamQuestions } from '@/lib/fam/questions.server';

// GET /api/fam/<slug>/questions?module=02
//
// Serves one FAM One module's questions to a user allowed to access
// that module: the course's premium (purchase / reviewer grant /
// admin) — os módulos grátis 0–1 fecharam a 21/dez/2026. EXCEÇÃO
// DEMO (decisão do dono, 21/dez/2026 02:21): o curso demo da casa
// (Human Factors One) serve a prática também a visitantes ANÓNIMOS,
// como a demo do Module 9 da Lockwire — conta só é precisa para
// guardar progresso e para a prova final registada, que continuam a
// exigir sessão nas rotas próprias. Replaces the old static
// client-side bank import (audit A2).
export async function GET(
  req: Request,
  { params }: { params: Promise<{ course: string }> },
) {
  const { course: slug } = await params;
  const course = getFamCourse(slug);
  if (!course) {
    return NextResponse.json({ ok: false, error: 'Unknown course' }, { status: 404 });
  }

  const { searchParams } = new URL(req.url);
  const num = parseFamModuleParam(course, String(searchParams.get('module') ?? ''));
  if (num === null) {
    return NextResponse.json({ ok: false, error: 'Unknown module' }, { status: 404 });
  }

  const user = await getSessionUser();
  if (!user) {
    if (isDemoFamProduct(course.product)) {
      return NextResponse.json({ ok: true, questions: await getFamQuestions(slug, num) });
    }
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const access = await getUserAccess(user);
  if (!canAccessFamModule(access, course, num)) {
    return NextResponse.json({ ok: false, error: 'Locked for your current plan' }, { status: 403 });
  }

  return NextResponse.json({ ok: true, questions: await getFamQuestions(slug, num) });
}
