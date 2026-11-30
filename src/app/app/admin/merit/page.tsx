'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// Admin: concessões manuais de mérito do ranking por licença — os
// dois caminhos que NÃO são automáticos ('question' = questão
// contribuída aceita no banco; 'exam_result' = resultado real de
// prova compartilhado e aceito, ex.: via EXAM_REPORT no feedback).
// Gravar avisa o membro na caixa de notificações dele, já com a
// posição no ranking se ele entrar no quadro. O caminho 'exam'
// (>90% no app) é automático e não passa por aqui. Inglês, como todo
// o painel admin.

type MeritEventRow = {
  id: string;
  email: string;
  username: string | null;
  world: string;
  kind: string;
  refKey: string;
  score: number | null;
  createdAt: string;
};

const WORLDS = [
  { key: 'm', label: 'Licence M' },
  { key: 'e', label: 'Licence E' },
  { key: 's', label: 'Licence S' },
  { key: 'balloons', label: 'Balloons' },
  { key: 'regs', label: 'REGS' },
];

const KIND_LABEL: Record<string, string> = {
  exam: 'Exam >90% (automatic)',
  question: 'Question accepted',
  exam_result: 'Real exam result accepted',
};

function MeritAdmin() {
  const [events, setEvents] = useState<MeritEventRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [email, setEmail] = useState('');
  const [world, setWorld] = useState('m');
  const [kind, setKind] = useState<'question' | 'exam_result'>('question');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/admin/merit-grants');
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json();
      if (j.ok) setEvents(j.events ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function grant(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg('');
    const r = await fetch('/api/admin/merit-grants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, world, kind, note }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) {
      const pos = j.standing?.position;
      setMsg(
        `Merit recorded for ${email} (${WORLDS.find((w) => w.key === world)?.label}, ${KIND_LABEL[kind]}).` +
        (pos ? ` He is #${pos} in that ranking now.` : '') +
        ' The member was notified in-app.',
      );
      setEmail(''); setNote('');
      load();
    } else {
      setMsg(j.error ?? 'Something went wrong.');
    }
  }

  async function revoke(id: string) {
    await fetch(`/api/admin/merit-grants?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    load();
  }

  if (forbidden) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }

  const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-CA');

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/app/admin"
        className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="text-sm">Admin panel</span>
      </Link>

      <div>
        <h1 className="text-xl font-bold text-[#0d213f]">Merit grants</h1>
        <p className="text-sm text-[#64748b]">
          Record ranking merit for the two manual paths: a contributed question accepted into
          the question bank, or a real exam result the member shared and you accepted (for
          example, an exam report from Feedback). The member is notified in-app right away,
          with his ranking position when he makes the board. Scoring above 90% in an app exam
          records itself automatically — never grant that here.
        </p>
      </div>

      <form onSubmit={grant} className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-4 space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="merit-email" className="block text-xs font-semibold uppercase tracking-wide text-[#64748b] mb-1">
              Member e-mail
            </label>
            <input id="merit-email" value={email} onChange={(e) => setEmail(e.target.value)} required type="email"
              placeholder="member@email.com"
              className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f] placeholder:text-[#94a3b8]" />
          </div>
          <div>
            <label htmlFor="merit-world" className="block text-xs font-semibold uppercase tracking-wide text-[#64748b] mb-1">
              Licence world
            </label>
            <select id="merit-world" value={world} onChange={(e) => setWorld(e.target.value)}
              className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f]">
              {WORLDS.map((w) => (
                <option key={w.key} value={w.key}>{w.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="merit-kind" className="block text-xs font-semibold uppercase tracking-wide text-[#64748b] mb-1">
              Merit path
            </label>
            <select id="merit-kind" value={kind} onChange={(e) => setKind(e.target.value as 'question' | 'exam_result')}
              className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f]">
              <option value="question">Question accepted into the bank</option>
              <option value="exam_result">Real exam result accepted</option>
            </select>
          </div>
          <div>
            <label htmlFor="merit-note" className="block text-xs font-semibold uppercase tracking-wide text-[#64748b] mb-1">
              Note (optional)
            </label>
            <input id="merit-note" value={note} onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. question about torque links, exam report 12/nov"
              className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f] placeholder:text-[#94a3b8]" />
          </div>
        </div>
        <button type="submit" disabled={busy}
          className="rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold disabled:opacity-50">
          {busy ? 'Recording…' : 'Record merit'}
        </button>
        {msg && <p className="text-sm text-emerald-700">{msg}</p>}
      </form>

      <div className="space-y-2">
        <h2 className="text-sm font-semibold text-[#0d213f]">Recent merit events (all paths)</h2>
        {loading ? (
          <p className="text-sm text-[#64748b]">Loading merit events…</p>
        ) : events.length === 0 ? (
          <p className="text-sm text-[#64748b]">No merit events recorded yet.</p>
        ) : (
          events.map((ev) => (
            <div key={ev.id} className="flex flex-wrap items-center gap-3 rounded-xl bg-white border border-[#eef1f5] px-3 py-2">
              <div className="text-xs text-[#334155]">
                <span className="font-semibold">{ev.email}</span>
                {' '}· {WORLDS.find((w) => w.key === ev.world)?.label ?? ev.world}
                {' '}· {KIND_LABEL[ev.kind] ?? ev.kind}
                {ev.kind === 'exam' && ev.score != null ? ` (${ev.score}%)` : ''}
                <span className="text-[#64748b]"> · {fmt(ev.createdAt)}</span>
              </div>
              <button onClick={() => revoke(ev.id)}
                className="ml-auto rounded-lg border border-[#d7dee8] px-3 py-1 text-xs text-[#b91c1c] hover:bg-[#f7f8fa]">
                Revoke
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default function MeritAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#64748b]">Loading…</div>}>
      <MeritAdmin />
    </Suspense>
  );
}
