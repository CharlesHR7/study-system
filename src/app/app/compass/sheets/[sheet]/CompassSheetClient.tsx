'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown, FileText } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import type { CompassSheetBlock } from '@/lib/compassSheets.server';
import { ROUTES } from '@/lib/routes';

import { Button } from '@/components/ui/button';

// Leitor de UMA ficha de estudo (integração em lote, 1/dez/2026).
// Contrato de apresentação do dono: cada tópico/unidade abre e fecha com
// UM clique — a ficha nunca é uma página gigante. O bloco de abertura
// (âncora do workbook, selos das agências e o apontador "Read the
// original") fica sempre visível; as secções e unidades produzidas são
// cartões colapsáveis. O corpo da ficha é EN (língua de produção), tal
// como produzido — sem reescrita na integração.
export default function CompassSheetClient({
  id,
  title,
  blocks,
}: {
  id: string;
  title: string;
  blocks: CompassSheetBlock[];
}) {
  const { t } = useLang();
  const intro = blocks.find((b) => b.kind === 'intro');
  const rest = blocks.filter((b) => b.kind !== 'intro');
  // A primeira secção (mapa de tópicos / identificação) abre por omissão.
  const [open, setOpen] = useState<Record<string, boolean>>(() => {
    const first = rest[0];
    return first ? { [first.id]: true } : {};
  });

  const toggle = (blockId: string) =>
    setOpen((prev) => ({ ...prev, [blockId]: !prev[blockId] }));

  return (
    <div className="sheet-reader mx-auto max-w-3xl space-y-6">
      {/* Tipografia dos corpos renderizados (marked): a mesma base das
          lições FAM (.lesson-prose em globals.css) + a fonte da casa. */}
      <style>{`
        .sheet-reader .lesson-prose,
        .sheet-reader .lesson-prose p,
        .sheet-reader .lesson-prose li,
        .sheet-reader .lesson-prose h1,
        .sheet-reader .lesson-prose h2,
        .sheet-reader .lesson-prose h3,
        .sheet-reader .lesson-prose h4,
        .sheet-reader .lesson-prose td,
        .sheet-reader .lesson-prose th,
        .sheet-reader .lesson-prose blockquote {
          font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
        }
        .sheet-reader .lesson-prose code {
          font-family: 'IBM Plex Mono', ui-monospace, monospace;
        }
      `}</style>

      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.compassSheets}>
            <ArrowLeft className="h-4 w-4" /> {t('cpBackToSheets')}
          </Link>
        </Button>
      </div>

      <div>
        <h1 className="flex items-start gap-2 text-2xl font-semibold text-[#0d213f]">
          <FileText className="mt-1 h-6 w-6 shrink-0 text-[#d97706]" />
          <span>
            {id} — {title}
          </span>
        </h1>
      </div>

      {intro ? (
        <section className="rounded-[30px] border border-[#d7dee8] bg-white p-5 md:p-7 shadow-sm">
          <div
            className="lesson-prose"
            dangerouslySetInnerHTML={{ __html: intro.html }}
          />
        </section>
      ) : null}

      <div className="space-y-3">
        {rest.map((b) => {
          if (b.kind === 'lead') {
            return (
              <div
                key={b.id}
                className="rounded-[30px] border border-[#d7dee8] bg-[#f7f8fa] px-5 py-4 md:px-7"
              >
                <div
                  className="lesson-prose"
                  dangerouslySetInnerHTML={{ __html: b.html }}
                />
              </div>
            );
          }
          const isOpen = !!open[b.id];
          return (
            <section
              key={b.id}
              className="overflow-hidden rounded-[30px] border border-[#d7dee8] bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggle(b.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-3 px-5 py-4 text-left hover:bg-[#f7f8fa] md:px-7"
              >
                <span className="min-w-0 flex-1">
                  {b.kind === 'unit' && b.section ? (
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#64748b]">
                      {b.section}
                    </span>
                  ) : null}
                  <span className="block text-sm font-semibold text-[#0d213f]">
                    {b.title}
                  </span>
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#64748b] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen ? (
                <div className="border-t border-[#eef1f5] px-5 py-4 md:px-7">
                  <div
                    className="lesson-prose"
                    dangerouslySetInnerHTML={{ __html: b.html }}
                  />
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}
