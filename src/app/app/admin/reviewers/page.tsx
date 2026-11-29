'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

type Grant = {
  id: string;
  email: string;
  note: string | null;
  grantedBy: string;
  expiresAt: string;
  revokedAt: string | null;
  createdAt: string;
};

function ReviewersAdmin() {
  const [grants, setGrants] = useState<Grant[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [email, setEmail] = useState('');
  const [days, setDays] = useState(30);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/admin/reviewer-grants');
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json();
      if (j.ok) setGrants(j.grants);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function grant(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg('');
    const r = await fetch('/api/admin/reviewer-grants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, days, note }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) { setMsg(`Access granted to ${email} for ${days} days.${j.inviteSent ? ' Invite email sent.' : ''}`); setEmail(''); setNote(''); load(); }
    else setMsg(j.error ?? 'Something went wrong.');
  }

  async function revoke(id: string) {
    await fetch(`/api/admin/reviewer-grants?id=${id}`, { method: 'DELETE' });
    load();
  }

  const [inviteState, setInviteState] = useState<Record<string, string>>({});
  async function invite(email: string) {
    setInviteState((s) => ({ ...s, [email]: 'Sending…' }));
    const r = await fetch('/api/admin/reviewer-grants/invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const j = await r.json().catch(() => ({}));
    setInviteState((s) => ({ ...s, [email]: j.ok ? 'Invite sent ✓' : `Failed: ${j.error ?? 'error'}` }));
  }

  if (forbidden) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }

  const now = Date.now();
  const status = (g: Grant) =>
    g.revokedAt ? 'Revoked' : new Date(g.expiresAt).getTime() < now ? 'Expired' : 'Active';

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href={ROUTES.appHome}
        className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="text-sm">Back</span>
      </Link>

      <div>
        <h1 className="text-xl font-bold text-[#0d213f]">Reviewer access</h1>
        <p className="text-sm text-[#64748b]">
          Give a trusted colleague temporary full access (all licences, premium + logbook) so they
          can validate the question bank. Access expires on its own and can be revoked anytime.
          The colleague just creates an account with the same e-mail — the access is already waiting.
        </p>
      </div>

      <form onSubmit={grant} className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-4 space-y-3">
        <div className="grid gap-3 sm:grid-cols-[1fr_150px]">
          <div>
            <label htmlFor="reviewer-email" className="block text-xs font-semibold uppercase tracking-wide text-[#64748b] mb-1">
              Colleague e-mail
            </label>
            <input id="reviewer-email" value={email} onChange={(e) => setEmail(e.target.value)} required type="email"
              placeholder="colleague@email.com"
              className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f] placeholder:text-[#94a3b8]" />
          </div>
          <div>
            <label htmlFor="reviewer-days" className="block text-xs font-semibold uppercase tracking-wide text-[#64748b] mb-1">
              Duration (days)
            </label>
            <input id="reviewer-days" value={days} onChange={(e) => setDays(Number(e.target.value))} type="number" min={1} max={365}
              className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f]" />
          </div>
        </div>
        <input value={note} onChange={(e) => setNote(e.target.value)}
          placeholder="Note (e.g. name — who is this?)"
          className="w-full rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0d213f] placeholder:text-[#94a3b8]" />
        <button type="submit" disabled={busy}
          className="rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold disabled:opacity-50">
          {busy ? 'Granting…' : 'Grant access'}
        </button>
        {msg && <p className="text-sm text-emerald-700">{msg}</p>}
      </form>

      <div className="space-y-2">
        {grants.map((g) => (
          <div key={g.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#0d213f] truncate">{g.email}</div>
              <div className="text-xs text-[#64748b]">
                {g.note ? `${g.note} · ` : ''}until {new Date(g.expiresAt).toLocaleDateString()} · by {g.grantedBy}
              </div>
            </div>
            <span className={`ml-auto text-xs font-bold ${status(g) === 'Active' ? 'text-emerald-700' : 'text-[#94a3b8]'}`}>
              {status(g)}
            </span>
            {status(g) === 'Active' && (
              <>
                <button onClick={() => invite(g.email)}
                  className="rounded-lg bg-[#0b1e3a] px-3 py-1 text-xs font-semibold text-white hover:bg-[#122e56]">
                  Send invite
                </button>
                <button onClick={() => revoke(g.id)}
                  className="rounded-lg border border-[#d7dee8] px-3 py-1 text-xs text-[#334155] hover:bg-[#f7f8fa]">
                  Revoke
                </button>
                {inviteState[g.email] && (
                  <span className="w-full text-xs text-[#64748b]">{inviteState[g.email]}</span>
                )}
              </>
            )}
          </div>
        ))}
        {loading ? (
          <p className="text-sm text-[#64748b]">Loading reviewer access…</p>
        ) : grants.length === 0 ? (
          <p className="text-sm text-[#64748b]">No reviewer access granted yet.</p>
        ) : null}
      </div>
    </div>
  );
}

export default function ReviewersAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#64748b]">Loading…</div>}>
      <ReviewersAdmin />
    </Suspense>
  );
}
