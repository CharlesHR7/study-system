'use client';
import { useState } from 'react';
import { startCheckout } from '@/lib/checkoutClient';

// Produto 'metrology' avulso (C$39,90/12 meses) — add-on sobre
// qualquer bundle: os bundles mensais (Licença M + English/Math)
// NÃO incluem Metrology, e não há mensal avulso nesta fase.
export default function MetrologyBuy() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function buy() {
    setBusy(true);
    setErr('');
    try {
      window.location.href = await startCheckout('metrology', 'one-time');
    } catch (e: any) {
      setErr(e?.message || 'Checkout indisponível agora. Tente de novo daqui a pouco.');
      setBusy(false);
    }
  }
  return (
    <div className="mt-4 flex flex-wrap gap-3">
      <button
        disabled={busy}
        onClick={buy}
        className="rounded-full bg-[#0c1f3f] px-5 py-2.5 font-bold text-white disabled:opacity-60"
      >
        Metrology for Mechanics — C$39,90 / 12 meses
      </button>
      {err ? <p className="w-full text-sm text-red-700">{err}</p> : null}
    </div>
  );
}
