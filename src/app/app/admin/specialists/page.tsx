'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

type Grant = {
  id: string;
  email: string;
  aircraft: string;
  grantedBy: string;
  note: string | null;
  revokedAt: string | null;
  createdAt: string;
  user: { username: string | null } | null;
};

type Space = { slug: string; name: string; shortLabel: string };

function SpecialistsAdmin() {
  const [grants, setGrants] = useState<Grant[]>([]);
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [pendingSql, setPendingSql] = useState(false);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [person, setPerson] = useState('');
  const [aircraft, setAircraft] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/admin/hub-specialists');
      if (r.status === 403) { setForbidden(true); return; }
      const j = await r.json();
      if (j.ok) { setGrants(j.grants); setPendingSql(!!j.pendingSql); }
      const ra = await fetch('/api/hub-one/aircraft');
      const ja = await ra.json().catch(() => ({}));
      if (ja.ok) {
        setSpaces(ja.aircraft);
        if (!aircraft && ja.aircraft.length) setAircraft(ja.aircraft[0].slug);
      }
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { load(); }, [load]);

  async function designate(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg('');
    const value = person.trim();
    const body: Record<string, string> = value.includes('@')
      ? { email: value, aircraft, note }
      : { username: value, aircraft, note };
    const r = await fetch('/api/admin/hub-specialists', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) {
      setMsg(j.already ? 'That designation is already active.' : `Specialist designated for ${aircraft}.`);
      setPerson(''); setNote('');
      load();
    } else setMsg(j.error ?? 'Something went wrong.');
  }

  async function revoke(id: string) {
    await fetch(`/api/admin/hub-specialists?id=${id}`, { method: 'DELETE' });
    load();
  }

  if (loading) return <div className="p-6 text-sm text-[#64748b]">Loading…</div>;
  if (forbidden) return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;

  const byAircraft = new Map<string, Grant[]>();
  for (const g of grants) {
    const list = byAircraft.get(g.aircraft) ?? [];
    list.push(g);
    byAircraft.set(g.aircraft, list);
  }
  const spaceName = (slug: string) => spaces.find((s) => s.slug === slug)?.name ?? slug;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Button asChild variant="outline" className="btn-outline-light">
        <Link href="/app/admin">
          <ArrowLeft className="h-4 w-4" /> Back to Admin panel
        </Link>
      </Button>
      <div>
        <h1 className="text-xl font-bold text-[#0d213f]">Hub Specialists — designations</h1>
        <p className="text-sm text-[#64748b]">
          Designate an Aircraft Specialist per aircraft. A designated Specialist has exactly the
          same rights as an earned one (5 validated solutions): final validation in that aircraft,
          marking the winning reply, and the Specialist pin. Designation is by email — it works
          even before the person creates the account.
        </p>
      </div>

      {pendingSql && (
        <div className="rounded-[30px] border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          The designations table is not live yet (database step pending). This page will start
          working as soon as that step runs — nothing else is needed.
        </div>
      )}

      <form onSubmit={designate} className="rounded-[30px] border border-[#d7dee8] bg-white p-5 shadow-sm space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold text-[#64748b]">Email or username</span>
            <input
              value={person}
              onChange={(e) => setPerson(e.target.value)}
              required
              placeholder="pilot@example.com or username"
              className="mt-1 w-full rounded-xl border border-[#d7dee8] px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#64748b]">Aircraft</span>
            <select
              value={aircraft}
              onChange={(e) => setAircraft(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#d7dee8] px-3 py-2 text-sm"
            >
              {spaces.map((s) => (
                <option key={s.slug} value={s.slug}>{s.name}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="block">
          <span className="text-xs font-semibold text-[#64748b]">Note (optional)</span>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Founding Specialist"
            className="mt-1 w-full rounded-xl border border-[#d7dee8] px-3 py-2 text-sm"
          />
        </label>
        <button
          type="submit"
          disabled={busy || pendingSql}
          className="rounded-xl bg-[#0d213f] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? 'Working…' : 'Designate Specialist'}
        </button>
        {msg && <p className="text-sm text-[#334155]">{msg}</p>}
      </form>

      {[...byAircraft.entries()].map(([slug, list]) => (
        <div key={slug} className="rounded-[30px] border border-[#d7dee8] bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-[#0d213f]">{spaceName(slug)}</h2>
          <ul className="mt-3 space-y-2">
            {list.map((g) => {
              const active = !g.revokedAt;
              return (
                <li key={g.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eef1f5] pb-2 last:border-0">
                  <div className="text-sm">
                    <span className="font-medium text-[#0d213f]">{g.email}</span>
                    {g.user?.username ? <span className="text-[#64748b]"> · {g.user.username}</span> : null}
                    <span className="block text-xs text-[#64748b]">
                      by {g.grantedBy} · {new Date(g.createdAt).toLocaleDateString()}
                      {g.note ? ` · ${g.note}` : ''}
                      {active ? '' : ' · revoked'}
                    </span>
                  </div>
                  {active && (
                    <button
                      onClick={() => revoke(g.id)}
                      className="rounded-lg border border-[#d7dee8] px-3 py-1 text-xs font-semibold text-[#b91c1c]"
                    >
                      Revoke
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {!loading && grants.length === 0 && !pendingSql && (
        <p className="text-sm text-[#64748b]">No designations yet.</p>
      )}
      <p className="text-xs text-[#94a3b8]">
        Earned Specialists (5 validated solutions in an aircraft) are automatic and are not listed
        here — this page manages only the owner’s designations. Back to the{' '}
        <Link href={ROUTES.appHome} className="underline">app home</Link>.
      </p>
    </div>
  );
}

export default function SpecialistsAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-[#64748b]">Loading…</div>}>
      <SpecialistsAdmin />
    </Suspense>
  );
}
