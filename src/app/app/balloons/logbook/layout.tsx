import 'server-only';
import ModuleGate from '@/lib/ModuleGate';
import { ROUTES } from '@/lib/routes';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleGate
      licenseId="balloons"
      moduleId="logbook"
      title="Balloons Logbook"
      backHref={ROUTES.balloons}
    >
      {children}
    </ModuleGate>
  );
}
