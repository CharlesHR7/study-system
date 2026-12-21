'use client';
import { useEffect, useState } from 'react';
import { dueCards, gradeCard, loadSrs, type SrsCard } from '@/lib/english-srs';

// Revisão espaçada de hoje: diga o chunk em voz alta antes de revelar.
export default function ReviewQueue() {
  const [due, setDue] = useState<SrsCard[]>([]); const [total, setTotal] = useState(0); const [shown, setShown] = useState<string | null>(null);
  const refresh = () => { const all = loadSrs(); setTotal(all.length); setDue(dueCards(all)); };
  useEffect(refresh, []);
  if (!total) return null;
  return (
    <section className="rounded-[24px] border-2 border-[#f59e0b] bg-[#fef3c7] px-5 py-6 md:px-8">
      <h2 className="font-display text-xl font-extrabold text-[#0b1e3a]">Revisão de hoje · repetição espaçada</h2>
      {!due.length
        ? <p className="mt-1 text-slate-700">Nada vencido hoje. {total} chunk(s) na fila — eles voltam sozinhos no dia certo (1 → 3 → 7 → 14 → 30 dias).</p>
        : <>
          <p className="mt-1 text-slate-700">{due.length} chunk(s) para dizer <b>em voz alta</b> agora. Leia a tradução, fale a frase em inglês, só depois revele.</p>
          <div className="mt-4 space-y-2">
            {due.map((c) => (
              <div key={c.id} className="rounded-[14px] bg-white px-4 py-3">
                <p className="text-slate-700">Lição {c.lesson} · diga: <b>{c.pt}</b></p>
                {shown === c.id
                  ? <div className="mt-2 flex flex-wrap items-center gap-2">
                      <b className="text-[#0b1e3a]">{c.en}</b>
                      <button onClick={() => { gradeCard(c.id, true); setShown(null); refresh(); }} className="rounded-full bg-green-600 px-4 py-1.5 font-bold text-white">Saiu ✓</button>
                      <button onClick={() => { gradeCard(c.id, false); setShown(null); refresh(); }} className="rounded-full bg-red-600 px-4 py-1.5 font-bold text-white">Travei — amanhã de novo</button>
                    </div>
                  : <button onClick={() => setShown(c.id)} className="mt-2 rounded-full bg-[#0b1e3a] px-4 py-1.5 font-bold text-white">Já falei — revelar</button>}
              </div>
            ))}
          </div>
        </>}
    </section>
  );
}
