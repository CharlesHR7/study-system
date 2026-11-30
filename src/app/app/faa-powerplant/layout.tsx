import "server-only";
import AppShell from "@/components/AppShell";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from '@/lib/routes';


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="FAA Powerplant"
      subtitle="FAA Mechanic written exam — Powerplant (AMP)"
      backHref={ROUTES.faa}
      backLabel="Back to FAA One"
      maxWidthClass="max-w-6xl"
    >
      <ModuleGate licenseId="faa-powerplant" title="FAA Powerplant" backHref={ROUTES.faa}>
        {children}
      </ModuleGate>
    </AppShell>
  );
}
