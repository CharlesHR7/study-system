import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { getFamCourse } from '@/lib/fam/courses';
import { courseMedalCourse } from '@/lib/courseMedals';
import { getCourseBoard } from '@/lib/courseMedalsServer';

export const runtime = 'nodejs';

// GET /api/fam/<slug>/mural — o Mural completo do curso (K-17):
// Top 20 de todos os tempos + 10 mais recentes + o standing do
// próprio aluno. Username por defeito, nome completo só com opt-in; quem fez opt-out dos rankings
// (MeritVisibility) não aparece — as medalhas dele continuam na
// vitrine privada. Fail-soft: sem as tabelas, quadro vazio.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ course: string }> },
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { course: slug } = await params;
  if (!getFamCourse(slug) || !courseMedalCourse(slug)) {
    return NextResponse.json({ ok: false, error: 'Unknown course' }, { status: 404 });
  }

  const board = await getCourseBoard(slug, user.id);
  return NextResponse.json({ ok: true, board });
}
