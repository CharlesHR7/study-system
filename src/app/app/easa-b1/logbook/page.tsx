'use client';

import EntitlementGuard from '@/components/EntitlementGuard';
import LogbookClientWrapper from './LogbookClientWrapper';

export default function Page() {
  return (
    <EntitlementGuard moduleKey="easa-b1.logbook" title="EASA Category B1 Logbook">
      <LogbookClientWrapper />
    </EntitlementGuard>
  );
}
