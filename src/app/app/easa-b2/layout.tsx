import "server-only";
import AppShell from "@/components/AppShell";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from '@/lib/routes';


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="EASA Category B2"
      subtitle="EASA Part-66 licence exams — Category B2 (B2 · B2L)"
      backHref={ROUTES.easa}
      backLabel="Back to EASA One"
      maxWidthClass="max-w-6xl"
    >
      <ModuleGate licenseId="easa-b2" title="EASA Category B2" backHref={ROUTES.easa}>
        {children}
      </ModuleGate>
    </AppShell>
  );
}
