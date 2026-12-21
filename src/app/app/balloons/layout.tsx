import "server-only";
import AppShell from "@/components/AppShell";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from '@/lib/routes';


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      titleKey="shlBalloons"
      subtitleKey="shlBalloonsSub"
      backHref="/app"
      backLabelKey="bkBackToStudentHome"
      maxWidthClass="max-w-6xl"
    >
      <ModuleGate licenseId="balloons" title="Balloons" backHref={ROUTES.appHome}>
        {children}
      </ModuleGate>
    </AppShell>
  );
}
