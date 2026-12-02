import { notFound } from 'next/navigation';

import { loadCompassSheet } from '@/lib/compassSheets.server';
import CompassSheetClient from './CompassSheetClient';

export default async function CompassSheetPage({
  params,
}: {
  params: Promise<{ sheet: string }>;
}) {
  const { sheet } = await params;
  const loaded = await loadCompassSheet(sheet);
  if (!loaded) notFound();
  return (
    <CompassSheetClient
      id={loaded.meta.id}
      title={loaded.meta.title}
      blocks={loaded.blocks}
    />
  );
}
