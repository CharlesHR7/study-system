'use client';

import EntitlementGuard from '@/components/EntitlementGuard';
import LogbookClientWrapper from './LogbookClientWrapper';

export default function Page() {
  return (
    <EntitlementGuard moduleKey="s.logbook" title="S Logbook">
      <LogbookClientWrapper />
    </EntitlementGuard>
  );
}
