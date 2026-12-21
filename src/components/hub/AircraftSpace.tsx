'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const inputCls =
  'w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a] placeholder:text-[#94a3b8]';
const labelCls = 'block text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309] mb-1';

// Formulário "abrir espaço de aeronave nova": qualquer usuário logado.
// Se o servidor aponta espaços parecidos (409), eles aparecem e a
// criação só segue com a confirmação explícita "criar mesmo assim".
export function NewAircraftForm() {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [similars, setSimilars] = useState<{ slug: string; name: string }[]>([]);
  const [form, setForm] = useState({
    manufacturer: '',
    name: '',
    shortLabel: '',
    note: '',
  });

  const set = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(force: boolean) {
    setBusy(true);
    setMsg('');
    const r = await fetch('/api/hub-one/aircraft', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, force }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) {
      router.push(`/app/hub-one/${j.slug}`);
      router.refresh();
    } else if (r.status === 409 && Array.isArray(j.similars)) {
      setSimilars(j.similars);
    } else {
      setMsg(j.error ?? t('hbSomethingWrong'));
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit(false);
      }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>{t('hbManufacturer')}</label>
          <Input value={form.manufacturer} onChange={set('manufacturer')} placeholder="e.g. Embraer" className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>{t('hbModelName')}</label>
          <Input value={form.name} onChange={set('name')} required placeholder="e.g. E195" className={inputCls} />
        </div>
      </div>
      <div>
        <label className={labelCls}>{t('hbShortCode')}</label>
        <Input value={form.shortLabel} onChange={set('shortLabel')} placeholder="e.g. E195" className={inputCls} />
        <p className="mt-1 text-xs text-[#64748b]">{t('hbShortCodeHint')}</p>
      </div>
      <div>
        <label className={labelCls}>{t('hbSpaceNote')}</label>
        <Textarea value={form.note} onChange={set('note')} rows={2} className={inputCls} />
      </div>

      {similars.length > 0 && (
        <div className="rounded-[20px] border border-[#f59e0b] bg-[#fef3c7] px-4 py-3 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#92400e]">
            {t('hbSimilarSpaces')}
          </p>
          <ul className="space-y-1 text-sm text-[#0b1e3a]">
            {similars.map((s) => (
              <li key={s.slug}>
                <a href={`/app/hub-one/${s.slug}`} target="_blank" className="font-medium underline">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <Button
            type="button"
            disabled={busy}
            onClick={() => submit(true)}
            className="rounded-full bg-[#92400e] text-white px-4 py-2 text-sm font-semibold hover:bg-[#78350f] disabled:opacity-50"
          >
            {t('hbCreateAnyway')}
          </Button>
        </div>
      )}

      <div className="flex items-center gap-3">
        <Button
          type="submit"
          disabled={busy}
          className="rounded-full bg-amber-500 px-5 py-2 text-sm font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-50"
        >
          {busy ? t('hbCreatingSpace') : t('hbCreateSpace')}
        </Button>
        {msg && <span className="text-sm text-red-700">{msg}</span>}
      </div>
    </form>
  );
}

// Painel mínimo de gestão do espaço (moderadores): renomear, fundir em
// outro espaço, desativar. Uma área, um destino por controle.
export function ManageSpacePanel({
  slug,
  name,
  shortLabel,
  official,
  others,
}: {
  slug: string;
  name: string;
  shortLabel: string;
  official: boolean;
  others: { slug: string; name: string }[];
}) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  const [newName, setNewName] = useState(name);
  const [newShort, setNewShort] = useState(shortLabel);
  const [target, setTarget] = useState(others[0]?.slug ?? '');

  async function call(action: string, payload: Record<string, string>) {
    setBusy(action);
    setMsg('');
    const r = await fetch(`/api/hub-one/aircraft/${slug}/manage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, ...payload }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy('');
    if (j.ok) {
      if (action === 'merge' && j.mergedInto) router.push(`/app/hub-one/${j.mergedInto}`);
      else if (action === 'deactivate') router.push('/app/hub-one');
      router.refresh();
    } else {
      setMsg(j.error ?? t('hbSomethingWrong'));
    }
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-[1fr_140px_auto] sm:items-end">
        <div>
          <label className={labelCls}>{t('hbModelName')}</label>
          <Input value={newName} onChange={(e) => setNewName(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>{t('hbShortCode')}</label>
          <Input value={newShort} onChange={(e) => setNewShort(e.target.value)} className={inputCls} />
        </div>
        <Button
          type="button"
          disabled={busy !== ''}
          onClick={() => call('rename', { name: newName, shortLabel: newShort })}
          className="rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold hover:bg-[#0b1e3a] disabled:opacity-50"
        >
          {t('hbRename')}
        </Button>
      </div>
      {!official && others.length > 0 && (
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-48">
            <label className={labelCls}>{t('hbMergeInto')}</label>
            <select value={target} onChange={(e) => setTarget(e.target.value)} className={inputCls}>
              {others.map((o) => (
                <option key={o.slug} value={o.slug}>
                  {o.name}
                </option>
              ))}
            </select>
          </div>
          <Button
            type="button"
            disabled={busy !== '' || !target}
            onClick={() => call('merge', { targetSlug: target })}
            variant="outline"
            className="rounded-full border-[#d7dee8] bg-white text-[#0b1e3a] px-4 py-2 text-sm font-semibold hover:bg-[#f7f8fa]"
          >
            {t('hbMerge')}
          </Button>
          <Button
            type="button"
            disabled={busy !== ''}
            onClick={() => call('deactivate', {})}
            variant="outline"
            className="rounded-full border-[#fecaca] bg-white text-[#b91c1c] px-4 py-2 text-sm font-semibold hover:bg-[#fee2e2]"
          >
            {t('hbDeactivateSpace')}
          </Button>
        </div>
      )}
      {!official && others.length === 0 && (
        <Button
          type="button"
          disabled={busy !== ''}
          onClick={() => call('deactivate', {})}
          variant="outline"
          className="rounded-full border-[#fecaca] bg-white text-[#b91c1c] px-4 py-2 text-sm font-semibold hover:bg-[#fee2e2]"
        >
          {t('hbDeactivateSpace')}
        </Button>
      )}
      {msg && <p className="text-sm text-red-700">{msg}</p>}
    </div>
  );
}

type HubAircraftOption = { slug: string; name: string };

/**
 * Propor fusão de espaço duplicado (Colaborador+). O moderador executa
 * ou dispensa pela fila de moderação na página inicial do Hub.
 */
export function ProposeMergePanel({
  source,
  targets,
}: {
  source: HubAircraftOption;
  targets: HubAircraftOption[];
}) {
  const { t } = useLang();
  const [targetSlug, setTargetSlug] = useState(targets[0]?.slug ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (targets.length === 0) return null;

  async function submit() {
    if (!targetSlug) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/hub-one/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sourceSlug: source.slug, targetSlug }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'error');
      setDone(true);
    } catch {
      setError(t('hbSomethingWrong'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-[20px] border border-[#d7dee8] bg-white p-4 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <p className="font-display text-sm font-extrabold tracking-tight text-[#0b1e3a]">{t('hbProposeMergeTitle')}</p>
      <p className="mt-1 text-xs leading-5 text-[#64748b]">{t('hbProposeMergeBody')}</p>
      {done ? (
        <p className="mt-3 text-sm font-medium text-emerald-700">{t('hbProposeMergeSent')}</p>
      ) : (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select
            value={targetSlug}
            onChange={(e) => setTargetSlug(e.target.value)}
            className="rounded-lg border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a] outline-none focus:border-[#d97706]"
          >
            {targets.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={busy}
            onClick={submit}
            className="rounded-full border border-[#0b1e3a] px-4 py-2 text-sm font-semibold text-[#0b1e3a] transition hover:bg-[#eef1f5] disabled:opacity-50"
          >
            {busy ? t('hbWorking') : t('hbProposeMergeSend')}
          </button>
          {error ? <span className="text-xs font-medium text-red-600">{error}</span> : null}
        </div>
      )}
    </div>
  );
}
