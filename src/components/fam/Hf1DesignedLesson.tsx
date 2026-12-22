'use client';

import React from 'react';
import { AlertTriangle, Compass, KeyRound, MapPin } from 'lucide-react';

import type {
  DesignedBlock,
  DesignedGlossaryRow,
  DesignedLesson,
} from '@/lib/fam/hf1Media';
import Hf1DiagramView from './Hf1Diagrams';

// Página desenhada de uma lição do Human Factors One (modelo das Study
// Sheets aprovado pelo proprietário, aplicado ao HF1 em 21/dez/2026):
// cabeçalho navy com o código do tópico, a imagem/diagrama que mostra o
// conceito logo após a abertura, a prosa em cartão-nota, as listas em
// cartão próprio, "On the ramp" em cartão âmbar, os termos-chave em
// post-its e a "Licence bridge" em barra navy de takeaway. O conteúdo é
// o texto da casa, bloco a bloco, sem edição.

function BlockHtml({ html }: { html: string }) {
  return (
    <div
      className="[&>p]:my-2 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0 [&_ul]:my-2 [&_ol]:my-2"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function MediaCard({ lesson }: { lesson: DesignedLesson }) {
  const media = lesson.media;
  if (!media) return null;
  if (media.kind === 'photo') {
    return (
      <figure className="overflow-hidden rounded-[14px] border border-[#e3ddcb] bg-white">
        <div className="bg-[#0b1e3a] px-4 py-2">
          <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-400">
            What you are looking at
          </span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.src}
          alt={media.caption}
          className="max-h-[420px] w-full object-cover"
          loading="lazy"
        />
        <figcaption className="p-4">
          <p className="text-[13.5px] leading-snug text-[#334155]">{media.caption}</p>
          <p className="mt-2 text-[11.5px] font-medium text-[#64748b]">
            {media.credit} · {media.license} · Source: Wikimedia Commons
          </p>
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className="overflow-hidden rounded-[14px] border border-[#e3ddcb] bg-white">
      <div className="bg-[#0b1e3a] px-4 py-2">
        <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-400">
          The picture of the idea
        </span>
      </div>
      <div className="p-4">
        <Hf1DiagramView diagram={media.diagram} />
      </div>
      <figcaption className="border-t border-[#e3ddcb] px-4 py-2">
        <p className="text-[11.5px] font-medium text-[#64748b]">
          Diagram drawn by Hangar 101 from this lesson’s text.
        </p>
      </figcaption>
    </figure>
  );
}

function RenderBlock({ block }: { block: DesignedBlock }) {
  switch (block.type) {
    case 'prose':
      return <BlockHtml html={block.html} />;
    case 'list':
      return (
        <div className="rounded-[12px] border border-[#d7dee8] bg-[#f7f8fa] px-4 py-2 [&_ul]:my-1 [&_ol]:my-1">
          <BlockHtml html={block.html} />
        </div>
      );
    case 'ramp':
      return (
        <section className="overflow-hidden rounded-[14px] border-2 border-[#f59e0b] bg-[#fef3c7]">
          <div className="flex items-center gap-2 border-b border-[#f59e0b]/60 px-4 py-2">
            <MapPin className="h-4 w-4 shrink-0 text-[#d97706]" />
            <h3 className="font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#92400e]">
              {block.label}
            </h3>
          </div>
          <div className="px-4 py-2 text-[#451a03]">
            <BlockHtml html={block.html} />
          </div>
        </section>
      );
    case 'bridge':
      return (
        <section className="h101-bridge rounded-[14px] bg-[#0b1e3a] px-4 py-3 text-white">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 shrink-0 text-amber-400" />
            <h3 className="font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-400">
              {block.label}
            </h3>
          </div>
          <div className="mt-1 [&_p]:my-1">
            <BlockHtml html={block.html} />
          </div>
        </section>
      );
    case 'keyTerms':
      return (
        <section>
          <div className="mb-2 flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-[#b45309]" />
            <h3 className="font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#0b1e3a]">
              {block.label}
            </h3>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {block.terms.map((t) => (
              <div
                key={t.term}
                className="relative rounded-[6px] border border-[#e7d98a] bg-[#fef9c3] px-3.5 pb-3 pt-4 shadow-[0_2px_8px_rgba(13,33,63,0.06)]"
              >
                <span className="absolute left-1/2 top-0 h-2.5 w-14 -translate-x-1/2 -translate-y-1/2 rotate-[-1.5deg] rounded-[2px] bg-[#f59e0b]/50" aria-hidden />
                <div className="font-display text-[13px] font-extrabold text-[#0b1e3a]">{t.term}</div>
                <div
                  className="mt-0.5 text-[13px] leading-snug text-[#334155]"
                  dangerouslySetInnerHTML={{ __html: t.defHtml }}
                />
              </div>
            ))}
          </div>
        </section>
      );
    case 'traps':
      // Exam traps (padrão da casa, Charles 22/dez/2026): post-its
      // rosa de aviso — mesmo molde dos Key terms, cor e ícone de
      // armadilha; cada post-it é uma armadilha nomeada e classificada
      // ("Nome (tipo)" + como ela aparece na prova).
      return (
        <section>
          <div className="mb-2 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-[#be123c]" />
            <h3 className="font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#881337]">
              {block.label}
            </h3>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {block.terms.map((t) => (
              <div
                key={t.term}
                className="relative rounded-[6px] border border-[#fda4af] bg-[#fff1f2] px-3.5 pb-3 pt-4 shadow-[0_2px_8px_rgba(13,33,63,0.06)]"
              >
                <span className="absolute left-1/2 top-0 h-2.5 w-14 -translate-x-1/2 -translate-y-1/2 rotate-[1.5deg] rounded-[2px] bg-[#f43f5e]/40" aria-hidden />
                <div className="font-display text-[13px] font-extrabold text-[#881337]">{t.term}</div>
                <div
                  className="mt-0.5 text-[13px] leading-snug text-[#334155]"
                  dangerouslySetInnerHTML={{ __html: t.defHtml }}
                />
              </div>
            ))}
          </div>
        </section>
      );
    default:
      return null;
  }
}

// Figuras-conjunto (dono, 21/dez/2026): grelha compacta responsiva —
// no telemóvel 3 colunas de rótulos pequenos lado a lado (a página
// tem ~330px úteis), no desktop mais colunas com cada rótulo contido
// (máx. 148px, alinhado à esquerda — nunca uma coluna estreita
// perdida na página larga). Uma só legenda por figura.
const FIGSET_CSS = `
.h101-figset { margin: 2px 0; }
.h101-figset-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(96px, 148px));
  gap: 8px;
  justify-content: start;
  align-items: start;
}
.h101-figset-grid img {
  width: 100%;
  height: auto;
  background: #ffffff;
  border: 1px solid #d7dee8;
  border-radius: 10px;
  padding: 6px;
}
.h101-figset figcaption {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.45;
  color: #475569;
}
`;

export default function Hf1DesignedLesson({ lesson }: { lesson: DesignedLesson }) {
  // A media entra logo após o primeiro bloco de prosa (a abertura da
  // lição) — o mesmo lugar onde a folha desenhada põe a ilustração.
  const firstProse = lesson.blocks.findIndex((b) => b.type === 'prose');
  const mediaAt = firstProse === -1 ? 0 : firstProse + 1;
  const hasFigset = lesson.blocks.some(
    (b) => b.type === 'prose' && b.html.includes('h101-figset'),
  );

  return (
    <div>
      {hasFigset && <style>{FIGSET_CSS}</style>}
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <span className="rounded-full bg-[#b45309] px-3 py-1 font-display text-[12px] font-extrabold tracking-wide text-white">
          LESSON {lesson.topicCode}
        </span>
        <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a]">
          {lesson.title}
        </h2>
      </div>

      <div className="space-y-4">
        {lesson.blocks.map((b, i) => (
          <React.Fragment key={i}>
            {i === mediaAt && <MediaCard lesson={lesson} />}
            <RenderBlock block={b} />
          </React.Fragment>
        ))}
        {mediaAt >= lesson.blocks.length && <MediaCard lesson={lesson} />}
      </div>
    </div>
  );
}

export function Hf1GlossaryCard({ rows }: { rows: DesignedGlossaryRow[] }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <KeyRound className="h-4 w-4 text-[#b45309]" />
        <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">
          Glossary — the module’s terms, in one place
        </h2>
      </div>
      <div className="overflow-hidden rounded-[12px] border border-[#d7dee8]">
        <table className="w-full text-left text-[13.5px]">
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.term} className={i % 2 ? 'bg-white' : 'bg-[#f7f8fa]'}>
                <th className="w-[34%] px-3.5 py-2.5 align-top font-display font-extrabold text-[#0b1e3a]">
                  {r.term}
                </th>
                <td
                  className="px-3.5 py-2.5 leading-snug text-[#334155]"
                  dangerouslySetInnerHTML={{ __html: r.meaningHtml }}
                />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
