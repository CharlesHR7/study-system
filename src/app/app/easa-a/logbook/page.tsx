'use client';

import EntitlementGuard from '@/components/EntitlementGuard';
import LogbookClientWrapper from './LogbookClientWrapper';

export default function Page() {
  return (
    <EntitlementGuard moduleKey="easa-a.logbook" title="EASA Category A Logbook">
      <LogbookClientWrapper />
    </EntitlementGuard>
  );
}
