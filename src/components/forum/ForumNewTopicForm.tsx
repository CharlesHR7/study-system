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

type Similar = { topicId: string; title: string; inReply: boolean };

// Formulário de tópico novo do fórum: título + pergunta + tag opcional
// (aeronave ou mundo — quem pergunta classifica). Enquanto escreve o
// título, a busca global sugere tópicos parecidos: é o momento em que
// a pergunta repetida morre antes de nascer.
export function ForumNewTopicForm({
  board,
  tagOptions,
}: {
  board: string;
  tagOptions: { value: string; label: string }[];
}) {
  const { t } = useLang();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tag, setTag] = useState('');
  const [similars, setSimilars] = useState<Similar[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounce.current) clearTimeout(debounce.current);
    const q = title.trim();
    if (q.length < 5) {
      setSimilars([]);
      return;
    }
    debounce.current = setTimeout(async () => {
      try {
        const r = await fetch(`/api/forum/search?q=${encodeURIComponent(q)}`);
        const j = await r.json().catch(() => ({}));
        if (j.ok && Array.isArray(j.hits)) setSimilars(j.hits.slice(0, 5));
      } catch {
        /* sugestão é empurrão, nunca portão */
      }
    }, 450);
    return () => {
      if (debounce.current) clearTimeout(debounce.current);
    };
  }, [title]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    try {
      const r = await fetch('/api/forum/topics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ board, title, body, tag: tag || undefined }),
      });
      const j = await r.json().catch(() => ({}));
      if (j.ok && j.id) {
        router.push(`/app/forum/topic/${j.id}`);
        router.refresh();
        return;
      }
      if (j.code === 'links') setMsg(t('fmLinksBlocked'));
      else if (j.code === 'rate') setMsg(t('fmTooFast'));
      else setMsg(j.error ?? t('hbSomethingWrong'));
    } catch {
      setMsg(t('hbSomethingWrong'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className={labelCls}>{t('fmTopicTitle')}</label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          maxLength={160}
          placeholder={t('fmTopicTitlePh')}
          className={inputCls}
        />
      </div>

      {similars.length > 0 && (
        <div className="rounded-[20px] border border-[#f59e0b] bg-[#fef3c7] px-4 py-3 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#92400e]">
            {t('fmSimilar')}
          </p>
          <ul className="space-y-1 text-sm text-[#0b1e3a]">
            {similars.map((s) => (
              <li key={s.topicId}>
                <Link href={`/app/forum/topic/${s.topicId}`} target="_blank" className="font-medium underline">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label className={labelCls}>{t('fmTag')}</label>
        <select
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className={inputCls}
        >
          <option value="">{t('fmTagNone')}</option>
          {tagOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelCls}>{t('fmTopicBody')}</label>
        <Textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          rows={7}
          maxLength={8000}
          placeholder={t('fmTopicBodyPh')}
          className={inputCls}
        />
      </div>

      <div className="flex items-center gap-3">
        <Button
          type="submit"
          disabled={busy}
          className="rounded-full bg-amber-500 px-5 py-2 text-sm font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-50"
        >
          {busy ? t('fmPosting') : t('fmPost')}
        </Button>
        {msg && <span className="text-sm text-red-700">{msg}</span>}
      </div>
    </form>
  );
}
