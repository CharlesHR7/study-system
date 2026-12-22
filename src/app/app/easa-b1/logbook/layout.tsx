import 'server-only';
import ModuleGate from '@/lib/ModuleGate';
import { ROUTES } from '@/lib/routes';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleGate
      licenseId="easa-b1"
      moduleId="logbook"
      title="EASA Category B1 Logbook"
      backHref={ROUTES.easaB1}
    >
      {children}
    </ModuleGate>
  );
}
