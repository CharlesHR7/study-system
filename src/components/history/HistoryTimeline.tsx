'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export type HistoryEntryItem = {
  id: string;
  year: number;
  category: string;
  title: string;
  body: string;
  imageUrl: string | null;
  imageCaption: string | null;
  /** ISO — quando a entrada nasceu no painel (sinal de novidade). */
  createdAt: string;
};

const CATEGORY_LABEL: Record<string, string> = {
  manufacturer: 'Manufacturer',
  aircraft: 'Aircraft',
  event: 'Milestone',
};

function paragraphs(body: string): string[] {
  return body.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
}

/**
 * Linha do tempo da History com expandir/retrair (Charles,
 * 2026-12-03). O padrão é o das fichas do Compass — o acordeão da
 * superfície de leitura da casa: cabeçalho-botão com ChevronDown que
 * roda 180°, conteúdo revelado no lugar sob uma borda, itens
 * independentes (abrir um não fecha o outro). Retraído, o item
 * mostra o essencial: ano, categoria, título e o primeiro parágrafo
 * como resumo; expandido, foto e texto completo — sem sair da
 * página.
 *
 * A entrada mais recente (por createdAt) fica EM EVIDÊNCIA no topo,
 * fora da ordem cronológica: selo "New", tratamento âmbar das
 * mensagens por ler da caixa (borda #f59e0b sobre #fffbeb) e nasce
 * EXPANDIDA; as restantes nascem retraídas, na linha do tempo.
 */
export default function HistoryTimeline({ entries }: { entries: HistoryEntryItem[] }) {
  const featured = entries.reduce<HistoryEntryItem | null>(
    (best, e) => (best === null || e.createdAt > best.createdAt ? e : best),
    null,
  );
  const rest = featured ? entries.filter((e) => e.id !== featured.id) : entries;

  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    featured ? { [featured.id]: true } : {},
  );
  const toggle = (id: string) => setOpen((prev) => ({ ...prev, [id]: !prev[id] }));

  function entryCard(e: HistoryEntryItem, isFeatured: boolean) {
    const isOpen = !!open[e.id];
    const paras = paragraphs(e.body);
    return (
      <div
        className={`rounded-[26px] border p-6 shadow-sm ${
          isFeatured ? 'border-[#f59e0b] bg-[#fffbeb]' : 'border-[#d7dee8] bg-white'
        }`}
      >
        <button
          type="button"
          onClick={() => toggle(e.id)}
          aria-expanded={isOpen}
          className="block w-full text-left"
        >
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-display text-2xl font-extrabold text-[#0b1e3a]">{e.year}</span>
            <span className="rounded-full bg-[#eef1f5] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#64748b]">
              {CATEGORY_LABEL[e.category] ?? 'Milestone'}
            </span>
            {isFeatured && (
              <span className="rounded-full border border-[#f59e0b] bg-[#fef3c7] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#92400e]">
                New
              </span>
            )}
            <ChevronDown
              className={`ml-auto h-5 w-5 shrink-0 text-[#64748b] transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </span>
          <span className="mt-1 block font-display text-lg font-bold text-[#0d213f]">{e.title}</span>
          {!isOpen && paras.length > 0 && (
            <span className="mt-2 line-clamp-2 block text-[15px] leading-relaxed text-[#334155]">
              {paras[0]}
            </span>
          )}
        </button>
        {isOpen && (
          <div className="mt-3 border-t border-[#eef1f5] pt-3">
            {e.imageUrl && (
              <figure className="mb-3">
                <img
                  src={e.imageUrl}
                  alt={e.imageCaption ?? e.title}
                  className="w-full rounded-2xl border border-[#d7dee8] object-cover"
                />
                {e.imageCaption && (
                  <figcaption className="mt-2 text-xs leading-relaxed text-[#64748b]">
                    {e.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}
            <div className="space-y-3 text-[15px] leading-relaxed text-[#334155]">
              {paras.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {featured && entryCard(featured, true)}
      {rest.length > 0 && (
        <div className="relative ml-2 space-y-6 border-l-2 border-[#d7dee8] pl-8">
          {rest.map((e) => (
            <article key={e.id} className="relative">
              <span className="absolute -left-[41px] top-5 h-4 w-4 rounded-full border-[3px] border-[#f59e0b] bg-white" />
              {entryCard(e, false)}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
