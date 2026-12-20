'use client';

import React, { useState } from 'react';

import { useLang } from '@/lib/i18n';

/**
 * Preferências dos quadros públicos (desenho 29/nov/2026; nome real
 * 19/dez/2026): esconder-se dos rankings sem perder mérito nem
 * medalhas, e — só com opt-in explícito — mostrar o nome completo
 * em vez de só o username. Grava em /api/merit/visibility; se o
 * servidor não confirmar a gravação, o interruptor reverte (nunca
 * finge consentimento gravado).
 */
export function RankingVisibilityToggle({
  hidden,
  onChange,
  showRealName = false,
  onShowRealNameChange,
}: {
  hidden: boolean;
  onChange?: (hidden: boolean) => void;
  showRealName?: boolean;
  onShowRealNameChange?: (showRealName: boolean) => void;
}) {
  const { t } = useLang();
  const [value, setValue] = useState(hidden);
  const [nameValue, setNameValue] = useState(showRealName);
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState(false);

  React.useEffect(() => setValue(hidden), [hidden]);
  React.useEffect(() => setNameValue(showRealName), [showRealName]);

  async function save(patch: { hidden?: boolean; showRealName?: boolean }): Promise<boolean> {
    setBusy(true);
    setSaveError(false);
    try {
      const res = await fetch('/api/merit/visibility', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const j = await res.json().catch(() => null);
      if (!res.ok || !j?.ok || j.saved !== true) throw new Error('save');
      return true;
    } catch {
      setSaveError(true);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function toggleHidden(next: boolean) {
    setValue(next);
    if (await save({ hidden: next })) onChange?.(next);
    else setValue(!next);
  }

  async function toggleShowRealName(next: boolean) {
    setNameValue(next);
    if (await save({ showRealName: next })) onShowRealNameChange?.(next);
    else setNameValue(!next);
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#0d213f]">
          <input
            type="checkbox"
            checked={nameValue}
            disabled={busy}
            onChange={(e) => toggleShowRealName(e.target.checked)}
            className="h-4 w-4 rounded border-[#d7dee8] accent-[#0b1e3a]"
          />
          <span className="font-medium">{t('rkShowNameLabel')}</span>
        </label>
        <p className="pl-7 text-xs text-[#64748b]">{t('rkShowNameHint')}</p>
      </div>

      <div className="space-y-1">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#0d213f]">
          <input
            type="checkbox"
            checked={value}
            disabled={busy}
            onChange={(e) => toggleHidden(e.target.checked)}
            className="h-4 w-4 rounded border-[#d7dee8] accent-[#0b1e3a]"
          />
          <span className="font-medium">{t('rkHideLabel')}</span>
        </label>
        <p className="pl-7 text-xs text-[#64748b]">{t('rkHideHint')}</p>
        {value && <p className="pl-7 text-xs font-medium text-amber-700">{t('rkHiddenState')}</p>}
      </div>

      {saveError && <p className="text-xs font-medium text-red-700">{t('rkPrefSaveError')}</p>}
    </div>
  );
}
