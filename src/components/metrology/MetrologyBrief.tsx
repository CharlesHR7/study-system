'use client';
import type { ToolBrief } from '@/lib/metrology/briefs.mjs';

// Brief da ferramenta antes dos exercícios (pedido Charles
// 20/dez/2026): diagrama numerado, partes nomeadas PT/EN com
// função, como ler passo a passo e cuidados. Desde 21/dez/2026 o
// brief vem na vista servida por /api/metrology/sheet — os briefs
// vivem no servidor (auditoria de acessos, §2.3).
export default function MetrologyBrief({ brief }: { brief: ToolBrief }) {
  const b = brief;
  return (
    <section className="rounded-[20px] border border-[#d7dee8] bg-white px-5 py-4 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
        Brief da ferramenta · Tool brief
      </span>
      <h2 className="mt-1 font-display text-xl font-extrabold text-[#0b1e3a]">
        {b.name} <small className="text-sm font-semibold text-slate-500">· {b.en}</small>
      </h2>
      <p className="mt-1 font-semibold text-slate-800">{b.what}</p>
      <div
        className="mt-3 overflow-x-auto rounded-xl border border-[#d7dee8] bg-white p-2.5 [&>svg]:mx-auto [&>svg]:h-auto [&>svg]:max-w-full"
        dangerouslySetInnerHTML={{ __html: b.svg }}
      />
      <h3 className="mt-4 font-extrabold text-[#0b1e3a]">Partes · Parts</h3>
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
                <td className="py-1.5 pr-2 font-bold text-[#b45309]">{i + 1}</td>
                <td className="py-1.5 pr-2 font-bold text-[#0b1e3a]">{p[0]}</td>
                <td className="py-1.5 pr-2 text-slate-600">{p[1]}</td>
                <td className="py-1.5 text-slate-700">{p[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {b.figure ? (
        <figure className="mt-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={b.figure.src}
            alt={b.figure.alt}
            loading="lazy"
            className="h-auto w-full rounded-xl border border-[#d7dee8]"
          />
          <figcaption className="mt-2 text-sm leading-relaxed text-slate-600">
            {b.figure.caption}
          </figcaption>
        </figure>
      ) : null}
      <h3 className="mt-4 font-extrabold text-[#0b1e3a]">
        Como ler, passo a passo · How to read it
      </h3>
      <ol className="mt-1 list-decimal space-y-1.5 pl-5 text-slate-700">
        {b.read.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
      <h3 className="mt-4 font-extrabold text-[#0b1e3a]">Cuidados · Watch out</h3>
      <ul className="mt-1 list-disc space-y-1.5 pl-5 text-slate-700">
        {b.care.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </section>
  );
}
