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

// ── Ações de PERGUNTA (Charles, 2026-11-29) ──────────────────────────
// Marcar a resposta que funcionou / reabrir / publicar como solução.
// Tudo sinal e organização — ponto só nasce na validação da solução.

export function MarkWorkedButton({
  postId,
  replyId,
}: {
  postId: string;
  replyId: string;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  async function mark() {
    setBusy(true);
    setMsg('');
    const r = await fetch(`/api/hub-one/posts/${postId}/resolve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ replyId }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) router.refresh();
    else setMsg(j.error ?? t('hbSomethingWrong'));
  }

  return (
    <span className="inline-flex items-center gap-2">
      <Button
        type="button"
        onClick={mark}
        disabled={busy}
        variant="outline"
        className="rounded-full border-[#15803d] bg-white text-[#15803d] px-3 py-1 text-xs font-semibold hover:bg-[#dcfce7]"
      >
        <CheckCircle2 className="h-3 w-3 mr-1.5" />
        {t('hbMarkWorked')}
      </Button>
      {msg && <span className="text-xs text-red-700">{msg}</span>}
    </span>
  );
}

export function QuestionStateButtons({
  postId,
  status,
  convertedId,
  aircraft,
  canResolve = true,
  canPublish = true,
}: {
  postId: string;
  status: string;
  convertedId: string | null;
  aircraft: string;
  // Escada: publicar = quem perguntou ou moderador; reabrir segue a
  // permissão de resolver (perguntador, moderador ou Especialista).
  canResolve?: boolean;
  canPublish?: boolean;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');

  async function reopen() {
    setBusy('reopen');
    setMsg('');
    const r = await fetch(`/api/hub-one/posts/${postId}/resolve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ replyId: null }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy('');
    if (j.ok) router.refresh();
    else setMsg(j.error ?? t('hbSomethingWrong'));
  }

  async function publish() {
    setBusy('publish');
    setMsg('');
    const r = await fetch(`/api/hub-one/posts/${postId}/publish-as-solution`, {
      method: 'POST',
    });
    const j = await r.json().catch(() => ({}));
    setBusy('');
    if (j.ok) {
      router.push(`/app/hub-one/${j.aircraft}/${j.id}`);
      router.refresh();
    } else if (j.id) {
      router.push(`/app/hub-one/${j.aircraft}/${j.id}`);
    } else {
      setMsg(j.error ?? t('hbSomethingWrong'));
    }
  }

  if (convertedId) {
    return (
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="font-semibold text-[#15803d]">{t('hbPublishedAsSolution')}</span>
        <a
          href={`/app/hub-one/${aircraft}/${convertedId}`}
          className="font-medium text-[#1d4ed8] underline"
        >
          {t('hbViewSolution')}
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {status === 'resolved' && (
        <>
          {canPublish && (
            <Button
              type="button"
              onClick={publish}
              disabled={busy !== ''}
              className="rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold hover:bg-[#122e56] disabled:opacity-50"
            >
              {t('hbPublishAsSolution')}
            </Button>
          )}
          {canResolve && (
            <Button
              type="button"
              onClick={reopen}
              disabled={busy !== ''}
              variant="outline"
              className="rounded-full border-[#d7dee8] bg-white text-[#0d213f] px-4 py-2 text-sm font-semibold hover:bg-[#f7f8fa]"
            >
              {t('hbReopenQuestion')}
            </Button>
          )}
        </>
      )}
      {msg && <span className="text-sm text-red-700">{msg}</span>}
    </div>
  );
}

/**
 * Sinalizar pra moderação (Colaborador+). Form inline mínimo: motivo +
 * enviar; a fila aparece pros moderadores na página inicial do Hub.
 */
export function FlagPostButton({ postId }: { postId: string }) {
  const { t } = useLang();
  const router = useRouter();
  const [openForm, setOpenForm] = useState(false);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function submit() {
    if (reason.trim().length < 3) {
      setError(t('hbFlagReasonRequired'));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/hub-one/flags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, reason: reason.trim() }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'error');
      setDone(true);
      router.refresh();
    } catch {
      setError(t('hbSomethingWrong'));
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return <p className="text-xs font-medium text-emerald-700">{t('hbFlagSent')}</p>;
  }
  if (!openForm) {
    return (
      <button
        type="button"
        onClick={() => setOpenForm(true)}
        className="text-xs font-medium text-[#64748b] underline decoration-dotted underline-offset-2 hover:text-[#0b1e3a]"
      >
        {t('hbFlagPost')}
      </button>
    );
  }
  return (
    <div className="w-full max-w-md space-y-2">
      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        rows={2}
        placeholder={t('hbFlagReasonPlaceholder')}
        className="w-full rounded-lg border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a] outline-none focus:border-[#d97706]"
      />
      {error ? <p className="text-xs font-medium text-red-600">{error}</p> : null}
      <div className="flex gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={submit}
          className="rounded-full bg-[#0b1e3a] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#12294d] disabled:opacity-50"
        >
          {busy ? t('hbWorking') : t('hbFlagSend')}
        </button>
        <button
          type="button"
          onClick={() => setOpenForm(false)}
          className="rounded-full border border-[#d7dee8] px-3 py-1.5 text-xs font-semibold text-[#475569] transition hover:bg-[#f1f5f9]"
        >
          {t('hbCancel')}
        </button>
      </div>
    </div>
  );
}
