'use client';

import React, { useCallback, useEffect, useState } from 'react';

type AdminGrantRow = {
  id: string;
  email: string;
  grantedBy: string;
  note: string | null;
  revokedAt: string | null;
  revokedBy: string | null;
  createdAt: string;
  user: { username: string | null } | null;
};

/**
 * Controle de admins do painel — DONO APENAS (a página em volta já
 * barra quem não é dono via ADMIN_EMAILS; a API barra de novo).
 * Conceder/revogar aqui mexe no papel de admin do site inteiro.
 */
export default function AdminsClient() {
  const [grants, setGrants] = useState<AdminGrantRow[]>([]);
  const [pendingSql, setPendingSql] = useState(false);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/admin/admins');
      const j = await r.json().catch(() => ({}));
      if (j.ok) { setGrants(j.grants); setPendingSql(!!j.pendingSql); }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function grant(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg('');
    const r = await fetch('/api/admin/admins', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim(), note }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) {
      setMsg(j.already ? 'That account already has an active admin grant.' : 'Admin granted. It takes effect on their next page load.');
      setEmail(''); setNote('');
      load();
    } else setMsg(j.error ?? 'Something went wrong.');
  }

  async function revoke(id: string) {
    await fetch(`/api/admin/admins?id=${id}`, { method: 'DELETE' });
    load();
  }

  if (loading) return <div className="text-sm text-[#64748b]">Loading…</div>;

  return (
    <div className="space-y-6">
      {pendingSql && (
        <div className="rounded-[30px] border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          The admin-grants table is not live yet (database step pending). This page will start
          working as soon as that step runs.
        </div>
      )}
      <form onSubmit={grant} className="rounded-[30px] border border-[#d7dee8] bg-white p-5 shadow-sm space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold text-[#64748b]">Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              type="email"
              placeholder="new.admin@example.com"
              className="mt-1 w-full rounded-xl border border-[#d7dee8] px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#64748b]">Note (optional)</span>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Why this person"
              className="mt-1 w-full rounded-xl border border-[#d7dee8] px-3 py-2 text-sm"
            />
          </label>
        </div>
        <p className="text-xs text-[#64748b]">
          An admin can use the whole panel — grants, specialists, moderators, the Hub log — but
          cannot grant or revoke admin. Only you (the owner) hold this page.
        </p>
        <button
          type="submit"
          disabled={busy || pendingSql}
          className="rounded-xl bg-[#b91c1c] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? 'Working…' : 'Grant admin'}
        </button>
        {msg && <p className="text-sm text-[#334155]">{msg}</p>}
      </form>

      <div className="rounded-[30px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-[#0d213f]">Admin grants — the log</h2>
        {grants.length === 0 ? (
          <p className="mt-2 text-sm text-[#64748b]">No admin grants yet. You are the only admin (via ADMIN_EMAILS).</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {grants.map((g) => {
              const active = !g.revokedAt;
              return (
                <li key={g.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eef1f5] pb-2 last:border-0">
                  <div className="text-sm">
                    <span className="font-medium text-[#0d213f]">{g.email}</span>
                    {g.user?.username ? <span className="text-[#64748b]"> · {g.user.username}</span> : null}
                    <span className="block text-xs text-[#64748b]">
                      granted by {g.grantedBy} · {new Date(g.createdAt).toLocaleDateString()}
                      {g.note ? ` · ${g.note}` : ''}
                      {active ? '' : ` · revoked by ${g.revokedBy ?? '—'}`}
                    </span>
                  </div>
                  {active && (
                    <button
                      onClick={() => revoke(g.id)}
                      className="rounded-lg border border-[#d7dee8] px-3 py-1 text-xs font-semibold text-[#b91c1c]"
                    >
                      Revoke admin
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
