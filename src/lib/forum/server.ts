import 'server-only';

import { prisma } from '@/lib/prisma';
import { parseAdminEmails } from '@/lib/adminAuth';
import { createAppNotification } from '@/lib/notifications';
import { hubDisplayName, type HubUser } from '@/lib/hub/server';
import { getEditedAtMap } from '@/lib/editedAt';
import { hubAircraftNameTokens } from '@/lib/hub/constants';
import {
  FORUM_BOARDS,
  FORUM_LIMITS_ESTABLISHED,
  FORUM_LIMITS_NEW,
  FORUM_NEW_ACCOUNT_DAYS,
  forumBoardBySlug,
  forumTextHasLink,
  type ForumBoard,
  type ForumWriteLimits,
} from '@/lib/forum/constants';

// =====================================================================
// Fórum da comunidade — camada de servidor. Leituras degradam pra
// vazio enquanto as tabelas não existem em produção (SQL pendente é
// passo do dono, como no resto da casa); escritas deixam o erro subir
// pra rota responder com clareza.
// =====================================================================

export type ForumBoardStat = {
  board: ForumBoard;
  topics: number;
  last: { id: string; title: string; authorName: string; at: Date } | null;
};

export type ForumMyStats = { myTopics: number; following: number; accepted: number };

export async function getForumIndex(userId: string): Promise<{
  boards: ForumBoardStat[];
  stats: ForumMyStats;
}> {
  const empty: ForumBoardStat[] = FORUM_BOARDS.map((board) => ({ board, topics: 0, last: null }));
  try {
    const [counts, lasts, myTopics, following, accepted] = await Promise.all([
      prisma.forumTopic.groupBy({ by: ['board'], _count: { _all: true } }),
      Promise.all(
        FORUM_BOARDS.map((b) =>
          prisma.forumTopic.findFirst({
            where: { board: b.slug },
            orderBy: { lastReplyAt: 'desc' },
            select: {
              id: true,
              title: true,
              lastReplyAt: true,
              author: { select: { email: true, username: true } },
            },
          }),
        ),
      ),
      prisma.forumTopic.count({ where: { authorId: userId } }),
      prisma.forumSubscription.count({ where: { userId } }),
      getForumAcceptedCount(userId),
    ]);
    const byBoard = new Map(counts.map((c) => [c.board, c._count._all]));
    return {
      boards: FORUM_BOARDS.map((board, i) => {
        const last = lasts[i];
        return {
          board,
          topics: byBoard.get(board.slug) ?? 0,
          last: last
            ? {
                id: last.id,
                title: last.title,
                authorName: hubDisplayName(last.author),
                at: last.lastReplyAt,
              }
            : null,
        };
      }),
      stats: { myTopics, following, accepted },
    };
  } catch {
    return { boards: empty, stats: { myTopics: 0, following: 0, accepted: 0 } };
  }
}

/** Respostas aceites DESTE usuário (reconhecimento do fórum — nunca pontos). */
export async function getForumAcceptedCount(userId: string): Promise<number> {
  try {
    return await prisma.forumTopic.count({
      where: { acceptedReply: { authorId: userId } },
    });
  } catch {
    return 0;
  }
}

export type ForumTopicRow = {
  id: string;
  board: string;
  title: string;
  status: string;
  tag: string | null;
  authorName: string;
  replyCount: number;
  hasAccepted: boolean;
  createdAt: Date;
  lastReplyAt: Date;
  lastReplyByName: string | null;
};

export async function listBoardTopics(board: string): Promise<ForumTopicRow[]> {
  try {
    const rows = await prisma.forumTopic.findMany({
      where: { board },
      orderBy: { lastReplyAt: 'desc' },
      take: 100,
      include: {
        author: { select: { email: true, username: true } },
        _count: { select: { replies: true } },
      },
    });
    // Guardamos só o id de quem respondeu por último; o nome resolve-se
    // numa segunda consulta (rowsFromTopics/lastReplierNames, abaixo).
    const names = await lastReplierNames(rows);
    return rowsFromTopics(rows, names);
  } catch {
    return [];
  }
}

export type ForumTopicDetail = {
  id: string;
  board: string;
  title: string;
  body: string;
  tag: string | null;
  status: string;
  acceptedReplyId: string | null;
  authorId: string;
  authorName: string;
  createdAt: Date;
  editedAt: Date | null;
  replies: {
    id: string;
    body: string;
    authorId: string;
    authorName: string;
    createdAt: Date;
    editedAt: Date | null;
  }[];
  following: boolean;
};

export async function getForumTopicDetail(
  id: string,
  userId: string,
): Promise<ForumTopicDetail | null> {
  try {
    const topic = await prisma.forumTopic.findUnique({
      where: { id },
      include: {
        author: { select: { email: true, username: true } },
        replies: {
          orderBy: { createdAt: 'asc' },
          include: { author: { select: { email: true, username: true } } },
        },
      },
    });
    if (!topic) return null;
    // Marca "(editado)": SQL cru fail-soft (coluna pode ainda não
    // existir em produção — ver lib/editedAt).
    const [topicEdited, replyEdited] = await Promise.all([
      getEditedAtMap('ForumTopic', [topic.id]),
      getEditedAtMap(
        'ForumReply',
        topic.replies.map((r) => r.id),
      ),
    ]);
    const sub = await prisma.forumSubscription.findUnique({
      where: { userId_topicId: { userId, topicId: id } },
      select: { id: true },
    });
    return {
      id: topic.id,
      board: topic.board,
      title: topic.title,
      body: topic.body,
      tag: topic.tag,
      status: topic.status,
      acceptedReplyId: topic.acceptedReplyId,
      authorId: topic.authorId,
      authorName: hubDisplayName(topic.author),
      createdAt: topic.createdAt,
      editedAt: topicEdited.get(topic.id) ?? null,
      replies: topic.replies.map((r) => ({
        id: r.id,
        body: r.body,
        authorId: r.authorId,
        authorName: hubDisplayName(r.author),
        createdAt: r.createdAt,
        editedAt: replyEdited.get(r.id) ?? null,
      })),
      following: !!sub,
    };
  } catch {
    return null;
  }
}

export type ForumMineLists = { mine: ForumTopicRow[]; following: ForumTopicRow[] };

function rowsFromTopics(
  rows: {
    id: string;
    board: string;
    title: string;
    status: string;
    tag: string | null;
    acceptedReplyId: string | null;
    createdAt: Date;
    lastReplyAt: Date;
    lastReplyById: string | null;
    author: { email: string; username: string | null };
    _count: { replies: number };
  }[],
  nameById: Map<string, string>,
): ForumTopicRow[] {
  return rows.map((r) => ({
    id: r.id,
    board: r.board,
    title: r.title,
    status: r.status,
    tag: r.tag,
    authorName: hubDisplayName(r.author),
    replyCount: r._count.replies,
    hasAccepted: !!r.acceptedReplyId,
    createdAt: r.createdAt,
    lastReplyAt: r.lastReplyAt,
    lastReplyByName: r.lastReplyById ? (nameById.get(r.lastReplyById) ?? null) : null,
  }));
}

async function lastReplierNames(
  rows: { lastReplyById: string | null }[],
): Promise<Map<string, string>> {
  const ids = [...new Set(rows.map((r) => r.lastReplyById).filter(Boolean))] as string[];
  if (!ids.length) return new Map();
  const users = await prisma.user.findMany({
    where: { id: { in: ids } },
    select: { id: true, email: true, username: true },
  });
  return new Map(users.map((u) => [u.id, hubDisplayName(u)]));
}

export async function listMyForum(userId: string): Promise<ForumMineLists> {
  try {
    const include = {
      author: { select: { email: true, username: true } },
      _count: { select: { replies: true } },
    } as const;
    const [mine, subs] = await Promise.all([
      prisma.forumTopic.findMany({
        where: { authorId: userId },
        orderBy: { lastReplyAt: 'desc' },
        take: 100,
        include,
      }),
      prisma.forumSubscription.findMany({
        where: { userId, topic: { authorId: { not: userId } } },
        orderBy: { createdAt: 'desc' },
        take: 100,
        select: { topic: { include } },
      }),
    ]);
    const following = subs.map((s) => s.topic);
    const names = await lastReplierNames([...mine, ...following]);
    return { mine: rowsFromTopics(mine, names), following: rowsFromTopics(following, names) };
  } catch {
    return { mine: [], following: [] };
  }
}

export type ForumUmbrellaData = {
  /** Perguntas abertas com ZERO respostas — as mais antigas primeiro
   *  (o bloco "Sem resposta" do guarda-chuva abre por elas). */
  unanswered: ForumTopicRow[];
  unansweredCount: number;
  /** Perguntas recentes (qualquer estado), para a lista da área. */
  recent: ForumTopicRow[];
};

/**
 * Dados da área de Dúvidas & Respostas na página do guarda-chuva
 * (Hub One, fase 1): listagem SEPARADA da dos casos — nunca um feed
 * misto (condição do 07). "Sem resposta" = tópico aberto com zero
 * respostas; o carimbo "resposta aceite" vem de acceptedReplyId e
 * NUNCA se chama "solução" (disciplina de vocabulário do 06).
 */
export async function getForumUmbrella(): Promise<ForumUmbrellaData> {
  try {
    const include = {
      author: { select: { email: true, username: true } },
      _count: { select: { replies: true } },
    } as const;
    const [openRows, recentRows] = await Promise.all([
      prisma.forumTopic.findMany({
        where: { status: 'open' },
        orderBy: { createdAt: 'asc' },
        take: 500,
        include,
      }),
      prisma.forumTopic.findMany({
        orderBy: { lastReplyAt: 'desc' },
        take: 5,
        include,
      }),
    ]);
    const zeroReply = openRows.filter((r) => r._count.replies === 0);
    const names = await lastReplierNames([...zeroReply.slice(0, 5), ...recentRows]);
    return {
      unanswered: rowsFromTopics(zeroReply.slice(0, 5), names),
      unansweredCount: zeroReply.length,
      recent: rowsFromTopics(recentRows, names),
    };
  } catch {
    return { unanswered: [], unansweredCount: 0, recent: [] };
  }
}

// ─── Busca global (tópicos + respostas) ─────────────────────────────
// Evolução do motor de tokens do Hub: o mesmo normalizador, pontuação
// por campo (título pesa 3, corpo 1; token com dígito pesa 3) sobre
// TODOS os quadros — é a peça que mata a pergunta repetida, tanto na
// página de busca como na sugestão ao abrir tópico novo.
export type ForumSearchHit = {
  topicId: string;
  board: string;
  title: string;
  authorName: string;
  snippet: string;
  inReply: boolean;
  at: Date;
};

export async function searchForum(query: string, limit = 30): Promise<ForumSearchHit[]> {
  const queryTokens = [...new Set(hubAircraftNameTokens(query))];
  if (queryTokens.length === 0) return [];
  try {
    const [topics, replies] = await Promise.all([
      prisma.forumTopic.findMany({
        orderBy: { lastReplyAt: 'desc' },
        take: 300,
        include: { author: { select: { email: true, username: true } } },
      }),
      prisma.forumReply.findMany({
        orderBy: { createdAt: 'desc' },
        take: 300,
        include: {
          author: { select: { email: true, username: true } },
          topic: { select: { id: true, board: true, title: true } },
        },
      }),
    ]);
    const score = (text: string, weight: number) => {
      const tokens = new Set(hubAircraftNameTokens(text));
      let s = 0;
      for (const t of queryTokens) if (tokens.has(t)) s += (/\d/.test(t) ? 3 : 1) * weight;
      return s;
    };
    const hits: (ForumSearchHit & { s: number })[] = [];
    for (const t of topics) {
      const s = score(t.title, 3) + score(t.body, 1);
      if (s >= 2) {
        hits.push({
          topicId: t.id,
          board: t.board,
          title: t.title,
          authorName: hubDisplayName(t.author),
          snippet: t.body.slice(0, 180),
          inReply: false,
          at: t.lastReplyAt,
          s,
        });
      }
    }
    for (const r of replies) {
      const s = score(r.body, 1);
      if (s >= 2) {
        hits.push({
          topicId: r.topic.id,
          board: r.topic.board,
          title: r.topic.title,
          authorName: hubDisplayName(r.author),
          snippet: r.body.slice(0, 180),
          inReply: true,
          at: r.createdAt,
          s,
        });
      }
    }
    hits.sort((a, b) => b.s - a.s || b.at.getTime() - a.at.getTime());
    return hits.slice(0, limit).map((h) => {
      // Strip the internal score before returning the public hit shape.
      const rest: ForumSearchHit & { s?: number } = { ...h };
      delete rest.s;
      return rest;
    });
  } catch {
    return [];
  }
}

// ─── Aviso de resposta nova (o "Updates" do nosso desenho) ──────────
// Resposta nova → AppNotification kind 'forum_reply' pra quem
// perguntou e pra quem segue o tópico (menos quem respondeu). Quem já
// tem um aviso NÃO LIDO deste tópico não recebe outro — a caixa não
// vira spam (mesmo padrão do notifyQueueEntry do Hub).
export async function notifyForumReply(
  topic: { id: string; title: string; authorId: string },
  actorId: string,
): Promise<void> {
  try {
    const subs = await prisma.forumSubscription.findMany({
      where: { topicId: topic.id },
      select: { userId: true },
    });
    const recipients = new Set<string>([topic.authorId, ...subs.map((s) => s.userId)]);
    recipients.delete(actorId);
    if (recipients.size === 0) return;
    const alreadyUnread = await prisma.appNotification.findMany({
      where: { kind: 'forum_reply', postId: topic.id, readAt: null, userId: { in: [...recipients] } },
      select: { userId: true },
    });
    const skip = new Set(alreadyUnread.map((n) => n.userId));
    const fresh = [...recipients].filter((id) => !skip.has(id));
    if (!fresh.length) return;
    await prisma.appNotification.createMany({
      data: fresh.map((userId) => ({
        userId,
        kind: 'forum_reply',
        postId: topic.id,
        aircraft: null,
        title: topic.title,
      })),
    });
  } catch {
    /* notificações nunca quebram o fluxo do fórum */
  }
}

// ─── Aviso de PERGUNTA NOVA à moderação (dono, 3/dez/2026) ────────
// Tópico novo → AppNotification kind 'forum_new_topic' na caixa de
// TODOS os moderadores da casa, pra nenhuma pergunta ficar sem
// resposta no próprio dia. Destinatários = exactamente o conjunto
// que getHubProfile marca isModerator: admins (ADMIN_EMAILS ou
// AdminGrant ativo) + fundadores (ReviewerGrant PLENO ativo) +
// moderadores nomeados (HubModerator ativo) — a mesma recolha que
// queueRecipientIds faz pra fila do Hub, sem a parte dos
// especialistas. O autor nunca se avisa a si mesmo (nem quando é
// moderador) e o quadro Avisos (só a casa posta) não gera aviso.
// Modelo híbrido: a moldura lê-se na língua do leitor (params
// tpl 'forum_new' → ntForumModNew) e o título do tópico viaja nos
// params como texto do autor, tal e qual. Idempotência pelo id
// determinístico forummod_<topicId>_<userId>; fail-soft por
// destinatário e no todo — criar o tópico nunca falha por isto.
async function forumModeratorIds(): Promise<string[]> {
  try {
    const now = new Date();
    const emails = new Set<string>(parseAdminEmails(process.env.ADMIN_EMAILS));
    // Fundadores: concessão PLENA ativa (products NULL). Se a coluna
    // products ainda não existir em produção, cai no legado de
    // grants.ts: qualquer concessão ativa é plena.
    try {
      const grants = await prisma.reviewerGrant.findMany({
        where: { products: null, revokedAt: null, expiresAt: { gt: now } },
        select: { email: true },
      });
      for (const g of grants) emails.add(g.email.toLowerCase());
    } catch {
      const grants = await prisma.reviewerGrant.findMany({
        where: { revokedAt: null, expiresAt: { gt: now } },
        select: { email: true },
      });
      for (const g of grants) emails.add(g.email.toLowerCase());
    }
    // Admins nomeados (AdminGrant ativo) — a tabela pode não existir.
    try {
      const adminGrants = await prisma.adminGrant.findMany({
        where: { revokedAt: null },
        select: { email: true },
      });
      for (const g of adminGrants) emails.add(g.email.toLowerCase());
    } catch {
      /* tabela de grants de admin pode não existir ainda */
    }
    const [usersByEmail, appointed] = await Promise.all([
      emails.size
        ? prisma.user.findMany({
            where: { email: { in: [...emails] } },
            select: { id: true },
          })
        : Promise.resolve([] as { id: string }[]),
      prisma.hubModerator
        .findMany({ where: { revokedAt: null }, select: { userId: true } })
        .catch(() => [] as { userId: string }[]),
    ]);
    return [...new Set([...usersByEmail.map((u) => u.id), ...appointed.map((m) => m.userId)])];
  } catch {
    return [];
  }
}

export async function notifyForumModeratorsNewTopic(topic: {
  id: string;
  board: string;
  title: string;
  authorId: string;
}): Promise<void> {
  try {
    if (forumBoardBySlug(topic.board)?.houseOnly) return;
    const moderators = await forumModeratorIds();
    const recipients = moderators.filter((id) => id !== topic.authorId);
    if (!recipients.length) return;
    const snapshot = `New question in the forum: ${topic.title}`;
    await Promise.all(
      recipients.map(async (userId) => {
        try {
          await createAppNotification({
            id: `forummod_${topic.id}_${userId}`,
            userId,
            kind: 'forum_new_topic',
            postId: topic.id,
            aircraft: null,
            title: snapshot,
            params: { tpl: 'forum_new', board: topic.board, title: topic.title, topicId: topic.id },
          });
        } catch {
          /* id determinístico: um redisparo bate na PK e é engolido */
        }
      }),
    );
  } catch {
    /* avisos à moderação nunca quebram a criação do tópico */
  }
}

// ─── Anti-spam de escrita ───────────────────────────────────────────
export type ForumWriteCheck =
  | { ok: true }
  | { ok: false; code: 'links' | 'rate' };

export async function checkForumWrite(
  user: HubUser,
  kind: 'topic' | 'reply',
  text: string,
): Promise<ForumWriteCheck> {
  const me = await prisma.user.findUnique({
    where: { id: user.id },
    select: { createdAt: true },
  });
  const ageMs = me ? Date.now() - me.createdAt.getTime() : Number.POSITIVE_INFINITY;
  const isNew = ageMs < FORUM_NEW_ACCOUNT_DAYS * 24 * 60 * 60 * 1000;
  const limits: ForumWriteLimits = isNew ? FORUM_LIMITS_NEW : FORUM_LIMITS_ESTABLISHED;

  if (!limits.linksAllowed && forumTextHasLink(text)) {
    return { ok: false, code: 'links' };
  }
  const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
  if (kind === 'topic') {
    const n = await prisma.forumTopic.count({
      where: { authorId: user.id, createdAt: { gte: dayAgo } },
    });
    if (n >= limits.topicsPerDay) return { ok: false, code: 'rate' };
  } else {
    const [perDay, perHour] = await Promise.all([
      prisma.forumReply.count({ where: { authorId: user.id, createdAt: { gte: dayAgo } } }),
      prisma.forumReply.count({ where: { authorId: user.id, createdAt: { gte: hourAgo } } }),
    ]);
    if (perDay >= limits.repliesPerDay || perHour >= limits.repliesPerHour) {
      return { ok: false, code: 'rate' };
    }
  }
  return { ok: true };
}

/** Estatística simples pra porta do Lobby (total de tópicos). Fail-soft. */
export async function getForumDoorStats(): Promise<{ topics: number }> {
  try {
    return { topics: await prisma.forumTopic.count() };
  } catch {
    return { topics: 0 };
  }
}

export type ForumLobbyActivity = {
  /** Tópico mais recente do fórum (qualquer autor) — o aperitivo do cartão. */
  latest: { title: string; board: string; at: string } | null;
  /**
   * Instantes (ISO) dos tópicos recentes de OUTROS autores (janela de
   * 30 dias, teto de 200) — o cliente conta quantos são posteriores à
   * última visita do usuário ao fórum (marcador local) e acende o selo.
   */
  recentAts: string[];
};

/**
 * Actividade do fórum pra porta do saguão (Charles, 2026-12-03): o
 * dono pediu o sinal estilo WhatsApp no cartão principal — "se alguém
 * abrir uma pergunta", quem passa pelo saguão tem de VER. Espelha o
 * getHubLobbyActivity: selo verde com a contagem de tópicos novos
 * desde a última visita (marcador local gravado pelo ForumVisitMarker)
 * + título do tópico mais recente com o quadro. Só tópicos REAIS e
 * visíveis: o ForumTopic não tem estado oculto — tudo o que existe na
 * tabela é o que as listagens do fórum mostram. Os próprios tópicos do
 * usuário nunca contam como novidade. Falha de banco degrada pra "sem
 * actividade" — o saguão nunca quebra por causa do selo.
 */
export async function getForumLobbyActivity(userId: string): Promise<ForumLobbyActivity> {
  try {
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const [latest, recent] = await Promise.all([
      prisma.forumTopic.findFirst({
        orderBy: { createdAt: 'desc' },
        select: { title: true, board: true, createdAt: true },
      }),
      prisma.forumTopic.findMany({
        where: { createdAt: { gte: since }, authorId: { not: userId } },
        orderBy: { createdAt: 'desc' },
        take: 200,
        select: { createdAt: true },
      }),
    ]);
    if (!latest) return { latest: null, recentAts: [] };
    return {
      latest: {
        title: latest.title,
        board: latest.board,
        at: latest.createdAt.toISOString(),
      },
      recentAts: recent.map((r) => r.createdAt.toISOString()),
    };
  } catch {
    return { latest: null, recentAts: [] };
  }
}

// ─── Sinalizações do fórum pra fila de moderação existente ──────────
export type ForumFlagRow = {
  id: string;
  reason: string;
  createdAt: Date;
  topicId: string | null;
  topicTitle: string;
  reporterName: string;
  isReply: boolean;
};

export async function getOpenForumFlags(): Promise<ForumFlagRow[]> {
  try {
    const flags = await prisma.forumFlag.findMany({
      where: { status: 'open' },
      orderBy: { createdAt: 'asc' },
      take: 20,
      include: {
        reporter: { select: { email: true, username: true } },
        topic: { select: { id: true, title: true } },
        reply: { select: { topic: { select: { id: true, title: true } } } },
      },
    });
    return flags.map((f) => ({
      id: f.id,
      reason: f.reason,
      createdAt: f.createdAt,
      topicId: f.topic?.id ?? f.reply?.topic.id ?? null,
      topicTitle: f.topic?.title ?? f.reply?.topic.title ?? '',
      reporterName: hubDisplayName(f.reporter),
      isReply: !!f.replyId,
    }));
  } catch {
    return [];
  }
}

/** Minha conta: os números do fórum do utilizador (tópicos, seguidos,
 *  respostas aceites — o reconhecimento do fórum, sem pontos). */
export async function getForumProfileStats(
  userId: string,
): Promise<{ topics: number; following: number; accepted: number }> {
  try {
    const [topics, following, accepted] = await Promise.all([
      prisma.forumTopic.count({ where: { authorId: userId } }),
      prisma.forumSubscription.count({ where: { userId } }),
      getForumAcceptedCount(userId),
    ]);
    return { topics, following, accepted };
  } catch {
    return { topics: 0, following: 0, accepted: 0 };
  }
}
