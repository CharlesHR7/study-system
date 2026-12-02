import "server-only";
import AppShell from "@/components/AppShell";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from '@/lib/routes';


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="Balloons"
      subtitle="Licence B — Study & Logbook"
      backHref="/app"
      backLabel="Back to the Lobby"
      maxWidthClass="max-w-6xl"
    >
      <ModuleGate licenseId="balloons" title="Balloons" backHref={ROUTES.appHome}>
        {children}
      </ModuleGate>
    </AppShell>
  );
}
