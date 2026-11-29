'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import { HUB_AIRCRAFT } from '@/lib/hub/constants';
import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const inputCls =
  'w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f] placeholder:text-[#94a3b8]';
const labelCls = 'block text-xs font-semibold uppercase tracking-wide text-[#0d213f] mb-1';

export default function NewPostForm({ defaultAircraft }: { defaultAircraft: string }) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({
    aircraft: defaultAircraft,
    title: '',
    ataChapter: '',
    symptom: '',
    investigation: '',
    rootCause: '',
    fix: '',
    reference: '',
  });

  const set = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    const r = await fetch('/api/hub-one/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) {
      router.push(`/app/hub-one/${j.aircraft}/${j.id}`);
      router.refresh();
    } else {
      setMsg(j.error ?? t('hbSomethingWrong'));
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>{t('hbAircraft')}</label>
          <select value={form.aircraft} onChange={set('aircraft')} className={inputCls}>
            {HUB_AIRCRAFT.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>{t('hbAtaOptional')}</label>
          <Input value={form.ataChapter} onChange={set('ataChapter')} placeholder={t('hbAtaPh')} className={inputCls} />
        </div>
      </div>

      <div>
        <label className={labelCls}>{t('hbTitle')}</label>
        <Input
          value={form.title}
          onChange={set('title')}
          required
          placeholder={t('hbTitlePh')}
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>{t('hbSymptomLabel')}</label>
        <Textarea value={form.symptom} onChange={set('symptom')} required rows={3} className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>{t('hbInvestigationLabel')}</label>
        <Textarea value={form.investigation} onChange={set('investigation')} required rows={4} className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>{t('hbRootCauseLabel')}</label>
        <Textarea value={form.rootCause} onChange={set('rootCause')} required rows={3} className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>{t('hbFixLabel')}</label>
        <Textarea value={form.fix} onChange={set('fix')} required rows={4} className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>{t('hbReferenceLabel')}</label>
        <Input
          value={form.reference}
          onChange={set('reference')}
          placeholder={t('hbReferencePh')}
          className={inputCls}
        />
      </div>

      <div className="flex items-center gap-3">
        <Button
          type="submit"
          disabled={busy}
          className="rounded-full bg-[#0b1e3a] text-white px-5 py-2 text-sm font-semibold hover:bg-[#122e56] disabled:opacity-50"
        >
          {busy ? t('hbPublishing') : t('hbPublish')}
        </Button>
        {msg && <span className="text-sm text-red-700">{msg}</span>}
      </div>
    </form>
  );
}
