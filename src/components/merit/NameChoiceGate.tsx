'use client';

import React, { useState } from 'react';

import { useLang } from '@/lib/i18n';

type Choice = 'full' | 'username' | 'hidden';

const SNOOZE_KEY = 'h101.nameChoice.snoozed';

/**
 * Escolha do nome nos rankings (Charles, 19/dez/2026): ecrã rápido
 * no próximo login de quem nunca escolheu (sem linha em
 * MeritVisibility) — UM toque numa opção grava e fecha. Não é um
 * bloqueio duro: "Agora não" fecha por esta sessão e o ecrã volta
 * no próximo login, até a escolha ser feita. Quem já escolheu, ou
 * se a tabela ainda não existir em produção, nunca vê o ecrã.
 * Pode mudar depois no ranking / My Account.
 */
export default function NameChoiceGate() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [saving, setSaving] = useState<Choice | null>(null);
  const [error, setError] = useState(false);
  const [needName, setNeedName] = useState(false);

  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        if (window.sessionStorage.getItem(SNOOZE_KEY) === '1') return;
        const res = await fetch('/api/merit/name-choice', { cache: 'no-store' });
        if (!alive || !res.ok) return;
        const j = await res.json().catch(() => null);
        if (!alive || !j?.ok || j.required !== true) return;
        setUsername(String(j.username ?? ''));
        setFullName(String(j.fullName ?? ''));
        setOpen(true);
      } catch {
        // sem rede — tenta no próximo login
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  if (!open) return null;

  const cleanName = fullName.trim();

  function later() {
    try {
      window.sessionStorage.setItem(SNOOZE_KEY, '1');
    } catch {
      // sem storage — fecha na mesma, volta no próximo login
    }
    setOpen(false);
  }

  // Um toque: tocar na opção grava e fecha. Só a opção "nome
  // completo" exige o nome preenchido; as outras gravam direto
  // (e o nome, se estiver preenchido, grava junto).
  async function pick(choice: Choice) {
    if (saving) return;
    if (choice === 'full' && cleanName.length < 2) {
      setNeedName(true);
      return;
    }
    setNeedName(false);
    setError(false);
    setSaving(choice);
    try {
      const res = await fetch('/api/merit/name-choice', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ fullName: cleanName, choice }),
      });
      const j = await res.json().catch(() => null);
      if (!res.ok || !j?.ok || j.saved !== true) throw new Error('save');
      setOpen(false);
    } catch {
      setError(true);
      setSaving(null);
    }
  }

  const options: { value: Choice; label: string; hint: string }[] = [
    {
      value: 'full',
      label: t('ncChoiceFull'),
      hint: t('ncChoiceFullHint')
        .replace('{name}', cleanName || '—')
        .replace('{username}', username),
    },
    {
      value: 'username',
      label: t('ncChoiceUsername'),
      hint: t('ncChoiceUsernameHint').replace('{username}', username),
    },
    { value: 'hidden', label: t('ncChoiceHidden'), hint: t('ncChoiceHiddenHint') },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1e3a]/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('ncTitle')}
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[20px] bg-white p-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">{t('ncTitle')}</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{t('ncBody')}</p>

        <label className="mt-5 block text-sm font-semibold text-[#0b1e3a]">
          {t('ncFullNameLabel')}
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={t('ncFullNamePlaceholder')}
            maxLength={120}
            autoComplete="name"
            className={`mt-1.5 w-full rounded-xl border px-3 py-2.5 text-base font-normal text-[#0b1e3a] outline-none focus:border-[#f59e0b] ${
              needName ? 'border-[#dc2626]' : 'border-[#d7dee8]'
            }`}
          />
        </label>
        {needName && <p className="mt-1.5 text-xs text-[#b91c1c]">{t('ncNeedName')}</p>}

        <div className="mt-5 space-y-2.5">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => pick(opt.value)}
              disabled={!!saving}
              className="block w-full rounded-xl border border-[#d7dee8] bg-white px-4 py-3 text-left transition-colors hover:border-[#f59e0b] hover:bg-[#fff7e8] disabled:opacity-50"
            >
              <span className="text-sm font-semibold text-[#0b1e3a]">
                {saving === opt.value ? t('ncSaving') : opt.label}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-[#64748b]">
                {opt.hint}
              </span>
            </button>
          ))}
        </div>

        {error && (
          <p className="mt-4 rounded-xl bg-[#fef2f2] px-3 py-2 text-sm text-[#b91c1c]">
            {t('ncError')}
          </p>
        )}

        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xs text-[#94a3b8]">{t('ncChangeLater')}</p>
          <button
            type="button"
            onClick={later}
            disabled={!!saving}
            className="shrink-0 rounded-full px-3 py-2 text-sm font-semibold text-[#64748b] hover:bg-[#f1f5f9] disabled:opacity-50"
          >
            {t('ncLater')}
          </button>
        </div>
      </div>
    </div>
  );
}
