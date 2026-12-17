import { notFound } from 'next/navigation';

import { getFamCourse } from '@/lib/fam/courses';
import FamProgressSync from '@/components/fam/FamProgressSync';
import CoursePageClient from './CoursePageClient';

export default async function FamCoursePage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course: slug } = await params;
  const course = getFamCourse(slug);
  if (!course) notFound();
  return (
    <>
      {/* Sincronização do progresso com o servidor (Fase 1 FAA). */}
      <FamProgressSync courseSlug={course.slug} />
      <CoursePageClient slug={course.slug} />
    </>
  );
}
