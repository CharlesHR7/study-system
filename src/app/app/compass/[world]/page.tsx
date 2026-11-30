import { notFound } from 'next/navigation';

import { compassWorld } from '@/lib/compass';
import CompassWorldClient from './CompassWorldClient';

export default async function CompassWorldPage({
  params,
}: {
  params: Promise<{ world: string }>;
}) {
  const { world } = await params;
  if (!compassWorld(world)) notFound();
  return <CompassWorldClient worldKey={world} />;
}
