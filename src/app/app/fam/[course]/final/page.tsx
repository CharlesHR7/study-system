import { notFound } from 'next/navigation';

import { getFamCourse } from '@/lib/fam/courses';
import { courseMedalCourse } from '@/lib/courseMedals';
import FinalExamClient from '@/components/fam/FinalExamClient';

// Prova Final do curso (K-17): só existe nos cursos com Medalhas de
// Curso (Fase 1: Human Factors One). A sessão é sorteada e corrigida
// no servidor — ver /api/fam/<slug>/final/*.
export default async function FamFinalTestPage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course: slug } = await params;
  const course = getFamCourse(slug);
  if (!course || !courseMedalCourse(slug)) notFound();
  return <FinalExamClient slug={course.slug} />;
}
