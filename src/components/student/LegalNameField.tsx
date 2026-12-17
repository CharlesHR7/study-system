'use client';

import React, { useState } from 'react';

import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

/**
 * Nome legal do aluno (Fase 1 FAA, 16/dez/2026): o nome que o
 * certificado de conclusão imprime. Edição inline na secção de
 * perfil da conta; grava via PATCH /api/me/profile { fullName }.
 * Se a coluna ainda não existir em produção, a API responde 503 e
 * mostramos o erro — nunca fingimos que gravou.
 */
export default function LegalNameField({ initial }: { initial: string | null }) {
  const { t } = useLang();
  const [value, setValue] = useState(initial ?? '');
  const [savedName, setSavedName] = useState(initial ?? '');
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const dirty = value.trim() !== savedName.trim();

  async function save() {
    setState('saving');
    try {
      const res = await fetch('/api/me/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: value.trim() }),
      });
      if (!res.ok) throw new Error('save failed');
      const data = (await res.json().catch(() => null)) as {
        user?: { fullName?: string | null };
      } | null;
      const confirmed = data?.user?.fullName ?? value.trim();
      setSavedName(confirmed);
      setValue(confirmed);
      setState('saved');
    } catch {
      setState('error');
    }
  }

  return (
    <div className="space-y-2">
      <label
        htmlFor="legal-name"
        className="text-xs font-semibold text-[#0d213f]"
      >
        {t('certLegalName')}
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <Input
          id="legal-name"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setState('idle');
          }}
          maxLength={120}
          className="max-w-sm border-[#d7dee8]"
          autoComplete="name"
        />
        <Button
          type="button"
          size="sm"
          disabled={!dirty || state === 'saving'}
          onClick={save}
          className="bg-[#0b1e3a] text-white hover:bg-[#122e56] disabled:opacity-50"
        >
          {t('certSave')}
        </Button>
        {state === 'saved' && (
          <span className="text-xs font-medium text-emerald-700">{t('certSaved')}</span>
        )}
        {state === 'error' && (
          <span className="text-xs font-medium text-red-700">{t('certSaveError')}</span>
        )}
      </div>
      <p className="text-xs text-[#64748b]">{t('certLegalNameHint')}</p>
    </div>
  );
}
