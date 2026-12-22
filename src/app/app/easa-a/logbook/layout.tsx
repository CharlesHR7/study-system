import 'server-only';
import ModuleGate from '@/lib/ModuleGate';
import { ROUTES } from '@/lib/routes';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleGate
      licenseId="easa-a"
      moduleId="logbook"
      title="EASA Category A Logbook"
      backHref={ROUTES.easaA}
    >
      {children}
    </ModuleGate>
  );
}
