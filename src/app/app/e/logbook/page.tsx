'use client';

import EntitlementGuard from '@/components/EntitlementGuard';
import LogbookClientWrapper from './LogbookClientWrapper';

export default function Page() {
  return (
    <EntitlementGuard moduleKey="e.logbook" title="E Logbook">
      <LogbookClientWrapper />
    </EntitlementGuard>
  );
}
