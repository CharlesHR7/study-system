'use client';

import EntitlementGuard from '@/components/EntitlementGuard';
import LogbookClientWrapper from './LogbookClientWrapper';

export default function Page() {
  return (
    <EntitlementGuard moduleKey="easa-b3.logbook" title="EASA Category B3 Logbook">
      <LogbookClientWrapper />
    </EntitlementGuard>
  );
}
