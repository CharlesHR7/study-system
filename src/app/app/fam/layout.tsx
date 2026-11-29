import 'server-only';
import AppShell from '@/components/AppShell';
import { ROUTES } from '@/lib/routes';

export default function FamLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="FAM One"
      subtitle="Aircraft familiarization courses — a separate line from the licences"
      backHref={ROUTES.appHub}
      backLabel="Back to Study"
      maxWidthClass="max-w-6xl"
    >
      {children}
    </AppShell>
  );
}
