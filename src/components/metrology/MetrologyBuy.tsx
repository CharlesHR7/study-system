'use client';
import { useState } from 'react';
import { startCheckout } from '@/lib/checkoutClient';

// Produto 'metrology' avulso (C$39,90/12 meses ou C$5,90/mês —
// mensal novo da tabela final, 21/dez/2026) — add-on sobre
// qualquer bundle: os bundles mensais (Licença M + English/Math)
// NÃO incluem Metrology.
export default function MetrologyBuy() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function buy(plan: 'one-time' | 'monthly') {
    setBusy(true);
    setErr('');
    try {
      window.location.href =
        plan === 'monthly'
          ? await startCheckout('metrology', 'monthly')
          : await startCheckout('metrology', 'one-time');
    } catch (e: any) {
      setErr(e?.message || 'Checkout indisponível agora. Tente de novo daqui a pouco.');
      setBusy(false);
    }
  }
  return (
    <div className="mt-4 flex flex-wrap gap-3">
      <button
        disabled={busy}
        onClick={() => buy('one-time')}
        className="rounded-full bg-[#0b1e3a] px-5 py-2.5 font-bold text-white disabled:opacity-60"
      >
        Metrology for Mechanics — C$39,90 / 12 meses
      </button>
      <button
        disabled={busy}
        onClick={() => buy('monthly')}
        className="rounded-full border border-[#0b1e3a] px-5 py-2.5 font-bold disabled:opacity-60"
      >
        Metrology for Mechanics — C$5,90/mês
      </button>
      {err ? <p className="w-full text-sm text-red-700">{err}</p> : null}
    </div>
  );
}
