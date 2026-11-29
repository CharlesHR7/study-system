'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import { HUB_AIRCRAFT } from '@/lib/hub/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const inputCls =
  'w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f] placeholder:text-[#94a3b8]';
const labelCls = 'block text-xs font-semibold uppercase tracking-wide text-[#0d213f] mb-1';

export default function NewPostForm({ defaultAircraft }: { defaultAircraft: string }) {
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
      setMsg(j.error ?? 'Something went wrong.');
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Aircraft</label>
          <select value={form.aircraft} onChange={set('aircraft')} className={inputCls}>
            {HUB_AIRCRAFT.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>ATA chapter (optional)</label>
          <Input value={form.ataChapter} onChange={set('ataChapter')} placeholder="e.g. 32 — Landing Gear" className={inputCls} />
        </div>
      </div>

      <div>
        <label className={labelCls}>Title</label>
        <Input
          value={form.title}
          onChange={set('title')}
          required
          placeholder="Short and searchable — e.g. 'EEC fault after engine wash, no dispatch'"
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Symptom — what did the aircraft do?</label>
        <Textarea value={form.symptom} onChange={set('symptom')} required rows={3} className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>Investigation — what did you check, in what order?</label>
        <Textarea value={form.investigation} onChange={set('investigation')} required rows={4} className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>Root cause — what was actually wrong?</label>
        <Textarea value={form.rootCause} onChange={set('rootCause')} required rows={3} className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>Fix — what solved it?</label>
        <Textarea value={form.fix} onChange={set('fix')} required rows={4} className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>AMM / manual reference (optional)</label>
        <Input
          value={form.reference}
          onChange={set('reference')}
          placeholder="e.g. AMM TASK 32-31-00-710-001"
          className={inputCls}
        />
      </div>

      <div className="flex items-center gap-3">
        <Button
          type="submit"
          disabled={busy}
          className="rounded-full bg-[#0b1e3a] text-white px-5 py-2 text-sm font-semibold hover:bg-[#122e56] disabled:opacity-50"
        >
          {busy ? 'Publishing…' : 'Publish post'}
        </Button>
        {msg && <span className="text-sm text-red-700">{msg}</span>}
      </div>
    </form>
  );
}
