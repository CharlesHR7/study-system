'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

import {
  FEEDBACK_TYPE_LABEL,
  filterFeedbackItems,
  toggledFeedbackStatus,
  type FeedbackStatusFilter,
  type FeedbackType,
  type FeedbackTypeFilter,
} from '@/lib/feedbackAdmin';

// Admin: caixa de entrada do feedback (NF-01, Mission 4). Até aqui os
// envios de /app/feedback (reports de questões do motor de estudo,
// reports de exame e mensagens gerais) gravavam na tabela Feedback e
// o GET /api/feedback existia admin-gated — mas NENHUMA página o lia.
// Esta página é essa superfície: lista por data (mais recentes
// primeiro), filtra por tipo e por estado, e marca como tratado
// (PATCH /api/feedback, NEW ⇄ DONE). Inglês, como todo o painel admin.

type FeedbackRow = {
  id: string;
  createdAt: string;
  type: string;
  status: string;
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

const TYPE_FILTERS: { key: FeedbackTypeFilter; label: string }[] = [
  { key: 'ALL', label: 'All types' },
  { key: 'QUESTION_REPORT', label: 'Question reports' },
  { key: 'EXAM_REPORT', label: 'Exam reports' },
  { key: 'GENERAL', label: 'General' },
];

const STATUS_FILTERS: { key: FeedbackStatusFilter; label: string }[] = [
  { key: 'NEW', label: 'New' },
  { key: 'DONE', label: 'Handled' },
  { key: 'ALL', label: 'All' },
];

function FeedbackAdmin() {
  const [items, setItems] = useState<FeedbackRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [typeFilter, setTypeFilter] = useState<FeedbackTypeFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<FeedbackStatusFilter>('NEW');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [resolutionText, setResolutionText] = useState('');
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
    () => filterFeedbackItems(items, typeFilter, statusFilter),
    [items, typeFilter, statusFilter],
  );
  const newCount = useMemo(() => items.filter((i) => i.status === 'NEW').length, [items]);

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
      setResolvingId(null);
      setResolutionText('');
    } finally {
      setBusyId(null);
    }
  }

  // Reabrir é um clique, como até aqui. Marcar como tratado abre
  // primeiro o campo da resolução (abaixo): quem reportou recebe uma
  // nota na própria caixa com o que foi feito.
  function toggle(item: FeedbackRow) {
    if (item.status === 'DONE') {
      void submitStatus(item, toggledFeedbackStatus(item.status));
      return;
    }
    setMsg('');
    setResolutionText('');
    setResolvingId(item.id);
  }

  if (forbidden) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' });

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
        <h1 className="text-xl font-bold text-[#0d213f]">Feedback inbox</h1>
        <p className="text-sm text-[#64748b]">
          Everything members send from the feedback page: question reports from the study
          engine, real exam reports and general messages — newest first (latest 100).
          {!loading && ` ${newCount} new.`} Mark an item handled when it has been dealt
          with; handled items can be reopened. When you mark one handled, the member
          who sent it gets a mailbox note with what was done — write the resolution
          in the box that appears (optional).
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {TYPE_FILTERS.map((f) => (
          <button key={f.key} onClick={() => setTypeFilter(f.key)} className={filterBtn(typeFilter === f.key)}>
            {f.label}
          </button>
        ))}
        <span className="mx-1 hidden h-4 w-px bg-[#d7dee8] sm:block" />
        {STATUS_FILTERS.map((f) => (
          <button key={f.key} onClick={() => setStatusFilter(f.key)} className={filterBtn(statusFilter === f.key)}>
            {f.label}
          </button>
        ))}
      </div>

      {msg && <p className="text-sm text-[#b91c1c]">{msg}</p>}

      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-[#64748b]">Loading feedback…</p>
        ) : visible.length === 0 ? (
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 text-sm text-[#64748b] shadow-sm">
            {items.length === 0
              ? 'No feedback received yet.'
              : 'Nothing matches these filters.'}
          </div>
        ) : (
          visible.map((item) => (
            <div key={item.id} className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#0b1e3a] px-2 py-0.5 text-[11px] font-bold text-white">
                  {FEEDBACK_TYPE_LABEL[item.type as FeedbackType] ?? item.type}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    item.status === 'DONE'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {item.status === 'DONE' ? 'Handled' : 'New'}
                </span>
                <span className="text-xs text-[#94a3b8]">{fmt(item.createdAt)}</span>
                {resolvingId !== item.id && (
                  <button
                    onClick={() => toggle(item)}
                    disabled={busyId === item.id}
                    className="ml-auto rounded-lg border border-[#d7dee8] px-3 py-1 text-xs text-[#334155] hover:bg-[#f7f8fa] disabled:opacity-50"
                  >
                    {busyId === item.id
                      ? 'Saving…'
                      : item.status === 'DONE'
                        ? 'Reopen'
                        : 'Mark as handled'}
                  </button>
                )}
              </div>

              <div className="mt-2 text-xs text-[#64748b]">
                {item.user ? (
                  <>
                    From <span className="font-semibold text-[#334155]">{item.user.email}</span>
                    {item.user.username ? <> · {item.user.username}</> : null}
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

              <p className="mt-2 whitespace-pre-wrap text-sm text-[#475569]">{item.message}</p>

              {resolvingId === item.id && (
                <div className="mt-3 space-y-2 rounded-xl bg-[#f7f8fa] px-3 py-3">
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
                      : 'Anonymous / signed-out report: no mailbox note can be sent, but the item is still marked handled.'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => void submitStatus(item, 'DONE', resolutionText.trim() || undefined)}
                      disabled={busyId === item.id}
                      className="rounded-lg bg-[#0b1e3a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#16305c] disabled:opacity-50"
                    >
                      {busyId === item.id ? 'Saving…' : 'Confirm handled'}
                    </button>
                    <button
                      onClick={() => { setResolvingId(null); setResolutionText(''); }}
                      disabled={busyId === item.id}
                      className="rounded-lg border border-[#d7dee8] bg-white px-3 py-1.5 text-xs text-[#334155] hover:bg-[#f7f8fa] disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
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
            </div>
          ))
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
