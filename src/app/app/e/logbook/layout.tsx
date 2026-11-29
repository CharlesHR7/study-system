import "server-only";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from "@/lib/routes";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleGate
      licenseId="e"
      moduleId="logbook"
      title="Avionics"
      backHref={ROUTES.e}
    >
      {children}
    </ModuleGate>
  );
}
