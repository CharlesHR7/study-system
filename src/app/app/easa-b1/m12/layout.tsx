import "server-only";
import ModuleGate from "@/lib/ModuleGate";

// Passthrough: o layout da licença já renderiza o AppShell; aqui só a
// guarda do módulo (flags) — mesmo padrão dos módulos AME.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleGate
      licenseId="easa-b1"
      moduleId="m12"
      title="EASA Category B1"
      backHref="/app/easa-b1"
    >
      {children}
    </ModuleGate>
  );
}
