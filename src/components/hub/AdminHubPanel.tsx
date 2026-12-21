'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { BadgeCheck, Ban, Coins, Ticket } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Validation = {
  id: string;
  postId: string;
  postTitle: string;
  aircraftName: string;
  authorEmail: string;
  validatorEmail: string;
  note: string | null;
  pointsAwarded: number;
  annulledAt: string | null;
  annulReason: string | null;
  createdAt: string;
};

type Balance = { userId: string; email: string; points: number; creditCents: number };
type Issuance = {
  id: string;
  userEmail: string;
  amountCents: number;
  code: string;
  note: string | null;
  createdAt: string;
};

export default function AdminHubPanel() {
  const [validations, setValidations] = useState<Validation[]>([]);
  const [balances, setBalances] = useState<Balance[]>([]);
  const [issuances, setIssuances] = useState<Issuance[]>([]);
  const [msg, setMsg] = useState('');
  const [coupon, setCoupon] = useState({ userId: '', code: '', amountDollars: '', note: '' });

  const load = useCallback(async () => {
    const r = await fetch('/api/hub-one/admin/validations');
    const j = await r.json().catch(() => ({}));
    if (j.ok) {
      setValidations(j.validations);
      setBalances(j.balances);
      setIssuances(j.issuances);
    } else {
      setMsg(j.error ?? 'Failed to load.');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function annul(v: Validation) {
    const reason = window.prompt(
      `Annul the validation of "${v.postTitle}" (${v.pointsAwarded} points will be reversed)?\nReason (optional):`,
      '',
    );
    if (reason === null) return;
    const r = await fetch('/api/hub-one/admin/annul', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ validationId: v.id, reason }),
    });
    const j = await r.json().catch(() => ({}));
    setMsg(j.ok ? 'Validation annulled and points reversed.' : j.error ?? 'Failed.');
    if (j.ok) load();
  }

  async function issueCoupon(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch('/api/hub-one/admin/coupon', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: coupon.userId,
        code: coupon.code,
        amountDollars: Number(coupon.amountDollars),
        note: coupon.note,
      }),
    });
    const j = await r.json().catch(() => ({}));
    if (j.ok) {
      setMsg('Coupon recorded and credit deducted from the user balance.');
      setCoupon({ userId: '', code: '', amountDollars: '', note: '' });
      load();
    } else {
      setMsg(j.error ?? 'Failed to issue coupon.');
    }
  }

  const inputCls =
    'rounded-xl bg-white border border-[#d7dee8] px-3 py-2 text-sm text-[#0b1e3a] placeholder:text-[#94a3b8]';

  return (
    <div className="space-y-6">
      {msg && <p className="text-sm text-[#0b1e3a]">{msg}</p>}

      {/* Coupon issuance */}
      <Card className="rounded-[20px] border-[#d7dee8] bg-[#f7f8fa] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
            <Ticket className="h-5 w-5" /> Issue coupon against credit balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={issueCoupon} className="grid gap-3 sm:grid-cols-[1fr_140px_1fr_auto]">
            <select
              value={coupon.userId}
              onChange={(e) => setCoupon((c) => ({ ...c, userId: e.target.value }))}
              required
              className={inputCls}
            >
              <option value="">Select user with credit…</option>
              {balances.map((b) => (
                <option key={b.userId} value={b.userId}>
                  {b.email} — C${(b.creditCents / 100).toFixed(2)} ({b.points} pts)
                </option>
              ))}
            </select>
            <Input
              value={coupon.amountDollars}
              onChange={(e) => setCoupon((c) => ({ ...c, amountDollars: e.target.value }))}
              type="number"
              min={1}
              step={1}
              required
              placeholder="C$ amount"
              className={inputCls}
            />
            <Input
              value={coupon.code}
              onChange={(e) => setCoupon((c) => ({ ...c, code: e.target.value }))}
              required
              placeholder="Coupon code (manual)"
              className={inputCls}
            />
            <Button
              type="submit"
              className="rounded-full bg-[#0b1e3a] text-white px-4 py-2 text-sm font-semibold hover:bg-[#0b1e3a]"
            >
              Issue
            </Button>
          </form>
          <p className="mt-2 text-xs text-[#64748b]">
            The Stripe Promotion Code generation plugs in here when Stripe live is activated;
            until then the code is recorded manually and the credit is deducted in the ledger.
          </p>
        </CardContent>
      </Card>

      {/* Validations log */}
      <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
            <BadgeCheck className="h-5 w-5" /> Validations log
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {validations.length === 0 && (
            <p className="text-sm text-[#64748b]">No validations yet.</p>
          )}
          {validations.map((v) => (
            <div
              key={v.id}
              className="flex flex-wrap items-center gap-3 rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3"
            >
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-[#0b1e3a] truncate">{v.postTitle}</div>
                <div className="text-xs text-[#64748b]">
                  {v.aircraftName} · author {v.authorEmail} · validated by {v.validatorEmail} ·{' '}
                  {new Date(v.createdAt).toLocaleDateString('en-CA')} · {v.pointsAwarded} pts
                  {v.note ? ` · “${v.note}”` : ''}
                </div>
                {v.annulledAt && (
                  <div className="text-xs text-red-700">
                    Annulled {new Date(v.annulledAt).toLocaleDateString('en-CA')}
                    {v.annulReason ? ` — ${v.annulReason}` : ''}
                  </div>
                )}
              </div>
              {!v.annulledAt && (
                <button
                  onClick={() => annul(v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#fecaca] bg-white px-3 py-1 text-xs font-semibold text-red-700 hover:bg-[#fee2e2]"
                >
                  <Ban className="h-3 w-3" /> Annul
                </button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Issuances */}
      {issuances.length > 0 && (
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
              <Coins className="h-5 w-5" /> Coupon issuances
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {issuances.map((i) => (
              <div key={i.id} className="text-sm text-[#334155]">
                <strong className="font-mono">{i.code}</strong> — C${(i.amountCents / 100).toFixed(2)} to {i.userEmail} ·{' '}
                {new Date(i.createdAt).toLocaleDateString('en-CA')}
                {i.note ? ` · ${i.note}` : ''}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
