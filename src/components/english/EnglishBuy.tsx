'use client';
import { useState } from 'react';
import { startCheckout } from '@/lib/checkoutClient';

export default function EnglishBuy() {
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  async function buy(product: 'english' | 'english-bundle', plan: 'one-time' | 'monthly') {
    setBusy(product); setErr('');
    try { window.location.href = await startCheckout(product, plan); }
    catch (e: any) { setErr(e?.message || 'Checkout indisponível agora.'); setBusy(''); }
  }
  return (
    <div className="mt-4 flex flex-wrap gap-3">
      <button disabled={!!busy} onClick={() => buy('english-bundle', 'monthly')} className="rounded-full bg-amber-500 px-5 py-2.5 font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-60">
        Bundle Licença M + Inglês — C$14,90/mês
      </button>
      <button disabled={!!busy} onClick={() => buy('english', 'one-time')} className="rounded-full bg-[#0b1e3a] px-5 py-2.5 font-bold text-white disabled:opacity-60">
        Só o inglês — C$39,90 / 12 meses
      </button>
      <button disabled={!!busy} onClick={() => buy('english', 'monthly')} className="rounded-full border border-[#0b1e3a] px-5 py-2.5 font-bold disabled:opacity-60">
        Só o inglês — C$5,90/mês
      </button>
      {err ? <p className="w-full text-sm text-red-700">{err}</p> : null}
    </div>
  );
}
