'use client';

import EntitlementGuard from '@/components/EntitlementGuard';
import LogbookClientWrapper from './LogbookClientWrapper';

export default function Page() {
  return (
    <EntitlementGuard moduleKey="easa-b2.logbook" title="EASA Category B2 Logbook">
      <LogbookClientWrapper />
    </EntitlementGuard>
  );
}
