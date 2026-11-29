'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

type Person = { username: string | null; accountCreatedAt: string; lastLoginAt: string | null };

type Grant = {
  id: string;
  email: string;
  note: string | null;
  grantedBy: string;
  expiresAt: string;
  revokedAt: string | null;
  createdAt: string;
  productsList: string[] | null;
  person: Person | null;
};

const LICENCES: { key: string; label: string }[] = [
  { key: 'm', label: 'Licence M' },
  { key: 'e', label: 'Licence E' },
  { key: 's', label: 'Licence S' },
  { key: 'balloons', label: 'Balloons' },
  { key: 'regs', label: 'REGS' },
];
const FAM: { key: string; label: string }[] = [
  { key: 'fam-a220', label: 'FAM A220' },
  { key: 'fam-b767', label: 'FAM B767' },
  { key: 'fam-a320', label: 'FAM A320' },
  { key: 'fam-a330', label: 'FAM A330' },
  { key: 'fam-b727', label: 'FAM B727' },
  { key: 'fam-a350', label: 'FAM A350' },
];
const LABELS: Record<string, string> = Object.fromEntries(
  [...LICENCES, ...FAM, { key: 'logbook', label: 'Logbook' }].map((p) => [p.key, p.label]),
);

function ReviewersAdmin() {
  const [grants, setGrants] = useState<Grant[]>([]);
  const [pendingSql, setPendingSql] = useState(false);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [email, setEmail] = useState('');
  const [days, setDays] = useState(30);
  const [note, setNote] = useState('');
  const [scope, setScope] = useState<'full' | 'selected'>('full');
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/admin/reviewer-grants');
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json();
      if (j.ok) { setGrants(j.grants); setPendingSql(!!j.pendingSql); }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function toggle(key: string) {
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      return next;
    });
  }

  async function grant(e: React.FormEvent) {
    e.preventDefault();
    if (scope === 'selected' && picked.size === 0) {
      setMsg('Pick at least one product — or choose full access.');
      return;
    }
    setBusy(true); setMsg('');
    const r = await fetch('/api/admin/reviewer-grants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email, days, note,
        products: scope === 'full' ? null : [...picked],
      }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) {
      setMsg(scope === 'full'
        ? `Full access granted to ${email} for ${days} days.${j.inviteSent ? ' Invite email sent.' : ''}`
        : `Access granted to ${email} for ${days} days (${[...picked].map((k) => LABELS[k] ?? k).join(', ')}).`);
      setEmail(''); setNote(''); setPicked(new Set());
      load();
    } else setMsg(j.error ?? 'Something went wrong.');
  }

  async function revoke(id: string) {
    await fetch(`/api/admin/reviewer-grants?id=${id}`, { method: 'DELETE' });
    load();
  }

  async function revokePerson(personEmail: string) {
    await fetch(`/api/admin/reviewer-grants?email=${encodeURIComponent(personEmail)}`, { method: 'DELETE' });
    load();
  }

  const [inviteState, setInviteState] = useState<Record<string, string>>({});
  async function invite(personEmail: string) {
    setInviteState((s) => ({ ...s, [personEmail]: 'Sending…' }));
    const r = await fetch('/api/admin/reviewer-grants/invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: personEmail }),
    });
    const j = await r.json().catch(() => ({}));
    setInviteState((s) => ({ ...s, [personEmail]: j.ok ? 'Invite sent ✓' : `Failed: ${j.error ?? 'error'}` }));
  }

  if (forbidden) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }

  const now = Date.now();
  const status = (g: Grant) =>
    g.revokedAt ? 'Revoked' : new Date(g.expiresAt).getTime() < now ? 'Expired' : 'Active';

  // Agrupado por PESSOA (extensão 4): quem, o quê, até quando, e a
  // atividade — pra podar quem não está ativo com um clique.
  const people = new Map<string, Grant[]>();
  for (const g of grants) {
    const list = people.get(g.email.toLowerCase()) ?? [];
    list.push(g);
    people.set(g.email.toLowerCase(), list);
  }
  const fmt = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString() : '—');
  const daysAgo = (iso: string) => Math.max(0, Math.floor((now - new Date(iso).getTime()) / 86400000));

  const checkbox = (p: { key: string; label: string }) => (
    <label key={p.key} className="flex items-center gap-2 rounded-lg border border-[#d7dee8] bg-white px-3 py-2 text-sm text-[#0d213f]">
      <input type="checkbox" checked={picked.has(p.key)} onChange={() => toggle(p.key)} />
      {p.label}
    </label>
  );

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
        <h1 className="text-xl font-bold text-[#0d213f]">Access grants</h1>
        <p className="text-sm text-[#64748b]">
          Give a trusted colleague access with the duration you set — full access, or only the
          products you pick. Full access (all licences, FAM courses and logbook) also carries Hub
          One founding-moderator status; a products-only grant is access only, no moderator powers.
          The colleague just creates an account with the same e-mail — the access is already waiting.
        </p>
      </div>

      {pendingSql && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          Per-product grants need a database step that is still pending — until it runs, only
          full-access grants can be created (they work exactly as before).
        </div>
      )}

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

        <div className="space-y-2">
          <span className="block text-xs font-semibold uppercase tracking-wide text-[#64748b]">Access scope</span>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setScope('full')}
              className={scope === 'full'
                ? 'rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold'
                : 'rounded-full border border-[#d7dee8] bg-white text-[#0d213f] px-4 py-2 text-sm font-semibold'}>
              All products — full reviewer access
            </button>
            <button type="button" onClick={() => setScope('selected')}
              className={scope === 'selected'
                ? 'rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold'
                : 'rounded-full border border-[#d7dee8] bg-white text-[#0d213f] px-4 py-2 text-sm font-semibold'}>
              Selected products only
            </button>
          </div>
          {scope === 'selected' && (
            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap gap-2">{LICENCES.map(checkbox)}</div>
              <div className="flex flex-wrap gap-2">{FAM.map(checkbox)}</div>
              <div className="flex flex-wrap gap-2">{checkbox({ key: 'logbook', label: 'Logbook' })}</div>
              <p className="text-xs text-[#64748b]">Only the ticked products unlock for this person. No Hub moderator status.</p>
            </div>
          )}
          {scope === 'full' && (
            <p className="text-xs text-[#64748b]">Everything unlocks — and the person also becomes a Hub One founding moderator.</p>
          )}
        </div>

        <button type="submit" disabled={busy || (scope === 'selected' && pendingSql)}
          className="rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold disabled:opacity-50">
          {busy ? 'Granting…' : 'Grant access'}
        </button>
        {msg && <p className="text-sm text-emerald-700">{msg}</p>}
      </form>

      <p className="text-xs text-[#64748b]">
        Activity below = last sign-in and account age. Study progress lives on each member’s own
        device and is not tracked on the server, so it cannot be shown here.
      </p>

      <div className="space-y-3">
        {[...people.entries()].map(([personEmail, list]) => {
          const person = list[0].person;
          const anyActive = list.some((g) => status(g) === 'Active');
          const oldest = list.reduce((a, b) => (a.createdAt < b.createdAt ? a : b));
          return (
            <div key={personEmail} className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3 space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#0d213f] truncate">
                    {personEmail}
                    {person?.username ? <span className="font-normal text-[#64748b]"> · {person.username}</span> : null}
                  </div>
                  <div className="text-xs text-[#64748b]">
                    {person
                      ? <>account since {fmt(person.accountCreatedAt)} · last sign-in {person.lastLoginAt ? fmt(person.lastLoginAt) : 'never'} · first grant {daysAgo(oldest.createdAt)}d ago</>
                      : <>no account yet · first grant {daysAgo(oldest.createdAt)}d ago</>}
                  </div>
                </div>
                {anyActive && (
                  <div className="ml-auto flex gap-2">
                    {list.some((g) => status(g) === 'Active' && g.productsList === null) && (
                      <button onClick={() => invite(personEmail)}
                        className="rounded-lg bg-[#0b1e3a] px-3 py-1 text-xs font-semibold text-white hover:bg-[#122e56]">
                        Send invite
                      </button>
                    )}
                    <button onClick={() => revokePerson(personEmail)}
                      className="rounded-lg border border-[#d7dee8] px-3 py-1 text-xs font-semibold text-[#b91c1c] hover:bg-white">
                      Revoke all
                    </button>
                  </div>
                )}
              </div>
              {inviteState[personEmail] && <p className="text-xs text-[#64748b]">{inviteState[personEmail]}</p>}
              {list.map((g) => (
                <div key={g.id} className="flex flex-wrap items-center gap-3 rounded-xl bg-white border border-[#eef1f5] px-3 py-2">
                  <div className="text-xs text-[#334155]">
                    {g.productsList === null
                      ? <span className="font-semibold">Full access</span>
                      : g.productsList.map((k) => LABELS[k] ?? k).join(' · ')}
                    <span className="text-[#64748b]">
                      {' '}· until {new Date(g.expiresAt).toLocaleDateString()} · by {g.grantedBy}
                      {g.note ? ` · ${g.note}` : ''}
                    </span>
                  </div>
                  <span className={`ml-auto text-xs font-bold ${status(g) === 'Active' ? 'text-emerald-700' : 'text-[#94a3b8]'}`}>
                    {status(g)}
                  </span>
                  {status(g) === 'Active' && (
                    <button onClick={() => revoke(g.id)}
                      className="rounded-lg border border-[#d7dee8] px-3 py-1 text-xs text-[#334155] hover:bg-[#f7f8fa]">
                      Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
          );
        })}
        {loading ? (
          <p className="text-sm text-[#64748b]">Loading access grants…</p>
        ) : grants.length === 0 ? (
          <p className="text-sm text-[#64748b]">No access granted yet.</p>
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
