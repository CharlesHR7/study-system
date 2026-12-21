'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, BellOff, CheckCircle2, Flag, Pencil } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const pillBtn =
  'inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] px-3 py-1 text-[11px] font-semibold text-[#475569] transition hover:bg-[#f1f5f9] disabled:opacity-50';

function writeError(t: (k: any) => string, j: any): string {
  if (j?.code === 'links') return t('fmLinksBlocked');
  if (j?.code === 'rate') return t('fmTooFast');
  return j?.error ?? t('hbSomethingWrong');
}

/** Seguir/deixar de seguir o tópico — quem segue é avisado na caixa. */
export function ForumFollowButton({
  topicId,
  initial,
}: {
  topicId: string;
  initial: boolean;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [following, setFollowing] = useState(initial);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    setBusy(true);
    try {
      const r = await fetch(`/api/forum/topics/${topicId}/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscribed: !following }),
      });
      const j = await r.json().catch(() => ({}));
      if (j.ok) {
        setFollowing(!!j.subscribed);
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" disabled={busy} onClick={toggle} className={pillBtn}>
      {following ? <Bell className="h-3.5 w-3.5" /> : <BellOff className="h-3.5 w-3.5" />}
      {following ? t('fmFollowingBtn') : t('fmFollowBtn')}
    </button>
  );
}

/** Formulário de resposta — responder subscreve o tópico automaticamente. */
export function ForumReplyForm({ topicId }: { topicId: string }) {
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
    try {
      const r = await fetch(`/api/forum/topics/${topicId}/replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body }),
      });
      const j = await r.json().catch(() => ({}));
      if (j.ok) {
        setBody('');
        router.refresh();
      } else {
        setMsg(writeError(t, j));
      }
    } catch {
      setMsg(t('hbSomethingWrong'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={4}
        maxLength={4000}
        placeholder={t('fmReplyPh')}
        className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a] placeholder:text-[#94a3b8]"
      />
      <div className="flex items-center gap-3">
        <Button
          type="submit"
          disabled={busy || !body.trim()}
          className="rounded-full bg-amber-500 px-5 py-2 text-sm font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-50"
        >
          {t('fmSendReply')}
        </Button>
        {msg && <span className="text-sm text-red-700">{msg}</span>}
      </div>
    </form>
  );
}

/** Marcar/desmarcar a resposta aceite (quem perguntou ou moderador). */
export function ForumAcceptButton({
  topicId,
  replyId,
  accepted,
}: {
  topicId: string;
  replyId: string;
  accepted: boolean;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function click() {
    setBusy(true);
    try {
      const r = await fetch(`/api/forum/topics/${topicId}/accept`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ replyId: accepted ? null : replyId }),
      });
      const j = await r.json().catch(() => ({}));
      if (j.ok) router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" disabled={busy} onClick={click} className={pillBtn}>
      <CheckCircle2 className="h-3.5 w-3.5" />
      {accepted ? t('fmUnaccept') : t('fmAccept')}
    </button>
  );
}

/** Editar o próprio tópico — botão só aparece ao autor (a página só o
 * renderiza para ele; a API confirma a autoria no servidor, 403). */
export function ForumEditTopicButton({
  topicId,
  initialTitle,
  initialBody,
}: {
  topicId: string;
  initialTitle: string;
  initialBody: string;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(initialTitle);
  const [body, setBody] = useState(initialBody);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  async function save() {
    if (title.trim().length < 3 || !body.trim()) return;
    setBusy(true);
    setMsg('');
    try {
      const r = await fetch(`/api/forum/topics/${topicId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body }),
      });
      const j = await r.json().catch(() => ({}));
      if (j.ok) {
        setOpen(false);
        router.refresh();
      } else {
        setMsg(writeError(t, j));
      }
    } catch {
      setMsg(t('hbSomethingWrong'));
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={pillBtn}>
        <Pencil className="h-3.5 w-3.5" />
        {t('fmEdit')}
      </button>
    );
  }

  return (
    <div className="w-full space-y-3">
      <div className="space-y-1">
        <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('fmTopicTitle')}</label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={160}
          className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a]"
        />
      </div>
      <div className="space-y-1">
        <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('fmTopicBody')}</label>
        <Textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={6}
          maxLength={8000}
          className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a]"
        />
      </div>
      <div className="flex items-center gap-2">
        <button type="button" disabled={busy} onClick={save} className={pillBtn}>
          {t('hbSave')}
        </button>
        <button type="button" disabled={busy} onClick={() => setOpen(false)} className={pillBtn}>
          {t('hbCancel')}
        </button>
        {msg && <span className="text-[11px] text-red-700">{msg}</span>}
      </div>
    </div>
  );
}

/** Editar a própria resposta — idem: só o autor vê, a API confirma. */
export function ForumEditReplyButton({
  topicId,
  replyId,
  initialBody,
}: {
  topicId: string;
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
      const r = await fetch(`/api/forum/topics/${topicId}/replies/${replyId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body }),
      });
      const j = await r.json().catch(() => ({}));
      if (j.ok) {
        setOpen(false);
        router.refresh();
      } else {
        setMsg(writeError(t, j));
      }
    } catch {
      setMsg(t('hbSomethingWrong'));
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={pillBtn}>
        <Pencil className="h-3.5 w-3.5" />
        {t('fmEdit')}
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
        className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a]"
      />
      <span className="flex items-center gap-2">
        <button type="button" disabled={busy} onClick={save} className={pillBtn}>
          {t('hbSave')}
        </button>
        <button type="button" disabled={busy} onClick={() => setOpen(false)} className={pillBtn}>
          {t('hbCancel')}
        </button>
        {msg && <span className="text-[11px] text-red-700">{msg}</span>}
      </span>
    </span>
  );
}

/** Denunciar um tópico ou uma resposta — cai na fila de moderação do Hub. */
export function ForumFlagButton({
  topicId,
  replyId,
}: {
  topicId: string;
  replyId?: string;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [msg, setMsg] = useState('');

  async function send() {
    if (reason.trim().length < 3) return;
    setBusy(true);
    setMsg('');
    try {
      const r = await fetch('/api/forum/flags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId, replyId, reason }),
      });
      const j = await r.json().catch(() => ({}));
      if (j.ok) {
        setDone(true);
        setOpen(false);
      } else {
        setMsg(j.error ?? t('hbSomethingWrong'));
      }
    } catch {
      setMsg(t('hbSomethingWrong'));
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return <span className="text-[11px] font-medium text-[#15803d]">{t('fmFlagDone')}</span>;
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button type="button" onClick={() => setOpen((o) => !o)} className={pillBtn}>
        <Flag className="h-3.5 w-3.5" />
        {t('fmFlag')}
      </button>
      {open && (
        <span className="inline-flex items-center gap-2">
          <Input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder={t('fmFlagReasonPh')}
            maxLength={500}
            className="h-8 w-56 rounded-full bg-white text-xs"
          />
          <button type="button" disabled={busy} onClick={send} className={pillBtn}>
            {t('fmFlagSend')}
          </button>
          {msg && <span className="text-[11px] text-red-700">{msg}</span>}
        </span>
      )}
    </span>
  );
}
