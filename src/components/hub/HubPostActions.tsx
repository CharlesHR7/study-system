'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export function WorkedButton({
  postId,
  initialMarked,
  initialCount,
}: {
  postId: string;
  initialMarked: boolean;
  initialCount: number;
}) {
  const { t } = useLang();
  const [marked, setMarked] = useState(initialMarked);
  const [count, setCount] = useState(initialCount);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    setBusy(true);
    const r = await fetch(`/api/hub-one/posts/${postId}/worked`, { method: 'POST' });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) {
      setMarked(j.marked);
      setCount(j.count);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <Button
        type="button"
        onClick={toggle}
        disabled={busy}
        variant="outline"
        className={
          marked
            ? 'rounded-full border-[#15803d] bg-[#dcfce7] text-[#15803d] hover:bg-[#dcfce7]'
            : 'rounded-full border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]'
        }
      >
        <CheckCircle2 className="h-4 w-4 mr-2" />
        {marked ? t('hbWorkedBtnDone') : t('hbWorkedBtn')}
      </Button>
      <span className="text-xs text-[#64748b]">
        {count} {t(count === 1 ? 'hbMechConfirmOne' : 'hbMechConfirmMany')} {t('hbThisWorked')}
      </span>
    </div>
  );
}

export function ReplyForm({ postId }: { postId: string }) {
  const { t } = useLang();
  const router = useRouter();
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setBusy(true);
    setMsg('');
    const r = await fetch(`/api/hub-one/posts/${postId}/replies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ body }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) {
      setBody('');
      router.refresh();
    } else {
      setMsg(j.error ?? t('hbSomethingWrong'));
    }
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <Textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={3}
        placeholder={t('hbReplyPh')}
        className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f] placeholder:text-[#94a3b8]"
      />
      <div className="flex items-center gap-3">
        <Button
          type="submit"
          disabled={busy || !body.trim()}
          className="rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold hover:bg-[#122e56] disabled:opacity-50"
        >
          {busy ? t('hbPosting') : t('hbReply')}
        </Button>
        {msg && <span className="text-sm text-red-700">{msg}</span>}
      </div>
    </form>
  );
}

export function ValidatePanel({ postId }: { postId: string }) {
  const { t } = useLang();
  const router = useRouter();
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  async function submit() {
    setBusy(true);
    setMsg('');
    const r = await fetch(`/api/hub-one/posts/${postId}/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) {
      router.refresh();
    } else {
      setMsg(j.error ?? t('hbSomethingWrong'));
    }
  }

  return (
    <div className="space-y-2">
      <Textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={2}
        placeholder={t('hbValidatePh')}
        className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f] placeholder:text-[#94a3b8]"
      />
      <div className="flex items-center gap-3">
        <Button
          type="button"
          onClick={submit}
          disabled={busy}
          className="rounded-full bg-[#15803d] text-white px-4 py-2 text-sm font-semibold hover:bg-[#166534] disabled:opacity-50"
        >
          {busy ? t('hbValidating') : t('hbGiveValidation')}
        </Button>
        {msg && <span className="text-sm text-red-700">{msg}</span>}
      </div>
      <p className="text-xs text-[#64748b]">
        {t('hbValidateNote')}
      </p>
    </div>
  );
}
