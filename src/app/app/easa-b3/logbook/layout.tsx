import 'server-only';
import ModuleGate from '@/lib/ModuleGate';
import { ROUTES } from '@/lib/routes';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleGate
      licenseId="easa-b3"
      moduleId="logbook"
      title="EASA Category B3 Logbook"
      backHref={ROUTES.easaB3}
    >
      {children}
    </ModuleGate>
  );
}
