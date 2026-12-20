import { notFound } from 'next/navigation';

import { getFamCourse } from '@/lib/fam/courses';
import { courseMedalCourse } from '@/lib/courseMedals';
import MuralClient from '@/components/fam/MuralClient';

// Mural do curso (K-17): ranking interno de conquistas de estudo —
// Top 20 + mais recentes, username por defeito (nome completo só com opt-in), opt-out respeitado.
export default async function FamMuralPage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course: slug } = await params;
  const course = getFamCourse(slug);
  if (!course || !courseMedalCourse(slug)) notFound();
  return <MuralClient slug={course.slug} />;
}
