'use client';
import { useState } from 'react';
import { startCheckout } from '@/lib/checkoutClient';

// Produtos 'math' (standalone C$39,90/12 meses ou C$5,90/mês —
// mensal novo da tabela final, 21/dez/2026), 'licence-math-bundle'
// (Licença M + Math, C$14,90/mês, SEM English) e 'math-bundle'
// (Licença M + English + Math, C$16,90/mês), via o mesmo
// startCheckout do English.
type MathProduct = 'math' | 'licence-math-bundle' | 'math-bundle';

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
        onClick={() => buy('licence-math-bundle', 'monthly')}
        className="rounded-full bg-amber-500 px-5 py-2.5 font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-60"
      >
        Bundle Licença M + Math — C$14,90/mês
      </button>
      <button
        disabled={!!busy}
        onClick={() => buy('math-bundle', 'monthly')}
        className="rounded-full border border-amber-300 bg-white/10 px-5 py-2.5 font-bold text-inherit disabled:opacity-60"
      >
        Bundle completo Licença M + English + Math — C$16,90/mês
      </button>
      <button
        disabled={!!busy}
        onClick={() => buy('math', 'one-time')}
        className="rounded-full bg-[#0b1e3a] px-5 py-2.5 font-bold text-white disabled:opacity-60"
      >
        Só a matemática — C$39,90 / 12 meses
      </button>
      <button
        disabled={!!busy}
        onClick={() => buy('math', 'monthly')}
        className="rounded-full border border-[#0b1e3a] px-5 py-2.5 font-bold disabled:opacity-60"
      >
        Só a matemática — C$5,90/mês
      </button>
      {err ? <p className="w-full text-sm text-red-700">{err}</p> : null}
    </div>
  );
}
