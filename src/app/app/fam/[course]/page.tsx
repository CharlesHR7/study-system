import { notFound } from 'next/navigation';

import { getFamCourse } from '@/lib/fam/courses';
import CoursePageClient from './CoursePageClient';

export default async function FamCoursePage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course: slug } = await params;
  const course = getFamCourse(slug);
  if (!course) notFound();
  return <CoursePageClient slug={course.slug} />;
}
