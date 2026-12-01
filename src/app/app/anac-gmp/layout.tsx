import "server-only";
import AppShell from "@/components/AppShell";
import ModuleGate from "@/lib/ModuleGate";
import ForcePtBr from "@/components/anac/ForcePtBr";
import { ROUTES } from '@/lib/routes';


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="ANAC GMP"
      subtitle="Exame teórico do MMA — Habilitação Grupo Motopropulsor (GMP)"
      backHref={ROUTES.anac}
      backLabel="Voltar ao ANAC One"
      maxWidthClass="max-w-6xl"
    >
      <ModuleGate licenseId="anac-gmp" title="ANAC GMP" backHref={ROUTES.anac}>
        <ForcePtBr />
        {children}
      </ModuleGate>
    </AppShell>
  );
}
