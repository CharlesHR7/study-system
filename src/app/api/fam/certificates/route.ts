import { NextResponse } from 'next/server';

import { getSessionUser } from '@/lib/serverAuth';
import { courseCompliance } from '@/lib/fam/courseCompliance';
import {
  evaluateAndRecordCompletion,
  listCourseCompletions,
  listProgressCourseSlugs,
} from '@/lib/fam/completionServer';

export const runtime = 'nodejs';

// GET /api/fam/certificates — as conclusões de curso registadas no
// servidor do aluno (Fase 1 do enquadramento FAA, 16/dez/2026).
// Antes de listar, avalia preguiçosamente os cursos onde o aluno tem
// progresso no servidor — uma conclusão que fechou desde a última
// visita nasce aqui, sem depender da ordem das páginas visitadas.
// certificateAvailable = o curso já tem registo de conformidade
// (horas declaradas medidas); sem ele, a conclusão fica registada
// mas o certificado ainda não é emitido.
export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const slugs = await listProgressCourseSlugs(user.id);
  for (const slug of slugs) {
    await evaluateAndRecordCompletion(user.id, slug);
  }

  const completions = await listCourseCompletions(user.id);
  return NextResponse.json({
    ok: true,
    certificates: completions.map((c) => ({
      course: c.course,
      certificateId: c.certificateId,
      finalPct: c.finalPct,
      completedAt: c.completedAt,
      certificateAvailable: courseCompliance(c.course) !== null,
    })),
  });
}
