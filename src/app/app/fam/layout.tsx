'use client';

import AppShell from '@/components/AppShell';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

export default function FamLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  return (
    <AppShell
      title="FAM One"
      subtitle={t('fmShellSubtitle')}
      backHref={ROUTES.appHub}
      backLabel={t('fmBackToStudy')}
      maxWidthClass="max-w-6xl"
    >
      <p className="text-xs font-medium text-[#92400e]">{t('fmNotCertShort')}</p>
      {children}
    </AppShell>
  );
}
