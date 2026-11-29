import 'server-only';
import AppShell from '@/components/AppShell';
import { ROUTES } from '@/lib/routes';

export default function FamA220Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="FAM One — A220"
      subtitle="Airbus A220 familiarization: lessons + tests"
      backHref={ROUTES.fam}
      backLabel="Back to FAM One"
      maxWidthClass="max-w-6xl"
    >
      {children}
    </AppShell>
  );
}
