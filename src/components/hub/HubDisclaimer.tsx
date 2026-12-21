'use client';

import { AlertTriangle } from 'lucide-react';

import { useLang } from '@/lib/i18n';

/** Disclaimer permanente do Hub One, no idioma ativo da interface. */
export default function HubDisclaimer() {
  const { t } = useLang();
  return (
    <div className="flex items-start gap-2 rounded-[20px] border border-[#f59e0b] bg-[#fef3c7] px-4 py-3 text-sm text-[#92400e]">
      <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
      <span>{t('hbDisclaimer')}</span>
    </div>
  );
}
