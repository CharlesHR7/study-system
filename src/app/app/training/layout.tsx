'use client';

import AppShell from '@/components/AppShell';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

// Casca da área de TREINAMENTO (decisão do proprietário, 6/dez/2026):
// os cursos de treinamento têm casa própria em /app/training/<slug> —
// título, subtítulo e aviso de TREINAMENTO, nunca os de
// familiarização. O motor é o mesmo dos cursos FAM (as páginas delegam
// para a implementação em /app/fam/[course]); muda a rota e a
// apresentação, não o conteúdo nem o acesso (Alternativa F).
export default function TrainingLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  return (
    <AppShell
      title={t('trChip')}
      subtitle={t('trShellSubtitle')}
      backHref={ROUTES.appHome}
      backLabel={t('libBack')}
      maxWidthClass="max-w-6xl"
    >
      <p className="text-xs font-medium text-[#92400e]">{t('trNotCertShort')}</p>
      {children}
    </AppShell>
  );
}
