import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { ArrowLeft, BookOpen, Download, ExternalLink } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import {
  formatDocDate,
  formatFileSize,
  getPublishedReferenceDocs,
  groupIntoShelves,
} from '@/lib/library';
import { REFERENCE_FAMILIES } from '@/lib/referenceMaterials';
import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

/**
 * Biblioteca de Referências — aba própria do Hangar 101 (Charles,
 * 2026-11-29): documentos de referência PÚBLICOS hospedados no próprio
 * site, pra download, sempre a edição mais atual (edição e data
 * exibidas em cada cartão; a fonte oficial fica registrada no
 * cadastro). A cromagem segue o idioma da interface (EN/PT/ES); os
 * títulos dos documentos ficam no idioma original. Sem documentos
 * (ou antes do SQL de produção), a página mostra o estado vazio
 * desenhado — nunca conteúdo inventado.
 */
export default async function LibraryPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const docs = await getPublishedReferenceDocs();
  const shelves = groupIntoShelves(docs);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> <T k="libBack" />
          </Link>
        </Button>
        <section className="mt-4 flex items-center gap-4 rounded-[24px] bg-[#0b1e3a] p-6 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-8">
          <Image
            src="/emblems/library.png"
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 shrink-0"
            aria-hidden
          />
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">Hangar 101</div>
            <h1 className="mt-1.5 font-display text-3xl font-black tracking-tight">
              <T k="chLibName" />
            </h1>
            <p className="mt-1 text-[15px] leading-relaxed text-slate-200">
              <T k="libSub" />
            </p>
          </div>
        </section>
      </div>

      {docs.length === 0 ? (
        <div className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] p-8 text-center">
          <div className="font-semibold text-[#0b1e3a]">
            <T k="libEmptyTitle" />
          </div>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#64748b]">
            <T k="libEmptyBody" />
          </p>
        </div>
      ) : (
        shelves.map((shelf) => (
          <section key={shelf.publisher} className="space-y-4">
            <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">
              {shelf.publisher}
            </h2>
            {shelf.categories.map((cat) => (
              <div key={cat.category || '_'} className="space-y-3">
                {cat.category && (
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
                    {cat.category}
                  </div>
                )}
                {cat.docs.map((d) => (
                  <article
                    key={d.id}
                    className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-lg font-bold leading-snug text-[#0b1e3a]">
                          {d.title}
                        </h3>
                        <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#64748b]">
                          {d.editionLabel}
                          {' · '}
                          {formatDocDate(d.docDate)}
                          {d.fileSizeBytes > 0 && (
                            <>
                              {' · '}
                              {formatFileSize(d.fileSizeBytes)}
                              {' · PDF'}
                            </>
                          )}
                        </div>
                        {d.description && (
                          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                            {d.description}
                          </p>
                        )}
                        <div className="mt-2 text-xs text-[#94a3b8]">
                          <T k="libVerified" vars={{ date: formatDocDate(d.verifiedCurrentOn) }} />
                        </div>
                      </div>
                      <a
                        href={d.fileUrl}
                        download={d.fileName}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0b1e3a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#122e56]"
                      >
                        <Download className="h-4 w-4 text-[#f59e0b]" />
                        <T k="libDownload" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </section>
        ))
      )}

      {/* Materiais de referência consultados (Charles, 2026-12-12):
          a bibliografia real dos bancos, com o caminho legítimo para
          o aluno comprar a sua cópia original — fonte oficial gratuita
          para publicações oficiais, editora/livraria para os livros.
          Dados em src/lib/referenceMaterials.ts. */}
      <section className="space-y-4 border-t border-[#d7dee8] pt-8">
        <div className="flex items-center gap-3">
          <BookOpen className="h-6 w-6 shrink-0 text-[#d97706]" aria-hidden />
          <div>
            <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
              <T k="libRefTitle" />
            </h2>
            <p className="text-sm text-[#64748b]">
              <T k="libRefSub" />
            </p>
          </div>
        </div>

        {REFERENCE_FAMILIES.map((fam) => (
          <div key={fam.id} className="space-y-3">
            <h3 className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">
              <T k={fam.titleKey} />
            </h3>
            {fam.items.map((m) => (
              <article
                key={m.id}
                className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-base font-bold leading-snug text-[#0b1e3a]">
                      {m.title}
                    </h4>
                    <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#64748b]">
                      {m.byline}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      <T k="libRefSupports" />
                      {': '}
                      {m.supports}
                    </p>
                  </div>
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0b1e3a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#122e56]"
                  >
                    <ExternalLink className="h-4 w-4 text-[#f59e0b]" />
                    <T k={m.kind === 'buy' ? 'libRefBuy' : 'libRefFree'} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
