'use client';

import React, { useState } from 'react';

import { useLang } from '@/lib/i18n';

/**
 * Opt-out dos rankings públicos (desenho 29/nov/2026): esconder o
 * nome dos quadros sem perder mérito nem medalhas. Controlado pelo
 * próprio usuário; grava em /api/merit/visibility (fail-soft enquanto
 * a tabela MeritVisibility não existe em produção).
 */
export function RankingVisibilityToggle({
  hidden,
  onChange,
}: {
  hidden: boolean;
  onChange?: (hidden: boolean) => void;
}) {
  const { t } = useLang();
  const [value, setValue] = useState(hidden);
  const [busy, setBusy] = useState(false);

  React.useEffect(() => setValue(hidden), [hidden]);

  async function toggle(next: boolean) {
    setValue(next);
    setBusy(true);
    try {
      await fetch('/api/merit/visibility', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ hidden: next }),
      });
      onChange?.(next);
    } catch {
      // sem rede — mantém o estado visual; o servidor confirma na
      // próxima leitura
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-1">
      <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#0d213f]">
        <input
          type="checkbox"
          checked={value}
          disabled={busy}
          onChange={(e) => toggle(e.target.checked)}
          className="h-4 w-4 rounded border-[#d7dee8] accent-[#0b1e3a]"
        />
        <span className="font-medium">{t('rkHideLabel')}</span>
      </label>
      <p className="pl-7 text-xs text-[#64748b]">{t('rkHideHint')}</p>
      {value && <p className="pl-7 text-xs font-medium text-amber-700">{t('rkHiddenState')}</p>}
    </div>
  );
}
