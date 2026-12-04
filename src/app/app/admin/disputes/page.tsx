'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink } from 'lucide-react';

// Admin: disputas bancárias (chargebacks) — política do dono,
// 4/dez/2026. Lista SOMENTE DE LEITURA no mesmo padrão da caixa de
// feedback: aluno, produto, valor, motivo, estado, datas e ligação
// pro dashboard do Stripe, onde as provas são apresentadas
// manualmente. O sistema reage sozinho ao resultado (webhook):
// abrir suspende o passe; ganhar restaura com os dias em pausa
// somados; perder revoga e cancela a assinatura. Inglês, como todo
// o painel admin.

type DisputeRow = {
  id: string;
  stripeDisputeId: string;
  status: string;
  reason: string | null;
  amountCents: number | null;
  currency: string | null;
  suspendedAt: string | null;
  resolvedAt: string | null;
  createdAt: string;
  user: { email: string; username: string | null } | null;
  productKey: string | null;
  planType: string | null;
};

const STATUS_STYLE: Record<string, { label: string; cls: string }> = {
  open: { label: 'Open — pass paused', cls: 'bg-amber-100 text-amber-800' },
  won: { label: 'Won — pass restored', cls: 'bg-emerald-100 text-emerald-800' },
  lost: { label: 'Lost — pass revoked', cls: 'bg-red-100 text-red-800' },
};

function DisputesAdmin() {
  const [items, setItems] = useState<DisputeRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch('/api/admin/disputes');
        if (r.status === 403) { setForbidden(true); return; }
        const j = await r.json();
        if (j.pending) { setPending(true); return; }
        if (j.ok) setItems(j.items ?? []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (forbidden) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' });
  const money = (cents: number | null, currency: string | null) =>
    cents === null
      ? '—'
      : `${(cents / 100).toFixed(2)} ${(currency ?? 'cad').toUpperCase()}`;
  const openCount = items.filter((i) => i.status === 'open').length;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button asChild variant="outline" className="btn-outline-light">
        <Link href="/app/admin">
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">Back to Admin panel</span>
        </Link>
      </Button>

      <div>
        <h1 className="text-xl font-bold text-[#0d213f]">Payment disputes</h1>
        <p className="text-sm text-[#64748b]">
          Bank disputes (chargebacks) on Stripe payments — newest first (latest 100).
          {!loading && !pending && ` ${openCount} open.`} Opening a dispute pauses the
          member&apos;s pass automatically; if the bank decides in our favour the pass
          comes back with the paused days added; if we lose, the pass is revoked and
          any subscription is cancelled. This list is read-only — evidence is
          presented manually in the Stripe dashboard (link on each dispute).
        </p>
      </div>

      {pending ? (
        <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 text-sm text-[#64748b] shadow-sm">
          Database setup pending: the Dispute table does not exist yet in this
          database. Run the dispute SQL in Neon first
          (compass-qualidade/politica-disputas-sql-2026-12-04.sql).
        </div>
      ) : loading ? (
        <p className="text-sm text-[#64748b]">Loading disputes…</p>
      ) : items.length === 0 ? (
        <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 text-sm text-[#64748b] shadow-sm">
          No disputes recorded. When a member disputes a payment at their bank, it
          will appear here.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const st = STATUS_STYLE[item.status] ?? {
              label: item.status,
              cls: 'bg-slate-100 text-slate-700',
            };
            return (
              <div key={item.id} className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${st.cls}`}>
                    {st.label}
                  </span>
                  <span className="text-sm font-bold text-[#0d213f]">
                    {money(item.amountCents, item.currency)}
                  </span>
                  <span className="text-xs text-[#94a3b8]">Opened {fmt(item.suspendedAt ?? item.createdAt)}</span>
                  <a
                    href={`https://dashboard.stripe.com/payments/disputes/${item.stripeDisputeId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto inline-flex items-center gap-1 rounded-lg border border-[#d7dee8] px-3 py-1 text-xs text-[#334155] hover:bg-[#f7f8fa]"
                  >
                    Open in Stripe
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="mt-2 text-xs text-[#64748b]">
                  {item.user ? (
                    <>
                      Member <span className="font-semibold text-[#334155]">{item.user.email}</span>
                      {item.user.username ? <> · {item.user.username}</> : null}
                    </>
                  ) : (
                    'Member not identified'
                  )}
                  {item.productKey ? (
                    <> · Product: <span className="font-mono">{item.productKey}</span></>
                  ) : null}
                  {item.planType ? (
                    <> · Plan: <span className="font-mono">{item.planType}</span></>
                  ) : null}
                </div>

                <div className="mt-2 space-y-1 text-xs text-[#475569]">
                  {item.reason ? (
                    <p><span className="font-semibold">Bank reason:</span> {item.reason}</p>
                  ) : null}
                  {item.resolvedAt ? (
                    <p><span className="font-semibold">Resolved:</span> {fmt(item.resolvedAt)}</p>
                  ) : null}
                  <p>
                    <span className="font-semibold">Dispute id:</span>{' '}
                    <span className="font-mono">{item.stripeDisputeId}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function DisputesAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#64748b]">Loading…</div>}>
      <DisputesAdmin />
    </Suspense>
  );
}
