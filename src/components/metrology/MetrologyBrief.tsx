'use client';
import type { MetrologySheet } from '@/lib/metrology/sheets.mjs';
import { briefForSheet } from '@/lib/metrology/briefs.mjs';

// Brief da ferramenta antes dos exercícios (pedido Charles
// 20/dez/2026): diagrama numerado, partes nomeadas PT/EN com
// função, como ler passo a passo e cuidados. 7 briefs mapeados
// folha a folha em lib/metrology/briefs.mjs.
export default function MetrologyBrief({ sheet }: { sheet: MetrologySheet }) {
  const b = briefForSheet(sheet);
  return (
    <section className="rounded-[18px] border border-[#d7dee8] bg-white px-5 py-4 shadow-sm">
      <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-orange-700">
        Brief da ferramenta · Tool brief
      </span>
      <h2 className="mt-1 text-xl font-extrabold text-[#0c1f3f]">
        {b.name} <small className="text-sm font-semibold text-slate-500">· {b.en}</small>
      </h2>
      <p className="mt-1 font-semibold text-slate-800">{b.what}</p>
      <div
        className="mt-3 overflow-x-auto rounded-xl border border-[#d7dee8] bg-white p-2.5 [&>svg]:mx-auto [&>svg]:h-auto [&>svg]:max-w-full"
        dangerouslySetInnerHTML={{ __html: b.svg }}
      />
      <h3 className="mt-4 font-extrabold text-[#0c1f3f]">Partes · Parts</h3>
      <div className="mt-1 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-slate-500">
              <th className="py-1 pr-2">#</th>
              <th className="py-1 pr-2">Português</th>
              <th className="py-1 pr-2">English</th>
              <th className="py-1">Para que serve</th>
            </tr>
          </thead>
          <tbody>
            {b.parts.map((p, i) => (
              <tr key={i} className="border-t border-slate-100 align-top">
                <td className="py-1.5 pr-2 font-bold text-orange-700">{i + 1}</td>
                <td className="py-1.5 pr-2 font-bold text-[#0c1f3f]">{p[0]}</td>
                <td className="py-1.5 pr-2 text-slate-600">{p[1]}</td>
                <td className="py-1.5 text-slate-700">{p[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-4 font-extrabold text-[#0c1f3f]">
        Como ler, passo a passo · How to read it
      </h3>
      <ol className="mt-1 list-decimal space-y-1.5 pl-5 text-slate-700">
        {b.read.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
      <h3 className="mt-4 font-extrabold text-[#0c1f3f]">Cuidados · Watch out</h3>
      <ul className="mt-1 list-disc space-y-1.5 pl-5 text-slate-700">
        {b.care.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </section>
  );
}
