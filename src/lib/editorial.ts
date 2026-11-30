import "server-only";

import { prisma } from "@/lib/prisma";

/**
 * Vida editorial do Hangar 101 (Charles, 2026-11-29): as leituras das
 * duas seções editoriais — Aviation News e History of Aviation.
 *
 * Conteúdo editorial é SEMPRE em inglês (regra dele), independente do
 * idioma da interface: títulos e textos saem do banco como a equipe
 * postou, sem passar pelo dicionário.
 *
 * Enquanto o SQL de produção (~/workspace/hangar101/editorial-prod.sql)
 * não roda, as tabelas não existem: TODAS as leituras degradam para
 * lista vazia e as seções mostram seus estados vazios desenhados —
 * nunca um erro 500 na véspera do beta.
 */

export type NewsPostView = {
  id: string;
  title: string;
  body: string;
  imageUrl: string | null;
  imageCaption: string | null;
  publishedAt: Date | null;
  createdAt: Date;
};

export type HistoryEntryView = {
  id: string;
  year: number;
  category: string;
  title: string;
  body: string;
  imageUrl: string | null;
  imageCaption: string | null;
};

/** Últimas notícias publicadas, mais novas primeiro (publishedAt desc). */
export async function getLatestNews(limit = 3): Promise<NewsPostView[]> {
  try {
    return await prisma.newsPost.findMany({
      where: { published: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: limit,
      select: { id: true, title: true, body: true, imageUrl: true, imageCaption: true, publishedAt: true, createdAt: true },
    });
  } catch {
    return []; // tabela ainda não existe (SQL pendente)
  }
}

/** Todas as notícias publicadas, mais novas primeiro. */
export async function getPublishedNews(): Promise<NewsPostView[]> {
  return getLatestNews(200);
}

/** Linha do tempo publicada, em ordem cronológica (ano asc). */
export async function getHistoryTimeline(): Promise<HistoryEntryView[]> {
  try {
    return await prisma.historyEntry.findMany({
      where: { published: true },
      orderBy: [{ year: "asc" }, { createdAt: "asc" }],
      select: { id: true, year: true, category: true, title: true, body: true, imageUrl: true, imageCaption: true },
    });
  } catch {
    return []; // tabela ainda não existe (SQL pendente)
  }
}

/** Data editorial exibida (inglês, formato curto): "Nov 29, 2026". */
export function formatEditorialDate(d: Date | null | undefined): string {
  if (!d) return "";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
