'use client';

import { usePathname } from 'next/navigation';

import AppShell from '@/components/AppShell';
import { FAM_COURSES, isTrainingCourse } from '@/lib/fam/courses';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

export default function FamLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  const pathname = usePathname();
  // Cursos de treinamento (decisão do proprietário, 6/dez/2026) têm
  // casca própria dentro da área: título, subtítulo e aviso de
  // TREINAMENTO — nunca os de familiarização. A rota continua
  // /app/fam/<curso> (o motor é partilhado); muda só a apresentação.
  const training = FAM_COURSES.filter((c) => isTrainingCourse(c)).some((c) =>
    pathname?.startsWith(`/app/fam/${c.slug}`),
  );
  return (
    <AppShell
      title={training ? t('trChip') : 'FAM One'}
      subtitle={training ? t('trShellSubtitle') : t('fmShellSubtitle')}
      backHref={ROUTES.appHome}
      backLabel={t('libBack')}
      maxWidthClass="max-w-6xl"
    >
      <p className="text-xs font-medium text-[#92400e]">
        {training ? t('trNotCertShort') : t('fmNotCertShort')}
      </p>
      {children}
    </AppShell>
  );
}
