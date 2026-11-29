import "server-only";
import ModuleGate from "@/lib/ModuleGate";
import { ROUTES } from "@/lib/routes";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleGate
      licenseId="s"
      moduleId="logbook"
      title="S Rating — Structures"
      backHref={ROUTES.s}
    >
      {children}
    </ModuleGate>
  );
}
