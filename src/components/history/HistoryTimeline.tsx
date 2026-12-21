'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { historyPath } from '@/lib/history-public';
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';

import {
  HISTORY_CATEGORY_LABEL,
  HISTORY_ERAS,
  HISTORY_LINE_LABEL,
  HISTORY_LINES,
  HISTORY_NATIONS,
  HISTORY_PROLOGUE_LABEL,
  HISTORY_ROLE_LABEL,
  HISTORY_ROLES,
  deriveManufacturers,
  eraForYear,
  nationForLine,
  roleCounts,
  roleForEntry,
} from '@/lib/history';

export type HistoryEntryItem = {
  id: string;
  year: number;
  category: string;
  title: string;
  body: string;
  fromManual: string | null;
  imageUrl: string | null;
  imageCaption: string | null;
  line: string | null;
  manufacturer: string | null;
  /** ISO — quando a entrada nasceu no painel (sinal de novidade). */
  createdAt: string;
};

function paragraphs(body: string): string[] {
  return body.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
}

/** Quantas entradas recentes a faixa "Recently Added" destaca. */
const RECENT_COUNT = 3;

/**
 * Portal-lite da History (Fase 1 da arquitetura híbrida, aprovada
 * pelo dono a 15/dez/2026 — veredicto em auditoria/): a página deixa
 * de ser só uma lista cronológica e passa a oferecer —
 *  - pesquisa por palavra-chave (título, corpo, fabricante, ano,
 *    linha, categoria) — a BUSCA registada no backlog desde 29/nov;
 *  - agrupamento por linha de desenvolvimento (secções com âncoras),
 *    com a vista cronológica completa preservada ("Timeline");
 *  - eras como FILTRO derivado do ano (chips) — nada é guardado;
 *  - Expand all / Collapse all (item do backlog);
 *  - faixa "Recently Added" com as 3 entradas mais recentes.
 * Adenda do dono (15/dez/2026, 10:47): a ESTRUTURA COMPLETA do mapa
 * aparece desde o dia um — todas as linhas do vocabulário surgem como
 * navegação, as vazias em estado "Planned / Coming soon" com o que
 * vem a seguir (`planned`), e os directórios Manufacturers / Airlines
 * / Milestones são cartões-colecção que filtram por categoria.
 * Os cartões mantêm o acordeão da casa (3/dez/2026): retraído mostra
 * ano/categoria/título + 1.º parágrafo; expandido, foto e texto.
 * Superfície editorial: inglês fixo (regra da casa).
 */
export default function HistoryTimeline({
  entries,
  publicEntryLinks = false,
}: {
  entries: HistoryEntryItem[];
  /** Liga cada entrada à sua página pública (portal, 19/dez/2026). */
  publicEntryLinks?: boolean;
}) {
  const recent = useMemo(() => {
    return [...entries]
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0))
      .slice(0, RECENT_COUNT);
  }, [entries]);
  const recentIds = useMemo(() => new Set(recent.map((e) => e.id)), [recent]);

  const [query, setQuery] = useState('');
  const [era, setEra] = useState<string>('all');
  const [category, setCategory] = useState<string>('all');
  const [role, setRole] = useState<string>('all');
  const [view, setView] = useState<'lines' | 'nations' | 'timeline'>('lines');
  // Filtros escondidos atrás de botão (dono, 19/dez/2026: página
  // pública "muito suja" no telemóvel) — recolhido por defeito em
  // qualquer ecrã; pesquisa sempre visível, entradas logo abaixo.
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    recent.length > 0 ? { [recent[0].id]: true } : {},
  );
  const toggle = (id: string) => setOpen((prev) => ({ ...prev, [id]: !prev[id] }));

  const filtering = query.trim().length > 0 || era !== 'all' || category !== 'all' || role !== 'all';

  const matches = (e: HistoryEntryItem): boolean => {
    if (era !== 'all' && eraForYear(e.year) !== era) return false;
    if (role !== 'all' && roleForEntry(e.title) !== role) return false;
    if (category === 'manufacturers') {
      // Colecção derivada do campo manufacturer (19/dez/2026): quem
      // fabricou os aviões da linha do tempo, sem categoria própria.
      if (!e.manufacturer) return false;
    } else if (category === 'airline') {
      // Colecção Airlines derivada (19/dez/2026, lote transporte):
      // os aviões de linha aérea da linha civil (line=transport)
      // mais eventuais entradas de companhia (category=airline).
      if (e.category !== 'airline' && e.line !== 'transport') return false;
    } else if (category !== 'all' && e.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const haystack = [
      e.title,
      e.body,
      e.fromManual ?? '',
      e.manufacturer ?? '',
      String(e.year),
      e.line ? (HISTORY_LINE_LABEL[e.line] ?? e.line) : '',
      HISTORY_CATEGORY_LABEL[e.category] ?? '',
      HISTORY_ROLE_LABEL[roleForEntry(e.title) ?? ''] ?? '',
    ]
      .join('\n')
      .toLowerCase();
    return q.split(/\s+/).every((word) => haystack.includes(word));
  };

  const filteredAll = useMemo(
    () => entries.filter(matches),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [entries, query, era, category, role],
  );

  const expandAll = (list: HistoryEntryItem[]) =>
    setOpen((prev) => ({ ...prev, ...Object.fromEntries(list.map((e) => [e.id, true])) }));
  const collapseAll = () => setOpen({});

  /**
   * Grupos por linha: a ESTRUTURA COMPLETA do mapa desde o dia um
   * (directiva do dono, 15/dez/2026) — todas as linhas do vocabulário
   * aparecem, mesmo vazias (estado "Planned" com o que vem a seguir);
   * as entradas ligam-se às linhas que já têm. O prólogo só aparece
   * quando tem entradas (não é uma linha do mapa).
   *
   * CORRECÇÃO (15/dez/2026, defeito apanhado na verificação servida do
   * dono): os grupos constroem-se de TODAS as entradas, nunca de
   * "entradas menos as recentes". A faixa Recently Added é um DESTAQUE
   * que se sobrepõe às vistas, não uma extracção: com a extracção, a
   * linha Germany — Combat (cujas 3 únicas entradas eram as 3 mais
   * recentes) esvaziava e lia-se "Planned", e as mesmas 3 entradas
   * desapareciam também da vista cronológica completa.
   */
  const groups = useMemo(() => {
    const byLine = new Map<string, HistoryEntryItem[]>();
    for (const e of entries) {
      const key = e.line ?? '__prologue__';
      byLine.set(key, [...(byLine.get(key) ?? []), e]);
    }
    const ordered: { key: string; label: string; planned: string | null; items: HistoryEntryItem[] }[] = [];
    if (byLine.has('__prologue__')) {
      ordered.push({ key: '__prologue__', label: HISTORY_PROLOGUE_LABEL, planned: null, items: byLine.get('__prologue__')! });
    }
    for (const l of HISTORY_LINES) {
      ordered.push({ key: l.slug, label: l.label, planned: l.planned, items: byLine.get(l.slug) ?? [] });
    }
    for (const [key, items] of byLine) {
      if (key !== '__prologue__' && !HISTORY_LINE_LABEL[key]) {
        ordered.push({ key, label: key, planned: null, items });
      }
    }
    return ordered;
  }, [entries]);

  /**
   * Vista por nação (protótipo 19/dez/2026, árvore estilo War Thunder):
   * agrupamento de apresentação sobre as linhas — a nação deriva da
   * linha (nationForLine), zero dados novos. Dentro de cada nação, as
   * eras descem da mais recente para a mais antiga e as entradas por
   * ano descendente, como quem desce a árvore. Nações/linhas vazias
   * aparecem como Planned (estrutura completa, directiva 15/dez).
   */
  const nationGroups = useMemo(() => {
    return HISTORY_NATIONS.map((n) => {
      const lines = HISTORY_LINES.filter((l) => l.nation === n.id);
      const items = entries
        .filter((e) => nationForLine(e.line) === n.id)
        .sort((a, b) => b.year - a.year);
      const eras = [...HISTORY_ERAS].reverse()
        .map((er) => ({ era: er, items: items.filter((e) => eraForYear(e.year) === er.id) }))
        .filter((g) => g.items.length > 0);
      return { ...n, lines, items, eras };
    });
  }, [entries]);

  /**
   * Directórios-colecção (Manufacturers / Airlines / Milestones).
   * Manufacturers DERIVA do campo `manufacturer` das entradas
   * (deriveManufacturers) — contar pela categoria lia "0 entries"
   * com a linha do tempo cheia de aviões (defeito 19/dez/2026).
   * Airlines/Milestones continuam por categoria; colecção vazia
   * lê-se "Planned", nunca "0 entries".
   */
  const manufacturerGroups = useMemo(() => deriveManufacturers(filteredAll), [filteredAll]);
  const directories = useMemo(
    () => [
      {
        id: 'manufacturers',
        label: 'Manufacturers',
        hint: 'The companies that built the aircraft in this timeline',
        count: deriveManufacturers(entries).length,
        countLabel: `${deriveManufacturers(entries).length} ${deriveManufacturers(entries).length === 1 ? 'manufacturer' : 'manufacturers'}`,
      },
      {
        id: 'airline',
        label: 'Airlines',
        hint: 'The airliners that shaped air transport',
        count: entries.filter((e) => e.category === 'airline' || e.line === 'transport').length,
        countLabel: '',
      },
      {
        id: 'event',
        label: 'Milestones',
        hint: 'The moments that changed aviation',
        count: entries.filter((e) => e.category === 'event').length,
        countLabel: '',
      },
    ].map((d) => ({
      ...d,
      countLabel:
        d.countLabel ||
        (d.count === 0 ? 'Planned' : `${d.count} ${d.count === 1 ? 'entry' : 'entries'}`),
    })),
    [entries],
  );

  function entryCard(e: HistoryEntryItem, isRecent: boolean) {
    const isOpen = !!open[e.id];
    const paras = paragraphs(e.body);
    return (
      <div
        className={`rounded-[20px] border p-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)] ${
          isRecent ? 'border-amber-500 bg-[#fffbeb]' : 'border-[#d7dee8] bg-white'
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
              {HISTORY_CATEGORY_LABEL[e.category] ?? 'Milestone'}
            </span>
            {e.manufacturer && (
              <span className="rounded-full bg-[#eef1f5] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#64748b]">
                {e.manufacturer}
              </span>
            )}
            {roleForEntry(e.title) && (
              <span className="rounded-full bg-[#eef1f5] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#64748b]">
                {HISTORY_ROLE_LABEL[roleForEntry(e.title)!]}
              </span>
            )}
            {e.fromManual && (
              <span className="rounded-full bg-[#0b1e3a] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-amber-400">
                From the manual
              </span>
            )}
            {isRecent && (
              <span className="rounded-full border border-amber-500 bg-[#fef3c7] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#b45309]">
                New
              </span>
            )}
            <ChevronDown
              className={`ml-auto h-5 w-5 shrink-0 text-[#64748b] transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </span>
          <span className="mt-1 block font-display text-lg font-bold text-[#0b1e3a]">{e.title}</span>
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
                  loading="lazy"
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
            {e.fromManual && (
              <details className="group mt-4 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3">
                <summary className="cursor-pointer list-none text-sm font-bold text-[#0b1e3a]">
                  From the manual — inside the aircraft
                  <span className="ml-2 text-xs font-semibold text-[#b45309] group-open:hidden">Open</span>
                  <span className="ml-2 hidden text-xs font-semibold text-[#b45309] group-open:inline">Close</span>
                </summary>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#334155]">
                  {paragraphs(e.fromManual).map((para, i) =>
                    para.startsWith('## ') ? (
                      <h3 key={i} className="pt-2 font-display text-base font-bold text-[#0b1e3a]">
                        {para.slice(3)}
                      </h3>
                    ) : (
                      <p key={i}>{para}</p>
                    ),
                  )}
                </div>
              </details>
            )}
          </div>
        )}
        {publicEntryLinks && (
          <Link
            href={historyPath(e)}
            className="mt-3 inline-block text-sm font-bold text-[#b45309]"
          >
            Open entry page →
          </Link>
        )}
      </div>
    );
  }

  const chipCls = (active: boolean) =>
    `shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${
      active
        ? 'bg-[#0b1e3a] text-white'
        : 'border border-[#d7dee8] bg-white text-[#334155] hover:bg-[#f7f8fa]'
    }`;

  const activeFilterLabels = [
    category !== 'all' ? (directories.find((d) => d.id === category)?.label ?? category) : null,
    era !== 'all' ? (HISTORY_ERAS.find((er) => er.id === era)?.label ?? era) : null,
    role !== 'all' ? (HISTORY_ROLE_LABEL[role] ?? role) : null,
    view !== 'lines' ? (view === 'nations' ? 'By nation' : 'Full timeline') : null,
  ].filter(Boolean) as string[];

  return (
    <div className="space-y-4">
      {/* Pesquisa global */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search aircraft, manufacturers, airlines, years…"
          className="w-full rounded-2xl border border-[#d7dee8] bg-white py-3 pl-10 pr-10 text-[#0b1e3a] shadow-[0_8px_28px_rgba(13,33,63,0.05)] placeholder:text-[#94a3b8]"
          aria-label="Search the History of Aviation"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#334155]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Botão de filtros: colecções, eras, função e vista vivem
          dentro do painel recolhido; o botão mostra quantos filtros
          estão activos e quais. */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFiltersOpen((v) => !v)}
          aria-expanded={filtersOpen}
          aria-controls="history-filters-panel"
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold shadow-[0_8px_28px_rgba(13,33,63,0.05)] ${
            activeFilterLabels.length > 0
              ? 'bg-[#0b1e3a] text-white'
              : 'border border-[#d7dee8] bg-white text-[#0b1e3a] hover:bg-[#f7f8fa]'
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeFilterLabels.length > 0 && (
            <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-extrabold text-[#0b1e3a]">
              {activeFilterLabels.length}
            </span>
          )}
          <ChevronDown className={`h-4 w-4 transition-transform ${filtersOpen ? 'rotate-180' : ''}`} />
        </button>
        {activeFilterLabels.length > 0 && (
          <span className="truncate text-sm text-[#64748b]">{activeFilterLabels.join(' · ')}</span>
        )}
      </div>

      {filtersOpen && (
        <div id="history-filters-panel" className="space-y-4 rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      {/* Directórios — Manufacturers / Airlines / Milestones.
          No telemóvel os três cartões ficam LADO A LADO e compactos
          (sem a frase de ajuda): empilhados a largura inteira
          ocupavam ~270px e empurravam filtros e destaques para
          baixo do ecrã (dono, 19/dez/2026). Desktop como sempre. */}
      <div>
        <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Collections</div>
        <div className="grid grid-cols-3 gap-2">
          {directories.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setCategory(category === d.id ? 'all' : d.id)}
              aria-pressed={category === d.id}
              className={`rounded-2xl border p-2.5 text-left shadow-[0_8px_28px_rgba(13,33,63,0.05)] sm:p-3 ${
                category === d.id
                  ? 'border-[#0b1e3a] bg-[#0b1e3a] text-white'
                  : 'border-[#d7dee8] bg-white hover:bg-[#f7f8fa]'
              }`}
            >
              <span className="block font-display text-sm font-extrabold sm:text-base">
                {d.label}
                <span className={`block text-xs font-bold sm:ml-2 sm:inline ${category === d.id ? 'text-amber-400' : 'text-[#64748b]'}`}>
                  {d.countLabel}
                </span>
              </span>
              <span className={`mt-0.5 hidden text-xs sm:block ${category === d.id ? 'text-[#cbd5e1]' : 'text-[#64748b]'}`}>
                {d.hint}
                {d.count === 0 ? ' — planned, first stories in preparation.' : ''}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Eras — filtro derivado do ano */}
      <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Era</div>
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
        <button type="button" className={chipCls(era === 'all')} onClick={() => setEra('all')}>
          All eras
        </button>
        {HISTORY_ERAS.map((er) => (
          <button
            key={er.id}
            type="button"
            className={chipCls(era === er.id)}
            onClick={() => setEra(era === er.id ? 'all' : er.id)}
            title={er.hint}
          >
            {er.label}
          </button>
        ))}
      </div>

      {/* Função — filtro por papel da aeronave (19/dez/2026) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Role</span>
        <button type="button" className={chipCls(role === 'all')} onClick={() => setRole('all')}>
          All roles
        </button>
        {HISTORY_ROLES.map((r) => {
          const n = roleCounts(entries)[r.id] ?? 0;
          return (
            <button
              key={r.id}
              type="button"
              className={chipCls(role === r.id)}
              onClick={() => setRole(role === r.id ? 'all' : r.id)}
              title={n === 0 && r.plannedNote ? r.plannedNote : undefined}
            >
              {r.label} · {n > 0 ? n : 'Planned'}
            </button>
          );
        })}
      </div>

      {/* Vista + expandir/recolher */}
      <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">View</div>
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
        <button type="button" className={chipCls(view === 'lines')} onClick={() => setView('lines')}>
          By development line
        </button>
        <button type="button" className={chipCls(view === 'nations')} onClick={() => setView('nations')}>
          By nation
        </button>
        <button type="button" className={chipCls(view === 'timeline')} onClick={() => setView('timeline')}>
          Full timeline
        </button>
        <span className="flex shrink-0 gap-2 sm:ml-auto">
          <button
            type="button"
            onClick={() => expandAll(filtering ? filteredAll : entries)}
            className="rounded-full border border-[#d7dee8] bg-white px-3 py-1 text-xs font-bold text-[#334155] hover:bg-[#f7f8fa]"
          >
            Expand all
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="rounded-full border border-[#d7dee8] bg-white px-3 py-1 text-xs font-bold text-[#334155] hover:bg-[#f7f8fa]"
          >
            Collapse all
          </button>
        </span>
      </div>

        </div>
      )}

      {filtering ? (
        <div className="space-y-4">
          <p className="text-sm text-[#64748b]">
            {category === 'manufacturers'
              ? `${manufacturerGroups.length} ${manufacturerGroups.length === 1 ? 'manufacturer' : 'manufacturers'} · ${filteredAll.length} ${filteredAll.length === 1 ? 'aircraft' : 'aircraft'}`
              : `${filteredAll.length} ${filteredAll.length === 1 ? 'entry' : 'entries'} found`}
            {query.trim() && (
              <>
                {' '}for “{query.trim()}”
              </>
            )}
            .{' '}
            <button
              type="button"
              className="font-semibold text-[#0b1e3a] underline"
              onClick={() => {
                setQuery('');
                setEra('all');
                setCategory('all');
                setRole('all');
              }}
            >
              Clear filters
            </button>
          </p>
          {category === 'manufacturers' ? (
            <>
              <nav aria-label="Manufacturers" className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
                {manufacturerGroups.map((g) => (
                  <a
                    key={g.name}
                    href={`#history-manufacturer-${g.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className={chipCls(false)}
                  >
                    {g.name} · {g.items.length}
                  </a>
                ))}
              </nav>
              {manufacturerGroups.map((g) => (
                <section
                  key={g.name}
                  id={`history-manufacturer-${g.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  aria-label={g.name}
                  className="space-y-4 scroll-mt-6"
                >
                  <h2 className="font-display text-lg font-extrabold text-[#0b1e3a]">
                    {g.name}
                    <span className="ml-2 text-sm font-semibold text-[#64748b]">
                      {g.items.length} {g.items.length === 1 ? 'aircraft' : 'aircraft'} in the timeline
                    </span>
                  </h2>
                  {g.items.map((e) => (
                    <article key={e.id}>{entryCard(e, recentIds.has(e.id))}</article>
                  ))}
                </section>
              ))}
            </>
          ) : (
            filteredAll.map((e) => (
              <article key={e.id}>{entryCard(e, recentIds.has(e.id))}</article>
            ))
          )}
          {filteredAll.length === 0 && (
            <div className="rounded-[20px] border border-[#d7dee8] bg-white p-6 text-center text-sm text-[#64748b] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
              {category === 'airline'
                ? 'The Airlines collection is planned — its first stories are in preparation.'
                : role !== 'all' && (roleCounts(entries)[role] ?? 0) === 0
                  ? `The ${HISTORY_ROLE_LABEL[role] ?? role} role is planned — its first entries are in preparation.`
                  : 'Nothing in the timeline matches that search yet.'}
            </div>
          )}
        </div>
      ) : (
        <>
          {recent.length > 0 && (
            <section aria-label="Recently added" className="space-y-4">
              <h2 className="font-display text-lg font-extrabold text-[#0b1e3a]">Recently Added</h2>
              {recent.map((e) => (
                <article key={e.id}>{entryCard(e, true)}</article>
              ))}
            </section>
          )}

          {view === 'nations' ? (
            <>
              <nav aria-label="Nations" className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
                {nationGroups.map((n) => (
                  <a key={n.id} href={`#history-nation-${n.id}`} className={chipCls(false)}>
                    {n.label} · {n.items.length > 0 ? n.items.length : 'Planned'}
                  </a>
                ))}
              </nav>
              {nationGroups.map((n) => (
                <section key={n.id} id={`history-nation-${n.id}`} aria-label={n.label} className="space-y-4 scroll-mt-6">
                  <h2 className="font-display text-xl font-extrabold text-[#0b1e3a]">
                    {n.label}
                    <span className="ml-2 text-sm font-semibold text-[#64748b]">
                      {n.items.length > 0
                        ? `${n.items.length} ${n.items.length === 1 ? 'entry' : 'entries'}`
                        : 'Planned'}
                    </span>
                  </h2>
                  {n.items.length > 0 ? (
                    n.eras.map((g) => (
                      <div key={g.era.id} className="space-y-4">
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                          {g.era.label} · {g.era.hint}
                        </h3>
                        {g.items.map((e) => (
                          <article key={e.id}>{entryCard(e, recentIds.has(e.id))}</article>
                        ))}
                      </div>
                    ))
                  ) : (
                    <div className="rounded-[20px] border border-dashed border-[#d7dee8] bg-[#f7f8fa] p-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
                      <span className="rounded-full border border-amber-500 bg-[#fef3c7] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#b45309]">
                        Coming soon
                      </span>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                        This nation is part of the map and opens as its entries are written and verified.
                        {n.lines.map((l) => l.planned).filter(Boolean).length > 0 ? (
                          <> {n.lines.map((l) => l.planned).join(' ')}</>
                        ) : null}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </>
          ) : view === 'lines' ? (
            <>
              {groups.length > 1 && (
                <nav aria-label="Development lines" className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {groups.map((g) => (
                    <a key={g.key} href={`#history-line-${g.key}`} className={chipCls(false)}>
                      {g.label} · {g.items.length > 0 ? g.items.length : 'Planned'}
                    </a>
                  ))}
                </nav>
              )}
              {groups.map((g) => (
                <section key={g.key} id={`history-line-${g.key}`} aria-label={g.label} className="space-y-4 scroll-mt-6">
                  <h2 className="font-display text-lg font-extrabold text-[#0b1e3a]">
                    {g.label}
                    <span className="ml-2 text-sm font-semibold text-[#64748b]">
                      {g.items.length > 0
                        ? `${g.items.length} ${g.items.length === 1 ? 'entry' : 'entries'}`
                        : 'Planned'}
                    </span>
                  </h2>
                  {g.items.length > 0 ? (
                    g.items.map((e) => <article key={e.id}>{entryCard(e, recentIds.has(e.id))}</article>)
                  ) : (
                    <div className="rounded-[20px] border border-dashed border-[#d7dee8] bg-[#f7f8fa] p-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
                      <span className="rounded-full border border-amber-500 bg-[#fef3c7] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#b45309]">
                        Coming soon
                      </span>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                        This line is part of the map and opens as its entries are written and verified.
                        {g.planned ? <> {g.planned}.</> : null}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </>
          ) : (
            entries.length > 0 && (
              <div className="relative ml-2 space-y-6 border-l-2 border-[#d7dee8] pl-8">
                {entries.map((e) => (
                  <article key={e.id} className="relative">
                    <span className="absolute -left-[41px] top-5 h-4 w-4 rounded-full border-[3px] border-amber-500 bg-white" />
                    {entryCard(e, recentIds.has(e.id))}
                  </article>
                ))}
              </div>
            )
          )}
        </>
      )}
    </div>
  );
}
