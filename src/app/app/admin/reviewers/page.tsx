'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';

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
  const [forbidden, setForbidden] = useState(false);
  const [email, setEmail] = useState('');
  const [days, setDays] = useState(30);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const r = await fetch('/api/admin/reviewer-grants');
    if (r.status === 403) { setForbidden(true); return; }
    const j = await r.json();
    if (j.ok) setGrants(j.grants);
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
    if (j.ok) { setMsg(`Access granted to ${email} for ${days} days.`); setEmail(''); setNote(''); load(); }
    else setMsg(j.error ?? 'Something went wrong.');
  }

  async function revoke(id: string) {
    await fetch(`/api/admin/reviewer-grants?id=${id}`, { method: 'DELETE' });
    load();
  }

  if (forbidden) {
    return <div className="p-6 text-white/80">This page is for the site admin only.</div>;
  }

  const now = Date.now();
  const status = (g: Grant) =>
    g.revokedAt ? 'Revoked' : new Date(g.expiresAt).getTime() < now ? 'Expired' : 'Active';

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Reviewer access</h1>
        <p className="text-sm text-white/70">
          Give a trusted colleague temporary full access (all licences, premium + logbook) so they
          can validate the question bank. Access expires on its own and can be revoked anytime.
          The colleague just creates an account with the same e-mail — the access is already waiting.
        </p>
      </div>

      <form onSubmit={grant} className="rounded-2xl border border-white/15 bg-white/5 p-4 space-y-3">
        <div className="grid gap-3 sm:grid-cols-[1fr_110px]">
          <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email"
            placeholder="colleague@email.com"
            className="rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/40" />
          <input value={days} onChange={(e) => setDays(Number(e.target.value))} type="number" min={1} max={365}
            className="rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-sm text-white" />
        </div>
        <input value={note} onChange={(e) => setNote(e.target.value)}
          placeholder="Note (e.g. name — who is this?)"
          className="w-full rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/40" />
        <button type="submit" disabled={busy}
          className="rounded-xl bg-white text-black px-4 py-2 text-sm font-semibold disabled:opacity-50">
          {busy ? 'Granting…' : 'Grant access'}
        </button>
        {msg && <p className="text-sm text-emerald-300">{msg}</p>}
      </form>

      <div className="space-y-2">
        {grants.map((g) => (
          <div key={g.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white truncate">{g.email}</div>
              <div className="text-xs text-white/60">
                {g.note ? `${g.note} · ` : ''}until {new Date(g.expiresAt).toLocaleDateString()} · by {g.grantedBy}
              </div>
            </div>
            <span className={`ml-auto text-xs font-bold ${status(g) === 'Active' ? 'text-emerald-300' : 'text-white/40'}`}>
              {status(g)}
            </span>
            {status(g) === 'Active' && (
              <button onClick={() => revoke(g.id)}
                className="rounded-lg border border-white/20 px-3 py-1 text-xs text-white/80 hover:bg-white/10">
                Revoke
              </button>
            )}
          </div>
        ))}
        {grants.length === 0 && <p className="text-sm text-white/50">No reviewer access granted yet.</p>}
      </div>
    </div>
  );
}

export default function ReviewersAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-white/70">Loading…</div>}>
      <ReviewersAdmin />
    </Suspense>
  );
}
