import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { getFamCourse } from '@/lib/fam/courses';
import { courseMedalCourse } from '@/lib/courseMedals';
import { getCourseBoard, getMyCourseFinalStatus } from '@/lib/courseMedalsServer';

export const runtime = 'nodejs';

// GET /api/fam/<slug>/final/status — o estado do próprio aluno
// (medalhas que guarda, melhor nota, próxima tentativa, sessão aberta)
// + o quadro compacto do curso (Top 5 + 5 recentes) pro cartão da
// página do curso. Fail-soft: sem as tabelas, vem tudo vazio.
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

  const [status, board] = await Promise.all([
    getMyCourseFinalStatus(user.id, slug),
    getCourseBoard(slug, user.id),
  ]);

  return NextResponse.json({
    ok: true,
    status,
    board: { top: board.top.slice(0, 5), recent: board.recent.slice(0, 5) },
  });
}
