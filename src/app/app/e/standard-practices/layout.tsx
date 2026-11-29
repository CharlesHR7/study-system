import "server-only";
import ModuleGate from "@/lib/ModuleGate";

// Passthrough on purpose: the parent E layout already renders the single
// AppShell (one back link, one header) for the whole /app/e subtree.
// A nested AppShell here stacked a second fixed-height panel inside the
// first — frame-inside-frame on the study session, with the inner panel's
// top clipped. Only the module gate (flags) belongs at this level —
// same pattern as fam/[course]/layout.tsx.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleGate
      licenseId="avionics"
      moduleId="standard-Practices"
      title="Avionics"
      backHref="/avionics"
    >
      {children}
    </ModuleGate>
  );
}
