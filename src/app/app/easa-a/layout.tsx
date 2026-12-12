import "server-only";
import AppShell from "@/components/AppShell";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from '@/lib/routes';


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="EASA Category A"
      subtitle="EASA Part-66 licence exams — Category A (A1 · A2 · A3 · A4)"
      backHref={ROUTES.easa}
      backLabel="Back to EASA One"
      maxWidthClass="max-w-6xl"
    >
      <ModuleGate licenseId="easa-a" title="EASA Category A" backHref={ROUTES.easa}>
        {children}
      </ModuleGate>
    </AppShell>
  );
}
