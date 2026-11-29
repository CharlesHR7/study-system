'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export type ModeratorRow = {
  id: string;
  userId: string;
  username: string | null;
  email: string;
  appointedByLabel: string;
  createdAt: string;
};

/**
 * Ações de nomeação/revogação de moderador do painel (Charles, 2026-11-29).
 * Usa a MESMA rota do Hub (POST /api/hub-one/moderators) — o painel é a
 * porta, não uma segunda implementação. A regra da escada vale igual:
 * nomear exige Especialista (conquistado ou designado) em ≥1 aeronave;
 * a API responde o erro e ele aparece aqui.
 */
export default function ModeratorsClient({ initial }: { initial: ModeratorRow[] }) {
  const router = useRouter();
  const [person, setPerson] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  async function act(body: Record<string, string>) {
    setBusy(true); setMsg('');
    const r = await fetch('/api/hub-one/moderators', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.ok) {
      setMsg('Done.');
      setPerson('');
      router.refresh();
    } else {
      setMsg(j.error ?? 'Something went wrong.');
    }
  }

  function appoint(e: React.FormEvent) {
    e.preventDefault();
    void act({ action: 'appoint', email: person.trim() });
  }

  return (
    <div className="space-y-6">
      <form onSubmit={appoint} className="rounded-[30px] border border-[#d7dee8] bg-white p-5 shadow-sm space-y-3">
        <label className="block">
          <span className="text-xs font-semibold text-[#64748b]">Appoint a moderator — account email</span>
          <input
            value={person}
            onChange={(e) => setPerson(e.target.value)}
            required
            type="email"
            placeholder="specialist@example.com"
            className="mt-1 w-full rounded-xl border border-[#d7dee8] px-3 py-2 text-sm"
          />
        </label>
        <p className="text-xs text-[#64748b]">
          The ladder stands: the person must already be an Aircraft Specialist — earned (5 validated
          solutions in one aircraft) or designated by you in Hub Specialists.
        </p>
        <button
          type="submit"
          disabled={busy}
          className="rounded-xl bg-[#0d213f] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? 'Working…' : 'Appoint moderator'}
        </button>
        {msg && <p className="text-sm text-[#334155]">{msg}</p>}
      </form>

      <div className="rounded-[30px] border border-[#d7dee8] bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-[#0d213f]">Current moderators (appointed)</h2>
        {initial.length === 0 ? (
          <p className="mt-2 text-sm text-[#64748b]">
            No appointed moderators yet. Founding moderators (full reviewer grants) hold moderator
            rights without appearing here — their status comes from Access grants.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {initial.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eef1f5] pb-2 last:border-0">
                <div className="text-sm">
                  <span className="font-medium text-[#0d213f]">{m.username ?? m.email}</span>
                  <span className="block text-xs text-[#64748b]">
                    {m.email} · appointed by {m.appointedByLabel} · {new Date(m.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <button
                  onClick={() => act({ action: 'revoke', id: m.id })}
                  disabled={busy}
                  className="rounded-lg border border-[#d7dee8] px-3 py-1 text-xs font-semibold text-[#b91c1c] disabled:opacity-50"
                >
                  Revoke
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
