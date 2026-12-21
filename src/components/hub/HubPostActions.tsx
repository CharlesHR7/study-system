'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Pencil, X } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const hubPillBtn =
  'inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-white px-3 py-1 text-[11px] font-semibold text-[#475569] transition hover:bg-[#f1f5f9] disabled:opacity-50';
const hubFieldCls =
  'w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a] placeholder:text-[#94a3b8]';
const hubLabelCls = 'text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]';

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
            : 'rounded-full border-[#d7dee8] bg-white text-[#0b1e3a] hover:bg-[#f7f8fa]'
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
        className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a] placeholder:text-[#94a3b8]"
      />
      <div className="flex items-center gap-3">
        <Button
          type="submit"
          disabled={busy || !body.trim()}
          className="rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-50"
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
        className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a] placeholder:text-[#94a3b8]"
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
  isWinning = false,
}: {
  postId: string;
  replyId: string;
  isWinning?: boolean;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  // TOGGLE (estilo YouTube, Charles 2026-11-29): o MESMO controle marca
  // e desmarca. Marcada, a resposta fica fixada e a pergunta entra na
  // fila do especialista como NOMEAÇÃO; tocar de novo desfaz (desfixa,
  // reabre, sai da fila). Sem "dislike": o sinal é só positivo.
  async function toggle() {
    setBusy(true);
    setMsg('');
    const r = await fetch(`/api/hub-one/posts/${postId}/resolve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ replyId: isWinning ? null : replyId }),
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
        onClick={toggle}
        disabled={busy}
        variant="outline"
        aria-pressed={isWinning}
        className={
          isWinning
            ? 'rounded-full border-[#15803d] bg-[#15803d] text-white px-3 py-1 text-xs font-semibold hover:bg-[#166534]'
            : 'rounded-full border-[#15803d] bg-white text-[#15803d] px-3 py-1 text-xs font-semibold hover:bg-[#dcfce7]'
        }
      >
        <CheckCircle2 className="h-3 w-3 mr-1.5" />
        {isWinning ? t('hbWinningAnswer') : t('hbMarkWorked')}
      </Button>
      {msg && <span className="text-xs text-red-700">{msg}</span>}
    </span>
  );
}

export function QuestionStateButtons({
  convertedId,
  aircraft,
}: {
  convertedId: string | null;
  aircraft: string;
}) {
  const { t } = useLang();

  if (convertedId) {
    return (
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="font-semibold text-[#15803d]">{t('hbPublishedAsSolution')}</span>
        <a
          href={`/app/hub-one/${aircraft}/${convertedId}`}
          className="font-medium text-[#b45309] underline"
        >
          {t('hbViewSolution')}
        </a>
      </div>
    );
  }

  // Resolvida por quem perguntou = NOMEAÇÃO pendente: o estado aparece
  // no banner da página (âmbar). Não há botão aqui: desfazer é o toggle
  // na própria resposta marcada; publicar é o crédito do especialista.
  // Um controle por destino (regra do Charles).
  return null;
}

export function DismissQueueButton({ postId }: { postId: string }) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function dismiss() {
    setBusy(true);
    const r = await fetch('/api/hub-one/queue/dismiss', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postId }),
    });
    setBusy(false);
    if (r.ok) router.refresh();
  }

  return (
    <Button
      type="button"
      onClick={dismiss}
      disabled={busy}
      variant="outline"
      className="rounded-full border-[#d7dee8] bg-white text-[#64748b] px-3 py-1 text-xs font-semibold hover:bg-[#f7f8fa]"
    >
      <X className="h-3 w-3 mr-1.5" />
      {t('hbQueueDismiss')}
    </Button>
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
          className="rounded-full bg-amber-500 px-3 py-1.5 text-xs font-bold text-[#0b1e3a] transition hover:bg-amber-400 disabled:opacity-50"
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

/** Editar o próprio post do Hub — só o autor vê o botão (a página só o
 * renderiza para ele; a API confirma a autoria no servidor, 403).
 * Campos = os do formulário de criação, conforme o tipo do post. */
export function HubEditPostButton({
  postId,
  kind,
  initial,
}: {
  postId: string;
  kind: string;
  initial: {
    title: string;
    ataChapter: string;
    symptom: string;
    investigation: string;
    rootCause: string;
    fix: string;
    reference: string;
  };
}) {
  const { t } = useLang();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const isQuestion = kind === 'question';
  const set =
    (k: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  async function save() {
    setBusy(true);
    setMsg('');
    try {
      const r = await fetch(`/api/hub-one/posts/${postId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const j = await r.json().catch(() => ({}));
      if (j.ok) {
        setOpen(false);
        router.refresh();
      } else {
        setMsg(j.error ?? t('hbSomethingWrong'));
      }
    } catch {
      setMsg(t('hbSomethingWrong'));
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={hubPillBtn}>
        <Pencil className="h-3.5 w-3.5" />
        {t('hbEdit')}
      </button>
    );
  }

  return (
    <div className="w-full space-y-3 rounded-[20px] border border-[#d7dee8] bg-white p-4 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <div className="space-y-1">
        <label className={hubLabelCls}>{t('hbTitle')}</label>
        <Input value={form.title} onChange={set('title')} maxLength={160} className={hubFieldCls} />
      </div>
      <div className="space-y-1">
        <label className={hubLabelCls}>{t('hbAtaOptional')}</label>
        <Input value={form.ataChapter} onChange={set('ataChapter')} maxLength={20} className={hubFieldCls} />
      </div>
      <div className="space-y-1">
        <label className={hubLabelCls}>{t('hbSymptomLabel')}</label>
        <Textarea value={form.symptom} onChange={set('symptom')} rows={3} maxLength={4000} className={hubFieldCls} />
      </div>
      <div className="space-y-1">
        <label className={hubLabelCls}>{isQuestion ? t('hbTriedLabel') : t('hbInvestigationLabel')}</label>
        <Textarea value={form.investigation} onChange={set('investigation')} rows={4} maxLength={6000} className={hubFieldCls} />
      </div>
      {!isQuestion && (
        <>
          <div className="space-y-1">
            <label className={hubLabelCls}>{t('hbRootCauseLabel')}</label>
            <Textarea value={form.rootCause} onChange={set('rootCause')} rows={3} maxLength={4000} className={hubFieldCls} />
          </div>
          <div className="space-y-1">
            <label className={hubLabelCls}>{t('hbFixLabel')}</label>
            <Textarea value={form.fix} onChange={set('fix')} rows={4} maxLength={6000} className={hubFieldCls} />
          </div>
        </>
      )}
      <div className="space-y-1">
        <label className={hubLabelCls}>{t('hbReferenceLabel')}</label>
        <Input value={form.reference} onChange={set('reference')} maxLength={200} className={hubFieldCls} />
      </div>
      <div className="flex items-center gap-2">
        <button type="button" disabled={busy} onClick={save} className={hubPillBtn}>
          {t('hbSave')}
        </button>
        <button type="button" disabled={busy} onClick={() => setOpen(false)} className={hubPillBtn}>
          {t('hbCancel')}
        </button>
        {msg && <span className="text-[11px] text-red-700">{msg}</span>}
      </div>
    </div>
  );
}

/** Editar a própria resposta do Hub — só o autor vê; a API confirma. */
export function HubEditReplyButton({
  postId,
  replyId,
  initialBody,
}: {
  postId: string;
  replyId: string;
  initialBody: string;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [body, setBody] = useState(initialBody);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  async function save() {
    if (!body.trim()) return;
    setBusy(true);
    setMsg('');
    try {
      const r = await fetch(`/api/hub-one/posts/${postId}/replies/${replyId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body }),
      });
      const j = await r.json().catch(() => ({}));
      if (j.ok) {
        setOpen(false);
        router.refresh();
      } else {
        setMsg(j.error ?? t('hbSomethingWrong'));
      }
    } catch {
      setMsg(t('hbSomethingWrong'));
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={hubPillBtn}>
        <Pencil className="h-3.5 w-3.5" />
        {t('hbEdit')}
      </button>
    );
  }

  return (
    <span className="block w-full space-y-2">
      <Textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={4}
        maxLength={4000}
        className={hubFieldCls}
      />
      <span className="flex items-center gap-2">
        <button type="button" disabled={busy} onClick={save} className={hubPillBtn}>
          {t('hbSave')}
        </button>
        <button type="button" disabled={busy} onClick={() => setOpen(false)} className={hubPillBtn}>
          {t('hbCancel')}
        </button>
        {msg && <span className="text-[11px] text-red-700">{msg}</span>}
      </span>
    </span>
  );
}
