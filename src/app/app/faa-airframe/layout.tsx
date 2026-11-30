import "server-only";
import AppShell from "@/components/AppShell";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from '@/lib/routes';


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="FAA Airframe"
      subtitle="FAA Mechanic written exam — Airframe (AMA)"
      backHref={ROUTES.faa}
      backLabel="Back to FAA One"
      maxWidthClass="max-w-6xl"
    >
      <ModuleGate licenseId="faa-airframe" title="FAA Airframe" backHref={ROUTES.faa}>
        {children}
      </ModuleGate>
    </AppShell>
  );
}
