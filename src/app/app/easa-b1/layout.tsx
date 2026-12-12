import "server-only";
import AppShell from "@/components/AppShell";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from '@/lib/routes';


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="EASA Category B1"
      subtitle="EASA Part-66 licence exams — Category B1 (B1.1 · B1.2 · B1.3 · B1.4)"
      backHref={ROUTES.easa}
      backLabel="Back to EASA One"
      maxWidthClass="max-w-6xl"
    >
      <ModuleGate licenseId="easa-b1" title="EASA Category B1" backHref={ROUTES.easa}>
        {children}
      </ModuleGate>
    </AppShell>
  );
}
