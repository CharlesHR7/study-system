'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

import {
  FEEDBACK_TYPE_LABEL,
  SUPPORT_CATEGORIES,
  filterCases,
  normalizeCaseStatus,
  type CaseStatus,
  type CaseStatusFilter,
  type CaseCategoryFilter,
  type FeedbackType,
  type SupportCategory,
} from '@/lib/feedbackAdmin';

// Admin: caixa de suporte unificada (22/dez/2026; nasce como caixa
// de feedback NF-01). Todos os canais — /help, /feedback público,
// /app/feedback e o report junto a cada questão — caem aqui como
// CASOS: referência humana, categoria escolhida por quem enviou,
// estado novo → respondido → fechado, e fio de conversa. Responder
// entrega a resposta ao cliente pelos dois caminhos (caixa dele na
// app + e-mail) e marca o caso como respondido; fechar mantém o
// aviso histórico "report tratado" (PATCH /api/feedback) com a
// resolução opcional. Inglês, como todo o painel admin.

type FeedbackRow = {
  id: string;
  ref: string;
  createdAt: string;
  type: string;
  status: string;
  category: SupportCategory;
  contactEmail: string | null;
  lang: string;
  userId: string | null;
  user: { email: string; username: string | null } | null;
  questionId: string | null;
  licence: string | null;
  examDate: string | null;
  passed: boolean | null;
  score: string | null;
  topicsSeen: string | null;
  missingTopics: string | null;
  message: string;
};

type CaseMessage = {
  id: string;
  author: 'customer' | 'admin';
  body: string;
  createdAt: string;
};

const CATEGORY_LABEL: Record<SupportCategory, string> = {
  suporte: 'Support',
  pagamento: 'Payment',
  conteudo: 'Content error',
  sugestao: 'Suggestion',
  reclamacao: 'Complaint',
  outro: 'Other',
};

const CATEGORY_FILTERS: { key: CaseCategoryFilter; label: string }[] = [
  { key: 'ALL', label: 'All categories' },
  ...SUPPORT_CATEGORIES.map((c) => ({ key: c as CaseCategoryFilter, label: CATEGORY_LABEL[c] })),
];

const STATUS_FILTERS: { key: CaseStatusFilter; label: string }[] = [
  { key: 'NEW', label: 'New' },
  { key: 'ANSWERED', label: 'Answered' },
  { key: 'CLOSED', label: 'Closed' },
  { key: 'ALL', label: 'All' },
];

const STATUS_BADGE: Record<CaseStatus, { label: string; cls: string }> = {
  NEW: { label: 'New', cls: 'bg-amber-100 text-amber-800' },
  ANSWERED: { label: 'Answered', cls: 'bg-sky-100 text-sky-800' },
  CLOSED: { label: 'Closed', cls: 'bg-emerald-100 text-emerald-800' },
};

function FeedbackAdmin() {
  const [items, setItems] = useState<FeedbackRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<CaseCategoryFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<CaseStatusFilter>('NEW');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [threads, setThreads] = useState<Record<string, CaseMessage[]>>({});
  const [replyText, setReplyText] = useState('');
  const [closingId, setClosingId] = useState<string | null>(null);
  const [resolutionText, setResolutionText] = useState('');
  const [recoveryNote, setRecoveryNote] = useState('');
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/feedback');
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json();
      if (j.ok) setItems(j.items ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const visible = useMemo(
    () => filterCases(items, categoryFilter, statusFilter),
    [items, categoryFilter, statusFilter],
  );
  const newCount = useMemo(
    () => items.filter((i) => normalizeCaseStatus(i.status) === 'NEW').length,
    [items],
  );

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' });

  async function openCase(item: FeedbackRow) {
    if (openId === item.id) { setOpenId(null); return; }
    setOpenId(item.id);
    setReplyText('');
    setRecoveryNote('');
    setMsg('');
    if (!threads[item.id]) {
      try {
        const r = await fetch(`/api/feedback/${encodeURIComponent(item.id)}`);
        const j = await r.json().catch(() => ({}));
        if (j.ok) setThreads((prev) => ({ ...prev, [item.id]: j.messages ?? [] }));
      } catch {
        /* o fio mostra só a mensagem original */
      }
    }
  }

  async function sendReply(item: FeedbackRow) {
    const text = replyText.trim();
    if (!text) return;
    setBusyId(item.id); setMsg('');
    try {
      const r = await fetch(`/api/feedback/${encodeURIComponent(item.id)}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error ?? 'Could not send the reply.'); return; }
      setItems((prev) => prev.map((p) => (p.id === item.id ? { ...p, status: 'ANSWERED' } : p)));
      setThreads((prev) => ({
        ...prev,
        [item.id]: [
          ...(prev[item.id] ?? []),
          { id: `local-${Date.now()}`, author: 'admin' as const, body: text, createdAt: new Date().toISOString() },
        ],
      }));
      setReplyText('');
      if (j.threadStored === false) {
        setMsg('Reply delivered (mailbox + email). Note: the thread table is not in production yet (caixa-suporte-prod.sql pending), so this reply is not stored in the thread.');
      }
    } finally {
      setBusyId(null);
    }
  }

  // Disparo de recuperação (23/dez/2026): envia o link de
  // redefinição de senha para o e-mail do remetente do caso — o
  // admin nunca vê nem define a senha. A rota deixa a nota no fio
  // (no idioma do caso) e marca o caso como respondido.
  async function sendRecoveryLink(item: FeedbackRow) {
    setBusyId(item.id); setMsg(''); setRecoveryNote('');
    try {
      const r = await fetch(`/api/feedback/${encodeURIComponent(item.id)}/reset-link`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error ?? 'Could not send the recovery link.'); return; }
      setItems((prev) => prev.map((p) => (p.id === item.id ? { ...p, status: 'ANSWERED' } : p)));
      if (j.note) {
        setThreads((prev) => ({
          ...prev,
          [item.id]: [
            ...(prev[item.id] ?? []),
            { id: `local-${Date.now()}`, author: 'admin' as const, body: j.note as string, createdAt: new Date().toISOString() },
          ],
        }));
      }
      setRecoveryNote(
        j.threadStored === false
          ? `Recovery link sent to ${j.email}. Note: the thread table is not in production yet, so the note in the thread was not stored (the email went out).`
          : `Recovery link sent to ${j.email}.`,
      );
    } finally {
      setBusyId(null);
    }
  }

  async function submitStatus(item: FeedbackRow, status: string, resolution?: string) {
    setBusyId(item.id); setMsg('');
    try {
      const r = await fetch('/api/feedback', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: item.id,
          status,
          ...(resolution ? { resolution } : {}),
        }),
      });
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setMsg(j.error ?? 'Could not update.'); return; }
      setItems((prev) => prev.map((p) => (p.id === item.id ? { ...p, status: j.item.status } : p)));
      setClosingId(null);
      setResolutionText('');
    } finally {
      setBusyId(null);
    }
  }

  if (forbidden) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }

  const filterBtn = (active: boolean) =>
    `rounded-full px-3 py-1 text-xs font-semibold border ${
      active
        ? 'bg-[#0b1e3a] text-white border-[#0b1e3a]'
        : 'bg-white text-[#334155] border-[#d7dee8] hover:bg-[#f7f8fa]'
    }`;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button asChild variant="outline" className="btn-outline-light">
        <Link href="/app/admin">
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">Back to Admin panel</span>
        </Link>
      </Button>

      <div>
        <h1 className="text-xl font-bold text-[#0d213f]">Support inbox</h1>
        <p className="text-sm text-[#64748b]">
          Every case from the help page, the public feedback form, the in-app feedback
          page and the per-question reports — newest first (latest 100).
          {!loading && ` ${newCount} new.`} Open a case to read the whole conversation
          and reply: your reply reaches the customer in their in-app mailbox AND by
          email, and the case becomes Answered. Closing a case keeps the historic
          “report handled” mailbox note (write what was done in the box that appears).
          For a customer locked out of their account, “Send recovery link” emails them
          the password-reset link for their account email — you never see or set
          their password.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {CATEGORY_FILTERS.map((f) => (
          <button key={f.key} onClick={() => setCategoryFilter(f.key)} className={filterBtn(categoryFilter === f.key)}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_FILTERS.map((f) => (
          <button key={f.key} onClick={() => setStatusFilter(f.key)} className={filterBtn(statusFilter === f.key)}>
            {f.label}
          </button>
        ))}
      </div>

      {msg && <p className="text-sm text-[#b91c1c]">{msg}</p>}

      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-[#64748b]">Loading cases…</p>
        ) : visible.length === 0 ? (
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 text-sm text-[#64748b] shadow-sm">
            {items.length === 0
              ? 'No cases received yet.'
              : 'Nothing matches these filters.'}
          </div>
        ) : (
          visible.map((item) => {
            const status = normalizeCaseStatus(item.status);
            const badge = STATUS_BADGE[status];
            const isOpen = openId === item.id;
            const thread = threads[item.id] ?? [];
            return (
              <div key={item.id} className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#0b1e3a]">{item.ref}</span>
                  <span className="rounded-full bg-[#0b1e3a] px-2 py-0.5 text-[11px] font-bold text-white">
                    {CATEGORY_LABEL[item.category] ?? item.category}
                  </span>
                  <span className="rounded-full bg-[#f1f5f9] px-2 py-0.5 text-[11px] font-bold text-[#334155]">
                    {FEEDBACK_TYPE_LABEL[item.type as FeedbackType] ?? item.type}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${badge.cls}`}>
                    {badge.label}
                  </span>
                  <span className="text-xs text-[#94a3b8]">{fmt(item.createdAt)}</span>
                  <button
                    onClick={() => void openCase(item)}
                    className="ml-auto rounded-lg border border-[#d7dee8] px-3 py-1 text-xs text-[#334155] hover:bg-[#f7f8fa]"
                  >
                    {isOpen ? 'Close view' : 'Open case'}
                  </button>
                </div>

                <div className="mt-2 text-xs text-[#64748b]">
                  {item.user ? (
                    <>
                      From <span className="font-semibold text-[#334155]">{item.user.email}</span>
                      {item.user.username ? <> · {item.user.username}</> : null}
                    </>
                  ) : item.contactEmail ? (
                    <>
                      From <span className="font-semibold text-[#334155]">{item.contactEmail}</span>
                      {' '}(no account)
                    </>
                  ) : (
                    'From an anonymous / signed-out sender'
                  )}
                  {item.licence ? <> · Licence: <span className="font-mono">{item.licence}</span></> : null}
                  {item.questionId ? (
                    <>
                      {' '}· Question:{' '}
                      <Link
                        href={`/question/${encodeURIComponent(item.questionId)}`}
                        className="font-mono font-semibold text-[#0d213f] underline decoration-dotted underline-offset-2 hover:decoration-solid"
                      >
                        {item.questionId}
                      </Link>
                    </>
                  ) : null}
                </div>

                {!isOpen && (
                  <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm text-[#475569]">{item.message}</p>
                )}

                {item.type === 'EXAM_REPORT' && (
                  <div className="mt-3 space-y-1 rounded-xl bg-[#f7f8fa] px-3 py-2 text-xs text-[#334155]">
                    {item.examDate ? <p><span className="font-semibold">Exam date:</span> {item.examDate}</p> : null}
                    {item.passed != null ? (
                      <p><span className="font-semibold">Result:</span> {item.passed ? 'Passed' : 'Did not pass'}{item.score ? ` · Score: ${item.score}` : ''}</p>
                    ) : item.score ? (
                      <p><span className="font-semibold">Score:</span> {item.score}</p>
                    ) : null}
                    {item.topicsSeen ? <p><span className="font-semibold">Topics seen:</span> {item.topicsSeen}</p> : null}
                    {item.missingTopics ? <p><span className="font-semibold">Missing topics:</span> {item.missingTopics}</p> : null}
                  </div>
                )}

                {isOpen && (
                  <div className="mt-4 space-y-3 border-t border-[#e2e8f0] pt-4">
                    <div className="rounded-xl bg-[#f7f8fa] px-4 py-3">
                      <div className="text-[11px] font-bold uppercase tracking-wide text-[#64748b]">
                        Customer · {fmt(item.createdAt)}
                      </div>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-[#334155]">{item.message}</p>
                    </div>
                    {thread.map((m) => (
                      <div
                        key={m.id}
                        className={`rounded-xl px-4 py-3 ${
                          m.author === 'admin' ? 'bg-[#0b1e3a] text-white' : 'bg-[#f7f8fa]'
                        }`}
                      >
                        <div
                          className={`text-[11px] font-bold uppercase tracking-wide ${
                            m.author === 'admin' ? 'text-amber-400' : 'text-[#64748b]'
                          }`}
                        >
                          {m.author === 'admin' ? 'Hangar 101' : 'Customer'} · {fmt(m.createdAt)}
                        </div>
                        <p className="mt-1 whitespace-pre-wrap text-sm">{m.body}</p>
                      </div>
                    ))}

                    <div className="space-y-2">
                      <label
                        htmlFor={`reply-${item.id}`}
                        className="block text-xs font-semibold text-[#334155]"
                      >
                        Reply to the customer (goes to their in-app mailbox and their email)
                      </label>
                      <textarea
                        id={`reply-${item.id}`}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        rows={3}
                        maxLength={10000}
                        placeholder="Write the reply as the customer will read it…"
                        className="w-full rounded-lg border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#334155] placeholder:text-[#94a3b8] focus:border-[#0b1e3a] focus:outline-none"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => void sendReply(item)}
                          disabled={busyId === item.id || !replyText.trim()}
                          className="rounded-lg bg-[#0b1e3a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#16305c] disabled:opacity-50"
                        >
                          {busyId === item.id ? 'Sending…' : 'Send reply'}
                        </button>
                        {(item.user?.email || item.contactEmail) ? (
                          <button
                            onClick={() => void sendRecoveryLink(item)}
                            disabled={busyId === item.id}
                            className="rounded-lg border border-[#d7dee8] bg-white px-3 py-1.5 text-xs text-[#334155] hover:bg-[#f7f8fa] disabled:opacity-50"
                          >
                            {busyId === item.id ? 'Sending…' : 'Send recovery link'}
                          </button>
                        ) : (
                          <span className="self-center text-xs text-[#94a3b8]">
                            No sender email on this case — a recovery link cannot be sent.
                          </span>
                        )}
                        {status !== 'CLOSED' && closingId !== item.id && (
                          <button
                            onClick={() => { setClosingId(item.id); setResolutionText(''); setMsg(''); }}
                            disabled={busyId === item.id}
                            className="rounded-lg border border-[#d7dee8] bg-white px-3 py-1.5 text-xs text-[#334155] hover:bg-[#f7f8fa] disabled:opacity-50"
                          >
                            Close case
                          </button>
                        )}
                        {status === 'CLOSED' && (
                          <button
                            onClick={() => void submitStatus(item, 'NEW')}
                            disabled={busyId === item.id}
                            className="rounded-lg border border-[#d7dee8] bg-white px-3 py-1.5 text-xs text-[#334155] hover:bg-[#f7f8fa] disabled:opacity-50"
                          >
                            Reopen
                          </button>
                        )}
                      </div>
                      {recoveryNote && (
                        <p className="text-xs font-semibold text-emerald-700">{recoveryNote}</p>
                      )}
                    </div>

                    {closingId === item.id && (
                      <div className="space-y-2 rounded-xl bg-[#f7f8fa] px-3 py-3">
                        <label
                          htmlFor={`resolution-${item.id}`}
                          className="block text-xs font-semibold text-[#334155]"
                        >
                          What was done? (optional, up to 300 characters)
                        </label>
                        <textarea
                          id={`resolution-${item.id}`}
                          value={resolutionText}
                          onChange={(e) => setResolutionText(e.target.value)}
                          maxLength={300}
                          rows={2}
                          placeholder="e.g. Fixed: the sheet now defines the term and the question links to it."
                          className="w-full rounded-lg border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#334155] placeholder:text-[#94a3b8] focus:border-[#0b1e3a] focus:outline-none"
                        />
                        <p className="text-xs text-[#64748b]">
                          {item.user
                            ? `Sent as written, in a mailbox note to ${item.user.email} — it is not translated. Leave empty to send the note without it.`
                            : 'Anonymous / signed-out case: no mailbox note can be sent, but the case is still closed.'}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => void submitStatus(item, 'CLOSED', resolutionText.trim() || undefined)}
                            disabled={busyId === item.id}
                            className="rounded-lg bg-[#0b1e3a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#16305c] disabled:opacity-50"
                          >
                            {busyId === item.id ? 'Saving…' : 'Confirm close'}
                          </button>
                          <button
                            onClick={() => { setClosingId(null); setResolutionText(''); }}
                            disabled={busyId === item.id}
                            className="rounded-lg border border-[#d7dee8] bg-white px-3 py-1.5 text-xs text-[#334155] hover:bg-[#f7f8fa] disabled:opacity-50"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default function FeedbackAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#64748b]">Loading…</div>}>
      <FeedbackAdmin />
    </Suspense>
  );
}
