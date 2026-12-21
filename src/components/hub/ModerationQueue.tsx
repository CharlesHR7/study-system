'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useLang } from '@/lib/i18n';

export type QueueFlag = {
  id: string;
  reason: string;
  createdAtLabel: string;
  postId: string;
  postTitle: string;
  reporterName: string;
};

export type QueueForumFlag = {
  id: string;
  reason: string;
  createdAtLabel: string;
  topicId: string;
  topicTitle: string;
  reporterName: string;
  isReply: boolean;
};

export type QueueRoomFlag = {
  id: string;
  reason: string;
  createdAtLabel: string;
  roomSlug: string;
  roomName: string;
  /** true = a denúncia é da SALA; false = de um conteúdo dentro dela. */
  isRoomReport: boolean;
  postTitle: string | null;
  reporterName: string;
};

export type QueueProposal = {
  id: string;
  sourceName: string;
  targetName: string;
  proposerName: string;
  note: string | null;
};

export type AppointedModerator = {
  id: string;
  email: string;
  appointedByName: string;
  appointedAtLabel: string;
  canRevoke: boolean;
};

/**
 * Fila de moderação (só moderadores veem): sinalizações abertas,
 * propostas de fusão pendentes e — pros fundadores/Admin — a gestão de
 * moderadores nomeados (nomear exige Especialista em ≥1 aeronave; tudo
 * fica registrado). Charles, 2026-11-29.
 */
export function ModerationQueue({
  flags,
  forumFlags,
  roomFlags,
  proposals,
  moderators,
  canAppoint,
}: {
  flags: QueueFlag[];
  forumFlags?: QueueForumFlag[];
  roomFlags?: QueueRoomFlag[];
  proposals: QueueProposal[];
  moderators: AppointedModerator[];
  canAppoint: boolean;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [appointMsg, setAppointMsg] = useState<string | null>(null);

  async function moderation(action: string, id: string) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch('/api/hub-one/moderation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, id }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'error');
      router.refresh();
    } catch {
      setError(t('hbSomethingWrong'));
    } finally {
      setBusyId(null);
    }
  }

  // Denúncia de sala (objecto próprio, Etapa B): resolve-se na rota
  // das salas — a fila é a mesma, o gesto é o mesmo.
  async function resolveRoomFlag(id: string) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/hub-one/rooms/flags/${id}/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'error');
      router.refresh();
    } catch {
      setError(t('hbSomethingWrong'));
    } finally {
      setBusyId(null);
    }
  }

  async function appoint() {
    if (!email.trim()) return;
    setBusyId('appoint');
    setError(null);
    setAppointMsg(null);
    try {
      const res = await fetch('/api/hub-one/moderators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'appoint', email: email.trim() }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'error');
      setEmail('');
      setAppointMsg(t('hbModAppointed'));
      router.refresh();
    } catch (e) {
      setError(e instanceof Error && e.message !== 'error' ? e.message : t('hbSomethingWrong'));
    } finally {
      setBusyId(null);
    }
  }

  async function revoke(id: string) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch('/api/hub-one/moderators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'revoke', id }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'error');
      router.refresh();
    } catch {
      setError(t('hbSomethingWrong'));
    } finally {
      setBusyId(null);
    }
  }

  const smallBtn =
    'rounded-full border border-[#d7dee8] px-3 py-1 text-[11px] font-semibold text-[#475569] transition hover:bg-[#f1f5f9] disabled:opacity-50';

  return (
    <section className="rounded-[20px] border border-[#f59e0b]/50 bg-[#fffbeb] p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <h2 className="font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">{t('hbQueueTitle')}</h2>
      {error ? <p className="mt-2 text-xs font-medium text-red-600">{error}</p> : null}

      <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
        {t('hbQueueFlags')} ({flags.length})
      </p>
      {flags.length === 0 ? (
        <p className="mt-1 text-xs text-[#64748b]">{t('hbQueueEmpty')}</p>
      ) : (
        <ul className="mt-1 space-y-2">
          {flags.map((f) => (
            <li key={f.id} className="flex flex-wrap items-center gap-2 text-sm text-[#334155]">
              <Link href={`/app/hub-one/post/${f.postId}`} className="font-semibold text-[#0b1e3a] underline decoration-[#d97706] decoration-2 underline-offset-2">
                {f.postTitle}
              </Link>
              <span className="text-xs text-[#64748b]">
                {f.reason} · {f.reporterName} · {f.createdAtLabel}
              </span>
              <button type="button" disabled={busyId === f.id} onClick={() => moderation('flag-resolve', f.id)} className={smallBtn}>
                {t('hbQueueResolve')}
              </button>
            </li>
          ))}
        </ul>
      )}

      {forumFlags && forumFlags.length > 0 && (
        <>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            {t('fmQueueForumFlags')} ({forumFlags.length})
          </p>
          <ul className="mt-1 space-y-2">
            {forumFlags.map((f) => (
              <li key={f.id} className="flex flex-wrap items-center gap-2 text-sm text-[#334155]">
                <Link href={`/app/forum/topic/${f.topicId}`} className="font-semibold text-[#0b1e3a] hover:underline">
                  {f.topicTitle}
                </Link>
                <span className="text-xs text-[#64748b]">
                  {f.reason} · {f.reporterName} · {f.createdAtLabel}
                  {f.isReply ? ` · ${t('fmQueueReplyBadge')}` : ''}
                </span>
                <button type="button" disabled={busyId === f.id} onClick={() => moderation('forum-flag-resolve', f.id)} className={smallBtn}>
                  {t('hbQueueResolve')}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {roomFlags && roomFlags.length > 0 && (
        <>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            {t('rmFlagQueueTitle')} ({roomFlags.length})
          </p>
          <ul className="mt-1 space-y-2">
            {roomFlags.map((f) => (
              <li key={f.id} className="flex flex-wrap items-center gap-2 text-sm text-[#334155]">
                <Link href={`/app/hub-one/rooms/${f.roomSlug}`} className="font-semibold text-[#0b1e3a] hover:underline">
                  {f.roomName}
                </Link>
                <span className="text-xs text-[#64748b]">
                  {f.isRoomReport ? t('rmFlagRoom') : (f.postTitle ?? '')} · {f.reason} · {f.reporterName} · {f.createdAtLabel}
                </span>
                <button type="button" disabled={busyId === f.id} onClick={() => resolveRoomFlag(f.id)} className={smallBtn}>
                  {t('hbQueueResolve')}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
        {t('hbQueueProposals')} ({proposals.length})
      </p>
      {proposals.length === 0 ? (
        <p className="mt-1 text-xs text-[#64748b]">{t('hbQueueEmpty')}</p>
      ) : (
        <ul className="mt-1 space-y-2">
          {proposals.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-2 text-sm text-[#334155]">
              <span className="font-semibold text-[#0b1e3a]">{p.sourceName} → {p.targetName}</span>
              <span className="text-xs text-[#64748b]">
                {p.proposerName}
                {p.note ? ` · ${p.note}` : ''}
              </span>
              <button type="button" disabled={busyId === p.id} onClick={() => moderation('proposal-execute', p.id)} className={smallBtn}>
                {t('hbQueueExecuteMerge')}
              </button>
              <button type="button" disabled={busyId === p.id} onClick={() => moderation('proposal-dismiss', p.id)} className={smallBtn}>
                {t('hbQueueDismiss')}
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
        {t('hbQueueModerators')}
      </p>
      {moderators.length === 0 ? (
        <p className="mt-1 text-xs text-[#64748b]">{t('hbQueueNoModerators')}</p>
      ) : (
        <ul className="mt-1 space-y-1.5">
          {moderators.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center gap-2 text-sm text-[#334155]">
              <span className="font-semibold text-[#0b1e3a]">{m.email}</span>
              <span className="text-xs text-[#64748b]">
                {t('hbModAppointedBy')} {m.appointedByName} · {m.appointedAtLabel}
              </span>
              {m.canRevoke ? (
                <button type="button" disabled={busyId === m.id} onClick={() => revoke(m.id)} className={smallBtn}>
                  {t('hbModRevoke')}
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      )}
      {canAppoint ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('hbModAppointPlaceholder')}
            className="w-64 rounded-lg border border-[#d7dee8] bg-white px-3 py-1.5 text-sm text-[#0b1e3a] outline-none focus:border-[#d97706]"
          />
          <button
            type="button"
            disabled={busyId === 'appoint'}
            onClick={appoint}
            className="rounded-full bg-[#0b1e3a] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0b1e3a] disabled:opacity-50"
          >
            {busyId === 'appoint' ? t('hbWorking') : t('hbModAppoint')}
          </button>
          {appointMsg ? <span className="text-xs font-medium text-emerald-700">{appointMsg}</span> : null}
        </div>
      ) : null}
      <p className="mt-2 text-[11px] leading-4 text-[#94a3b8]">{t('hbModAppointRule')}</p>
    </section>
  );
}
