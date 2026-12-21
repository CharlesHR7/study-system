'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const inputCls =
  'w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a] placeholder:text-[#94a3b8]';
const labelCls = 'block text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309] mb-1';

type Suggestion = {
  id: string;
  title: string;
  kind: string;
  status: string;
  validated: boolean;
};

export default function NewPostForm({
  aircraftOptions,
  defaultAircraft,
  initialKind = 'solution',
}: {
  aircraftOptions: { slug: string; name: string }[];
  defaultAircraft: string;
  initialKind?: 'solution' | 'question';
}) {
  const { t } = useLang();
  const router = useRouter();
  const [kind, setKind] = useState<'solution' | 'question'>(initialKind);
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
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const set = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // BUSCA ANTES DE PERGUNTAR: enquanto o usuário digita a pane (modo
  // pergunta), consulta posts da MESMA aeronave com tokens em comum e
  // sugere até 5 — empurrão, nunca portão: publicar continua liberado.
  useEffect(() => {
    if (kind !== 'question') {
      setSuggestions([]);
      return;
    }
    const text = `${form.title} ${form.symptom}`.trim();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (text.length < 4) {
      setSuggestions([]);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      try {
        const r = await fetch(
          `/api/hub-one/posts?aircraft=${encodeURIComponent(form.aircraft)}&similar=${encodeURIComponent(text)}`,
        );
        const j = await r.json().catch(() => ({}));
        if (j.ok) setSuggestions(j.suggestions ?? []);
      } catch {
        /* sugestão é opcional — silêncio em caso de falha */
      }
    }, 450);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [kind, form.title, form.symptom, form.aircraft]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    const payload =
      kind === 'question'
        ? {
            kind,
            aircraft: form.aircraft,
            title: form.title,
            ataChapter: form.ataChapter,
            symptom: form.symptom,
            investigation: form.investigation,
            reference: form.reference,
          }
        : { kind, ...form };
    const r = await fetch('/api/hub-one/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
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

  const kindBtn = (active: boolean) =>
    active
      ? 'rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold'
      : 'rounded-full border border-[#d7dee8] bg-white text-[#0b1e3a] px-4 py-2 text-sm font-semibold hover:bg-[#f7f8fa]';

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className={labelCls}>{t('hbKindPickLabel')}</label>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={kindBtn(kind === 'solution')} onClick={() => setKind('solution')}>
            {t('hbKindPickSolution')}
          </button>
          <button type="button" className={kindBtn(kind === 'question')} onClick={() => setKind('question')}>
            {t('hbKindPickQuestion')}
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>{t('hbAircraft')}</label>
          <select value={form.aircraft} onChange={set('aircraft')} className={inputCls}>
            {aircraftOptions.map((a) => (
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

      {kind === 'question' && suggestions.length > 0 && (
        <div className="rounded-[20px] border border-[#f59e0b] bg-[#fef3c7] px-4 py-3 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#92400e]">
            {t('hbSimilarTitle')}
          </p>
          <ul className="space-y-1.5">
            {suggestions.map((s) => (
              <li key={s.id} className="text-sm">
                <Link
                  href={`/app/hub-one/${form.aircraft}/${s.id}`}
                  target="_blank"
                  className="font-medium text-[#0b1e3a] underline"
                >
                  {s.title}
                </Link>{' '}
                <span className="text-xs text-[#92400e]">
                  · {t(s.kind === 'question' ? 'hbKindQuestion' : 'hbKindSolution')}
                  {s.validated
                    ? ` · ${t('hbValidatedBadge')}`
                    : s.kind === 'question'
                      ? ` · ${t(s.status === 'resolved' ? 'hbStatusResolved' : 'hbStatusOpen')}`
                      : ''}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#92400e]">{t('hbSimilarNote')}</p>
        </div>
      )}

      <div>
        <label className={labelCls}>
          {kind === 'question' ? t('hbTriedLabel') : t('hbInvestigationLabel')}
        </label>
        <Textarea value={form.investigation} onChange={set('investigation')} required rows={4} className={inputCls} />
      </div>

      {kind === 'solution' && (
        <>
          <div>
            <label className={labelCls}>{t('hbRootCauseLabel')}</label>
            <Textarea value={form.rootCause} onChange={set('rootCause')} required rows={3} className={inputCls} />
          </div>

          <div>
            <label className={labelCls}>{t('hbFixLabel')}</label>
            <Textarea value={form.fix} onChange={set('fix')} required rows={4} className={inputCls} />
          </div>
        </>
      )}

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
          className="rounded-full bg-amber-500 px-5 py-2 text-sm font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-50"
        >
          {busy
            ? t('hbPublishing')
            : kind === 'question'
              ? t('hbPublishQuestion')
              : t('hbPublish')}
        </Button>
        {msg && <span className="text-sm text-red-700">{msg}</span>}
      </div>
    </form>
  );
}
