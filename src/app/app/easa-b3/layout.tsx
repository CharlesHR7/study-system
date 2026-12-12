import "server-only";
import AppShell from "@/components/AppShell";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from '@/lib/routes';


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="EASA Category B3"
      subtitle="EASA Part-66 licence exams — Category B3 (Piston aeroplanes ≤ 2 000 kg)"
      backHref={ROUTES.easa}
      backLabel="Back to EASA One"
      maxWidthClass="max-w-6xl"
    >
      <ModuleGate licenseId="easa-b3" title="EASA Category B3" backHref={ROUTES.easa}>
        {children}
      </ModuleGate>
    </AppShell>
  );
}
