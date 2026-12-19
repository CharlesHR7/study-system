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
  deepDive: string | null;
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
  fromManual: string | null;
  imageUrl: string | null;
  imageCaption: string | null;
  line: string | null;
  manufacturer: string | null;
  createdAt: Date;
};

/** Últimas notícias publicadas, mais novas primeiro (publishedAt desc). */
export async function getLatestNews(limit = 3): Promise<NewsPostView[]> {
  try {
    return await prisma.newsPost.findMany({
      where: { published: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: limit,
      select: { id: true, title: true, body: true, deepDive: true, imageUrl: true, imageCaption: true, publishedAt: true, createdAt: true },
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
      select: { id: true, year: true, category: true, title: true, body: true, fromManual: true, imageUrl: true, imageCaption: true, line: true, manufacturer: true, createdAt: true },
    });
  } catch {
    return []; // tabela ainda não existe (SQL pendente)
  }
}

export type HistoryLobbyActivity = {
  /** Entrada publicada mais recente (por createdAt) — o aperitivo do cartão. */
  latest: { title: string; at: string } | null;
  /**
   * Instantes (ISO) das entradas publicadas recentes (janela de 30
   * dias, teto de 200) — o cliente conta quantas são posteriores à
   * última visita do usuário à History (marcador local) e acende o
   * selo, o mesmo padrão dos cartões do Hub e do fórum.
   */
  recentAts: string[];
};

/**
 * Actividade da History pra o cartão do saguão (Charles, 2026-12-03):
 * o dono notou que nas News se percebe quando há algo novo, mas na
 * History não — o cartão ganha o MESMO sinal dos cartões do Hub e do
 * fórum: selo verde com a contagem de histórias novas desde a última
 * visita (marcador local gravado pelo HistoryVisitMarker) + título da
 * mais recente. As entradas são editoriais (só a casa publica), por
 * isso não há exclusão de "posts próprios" como no Hub/fórum — tudo o
 * que está publicado conta. O instante é o createdAt: no fluxo do
 * painel, a entrada nasce e é publicada no mesmo acto. Falha de banco
 * degrada pra "sem actividade" — o saguão nunca quebra por causa do
 * selo.
 */
export async function getHistoryLobbyActivity(): Promise<HistoryLobbyActivity> {
  try {
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const [latest, recent] = await Promise.all([
      prisma.historyEntry.findFirst({
        where: { published: true },
        orderBy: { createdAt: "desc" },
        select: { title: true, createdAt: true },
      }),
      prisma.historyEntry.findMany({
        where: { published: true, createdAt: { gte: since } },
        orderBy: { createdAt: "desc" },
        take: 200,
        select: { createdAt: true },
      }),
    ]);
    if (!latest) return { latest: null, recentAts: [] };
    return {
      latest: { title: latest.title, at: latest.createdAt.toISOString() },
      recentAts: recent.map((r) => r.createdAt.toISOString()),
    };
  } catch {
    return { latest: null, recentAts: [] }; // tabela ainda não existe (SQL pendente)
  }
}

export type NewsLobbyActivity = {
  /**
   * Instantes (ISO) das notícias publicadas recentes (janela de 30
   * dias, teto de 200) — o cliente conta quantas são posteriores à
   * última visita do usuário às News (marcador local) e acende o
   * selo, o mesmo padrão dos cartões do Hub, do fórum e da History.
   * O instante de publicação é publishedAt (com createdAt como
   * reserva, como o cartão já faz ao mostrar as datas).
   */
  recentAts: string[];
};

/**
 * Actividade das News pra o cartão do saguão (AD-14, Missão 4): o
 * News era o único cartão editorial sem sinal de novidade — ganha a
 * MESMA pílula verde dos vizinhos (ver NewsCardSignal). As manchetes
 * continuam visíveis no cartão; a pílula acrescenta o "desde a tua
 * última visita". Falha de banco degrada pra "sem actividade" — o
 * saguão nunca quebra por causa do selo.
 */
export async function getNewsLobbyActivity(): Promise<NewsLobbyActivity> {
  try {
    const since = Date.now() - 30 * 24 * 60 * 60 * 1000;
    const recent = await prisma.newsPost.findMany({
      where: { published: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: 200,
      select: { publishedAt: true, createdAt: true },
    });
    return {
      recentAts: recent
        .map((r) => (r.publishedAt ?? r.createdAt).getTime())
        .filter((at) => at >= since)
        .map((at) => new Date(at).toISOString()),
    };
  } catch {
    return { recentAts: [] }; // tabela ainda não existe (SQL pendente)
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
