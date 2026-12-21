import React from 'react';

import AppShell from '@/components/AppShell';
import ModuleGate from '@/lib/ModuleGate';
import { ROUTES } from '@/lib/routes';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      titleKey="shlStructures"
      subtitleKey="shlStructuresSub"
      backHref={ROUTES.appHome}
      backLabelKey="bkBackToStudentHome"
    >
      <ModuleGate
        licenseId="s"
        title="S Rating — Structures"
        backHref={ROUTES.appHome}
      >
        {children}
      </ModuleGate>
    </AppShell>
  );
}
