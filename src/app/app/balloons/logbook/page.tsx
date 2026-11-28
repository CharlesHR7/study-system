'use client';

import EntitlementGuard from '@/components/EntitlementGuard';
import LogbookClientWrapper from './LogbookClientWrapper';

export default function Page() {
  return (
    <EntitlementGuard moduleKey="balloons.logbook" title="Balloons Logbook">
      <LogbookClientWrapper />
    </EntitlementGuard>
  );
}
