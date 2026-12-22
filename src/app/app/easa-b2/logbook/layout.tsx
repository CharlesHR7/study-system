import 'server-only';
import ModuleGate from '@/lib/ModuleGate';
import { ROUTES } from '@/lib/routes';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleGate
      licenseId="easa-b2"
      moduleId="logbook"
      title="EASA Category B2 Logbook"
      backHref={ROUTES.easaB2}
    >
      {children}
    </ModuleGate>
  );
}
