import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { getMyCourseMedals } from '@/lib/courseMedalsServer';

export const runtime = 'nodejs';

// GET /api/course-medals/me — a vitrine de Medalhas de Curso do
// aluno: por curso, TODAS as medalhas que guarda (a coleção acumula
// — um escalão superior concede os inferiores) + a sua melhor nota.
// Fail-soft: sem as tabelas, vitrine vazia.
export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const medals = await getMyCourseMedals(user.id);
  return NextResponse.json({ ok: true, medals });
}
