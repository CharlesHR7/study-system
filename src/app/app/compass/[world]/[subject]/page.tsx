import { notFound } from 'next/navigation';

import { compassSubject } from '@/lib/compass';
import CompassSubjectClient from './CompassSubjectClient';

export default async function CompassSubjectPage({
  params,
}: {
  params: Promise<{ world: string; subject: string }>;
}) {
  const { world, subject } = await params;
  if (!compassSubject(world, subject)) notFound();
  return <CompassSubjectClient worldKey={world} subjectKey={subject} />;
}
