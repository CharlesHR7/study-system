'use client';
import { useState } from 'react';
import { startCheckout } from '@/lib/checkoutClient';

// Produtos 'math' (standalone C$39,90/12 meses) e 'math-bundle'
// (Licença M + English + Math, C$16,90/mês), via o mesmo
// startCheckout do English.
type MathProduct = 'math' | 'math-bundle';

export default function MathBuy() {
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  async function buy(product: MathProduct, plan: 'one-time' | 'monthly') {
    setBusy(product);
    setErr('');
    try {
      window.location.href = await startCheckout(product, plan);
    } catch (e: any) {
      setErr(e?.message || 'Checkout indisponível agora. Tente de novo daqui a pouco.');
      setBusy('');
    }
  }
  return (
    <div className="mt-4 flex flex-wrap gap-3">
      <button
        disabled={!!busy}
        onClick={() => buy('math-bundle', 'monthly')}
        className="rounded-full bg-orange-500 px-5 py-2.5 font-bold text-white disabled:opacity-60"
      >
        Bundle Licença M + English + Math — C$16,90/mês
      </button>
      <button
        disabled={!!busy}
        onClick={() => buy('math', 'one-time')}
        className="rounded-full bg-[#0c1f3f] px-5 py-2.5 font-bold text-white disabled:opacity-60"
      >
        Só a matemática — C$39,90 / 12 meses
      </button>
      {err ? <p className="w-full text-sm text-red-700">{err}</p> : null}
    </div>
  );
}
