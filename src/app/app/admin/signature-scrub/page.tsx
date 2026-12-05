// ONE-TIME Block 2 tool — to be removed after the production scrub
// is confirmed. Admin page for the stored-signature-SVG scrub
// (CRIT-4, P0 Block 2): on load it runs the inventory (no writes);
// the "Apply scrub" button rewrites canonicalizable signatures to
// their canonical form and clears invalid ones (VERIFIED → DRAFT).
'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

type StockRow = {
  id: string;
  logbookId: string;
  slotNumber: number;
  status: string;
  name: string;
  length: number;
  verdict: 'already-canonical' | 'canonicalizable' | 'invalid';
  canonicalLength: number | null;
};

type Report = {
  rows: StockRow[];
  counts: {
    total: number;
    alreadyCanonical: number;
    canonicalizable: number;
    invalid: number;
  };
  applied?: { canonicalized: number; invalidated: number };
};

function SignatureScrubAdmin() {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const run = useCallback(async (mode: 'inventory' | 'apply') => {
    const r = await fetch('/api/admin/signature-svg-scrub', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode }),
    });
    if (r.status === 401) { setSessionExpired(true); setForbidden(true); return null; }
    if (r.status === 403) { setForbidden(true); return null; }
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) return null;
    return j as Report & { ok: true; mode: string };
  }, []);

  const load = useCallback(async () => {
    try {
      const j = await run('inventory');
      if (j) setReport(j);
    } finally {
      setLoading(false);
    }
  }, [run]);

  useEffect(() => { load(); }, [load]);

  async function apply() {
    if (!window.confirm('Apply the signature SVG scrub? Canonicalizable signatures are rewritten to canonical form; invalid signatures are cleared and VERIFIED signatories return to DRAFT.')) return;
    setBusy(true);
    setMsg('');
    try {
      const j = await run('apply');
      if (j) {
        setReport(j);
        setMsg(`Scrub applied: ${j.applied?.canonicalized ?? 0} canonicalized, ${j.applied?.invalidated ?? 0} invalidated.`);
      } else if (!forbidden) {
        setMsg('Scrub failed.');
      }
    } finally {
      setBusy(false);
    }
  }

  if (forbidden) {
    return (
      <div className="p-6 text-[#334155]">
        {sessionExpired ? 'Session expired — please sign in again.' : 'Forbidden'}
      </div>
    );
  }

  const nothingToDo =
    !!report && report.counts.canonicalizable === 0 && report.counts.invalid === 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href="/app/admin">
            <ArrowLeft className="h-4 w-4" /> Back to admin
          </Link>
        </Button>
        <h1 className="mt-2 text-xl font-bold text-[#0d213f]">Signature SVG scrub (one-time, Block 2)</h1>
        <p className="text-sm text-[#64748b]">
          Inventory of every stored signatory signature. Canonicalizable signatures are legitimate pad
          signatures stored verbatim; invalid ones could not have come from the pads and are cleared
          (a VERIFIED signatory returns to DRAFT and must re-sign).
        </p>
      </div>

      {loading ? (
        <div className="text-sm text-[#64748b]">Loading…</div>
      ) : !report ? (
        <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 text-sm text-[#64748b] shadow-sm">
          Could not load the inventory.
        </div>
      ) : (
        <>
          <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#334155]">
              <span>Total stored: <strong>{report.counts.total}</strong></span>
              <span>Already canonical: <strong>{report.counts.alreadyCanonical}</strong></span>
              <span>Canonicalizable: <strong>{report.counts.canonicalizable}</strong></span>
              <span>Invalid: <strong>{report.counts.invalid}</strong></span>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={apply}
                disabled={busy || nothingToDo}
                className="rounded-xl bg-[#0b1e3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#122e56] disabled:opacity-50"
              >
                {busy ? 'Applying…' : 'Apply scrub'}
              </button>
              {nothingToDo && <span className="text-sm text-[#64748b]">Nothing to do — the stock is clean.</span>}
              {msg && <span className="text-sm text-[#64748b]">{msg}</span>}
            </div>
          </div>

          {report.rows.length === 0 ? (
            <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 text-sm text-[#64748b] shadow-sm">
              No stored signatures.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-[26px] border border-[#d7dee8] bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#d7dee8] text-[#64748b]">
                    <th className="px-4 py-3 font-semibold">Slot</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Name</th>
                    <th className="px-4 py-3 font-semibold">Length</th>
                    <th className="px-4 py-3 font-semibold">Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  {report.rows.map((r) => (
                    <tr key={r.id} className="border-b border-[#eef2f7] text-[#334155]">
                      <td className="px-4 py-2">{r.slotNumber}</td>
                      <td className="px-4 py-2">{r.status}</td>
                      <td className="px-4 py-2">{r.name || '—'}</td>
                      <td className="px-4 py-2">{r.length}</td>
                      <td className="px-4 py-2">{r.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function SignatureScrubAdminPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#64748b]">Loading…</div>}>
      <SignatureScrubAdmin />
    </Suspense>
  );
}
