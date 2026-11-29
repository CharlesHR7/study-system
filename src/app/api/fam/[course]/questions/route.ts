import { NextResponse } from 'next/server';

import { getSessionUser, getUserAccess, canAccessFamModule } from '@/lib/serverAuth';
import { getFamCourse, parseFamModuleParam } from '@/lib/fam/courses';
import { getFamQuestions } from '@/lib/fam/questions.server';

// GET /api/fam/<slug>/questions?module=02
//
// Serves one FAM One module's questions ONLY to a logged-in user allowed
// to access that module: free modules (00+01) for any account; paid
// modules only for that course's premium (purchase / reviewer grant /
// admin). Replaces the old static client-side bank import (audit A2).
export async function GET(
  req: Request,
  { params }: { params: Promise<{ course: string }> },
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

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

  const access = await getUserAccess(user);
  if (!canAccessFamModule(access, course, num)) {
    return NextResponse.json({ ok: false, error: 'Locked for your current plan' }, { status: 403 });
  }

  return NextResponse.json({ ok: true, questions: await getFamQuestions(slug, num) });
}
