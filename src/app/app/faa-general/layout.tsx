import "server-only";
import AppShell from "@/components/AppShell";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from '@/lib/routes';


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="FAA General"
      subtitle="FAA Mechanic written exam — General (AMG)"
      backHref={ROUTES.faa}
      backLabel="Back to FAA One"
      maxWidthClass="max-w-6xl"
    >
      <ModuleGate licenseId="faa-general" title="FAA General" backHref={ROUTES.faa}>
        {children}
      </ModuleGate>
    </AppShell>
  );
}
