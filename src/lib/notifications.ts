// src/lib/notifications.ts
import 'server-only';

import { prisma } from '@/lib/prisma';

// Caixa de notificações do app — leitura. Nasce alimentada pelos
// eventos da fila de validação do Hub (ver lib/hub/queue.ts). Tudo
// degrada pra vazio enquanto a tabela não existe em produção.

export type NotificationItem = {
  id: string;
  kind: string;
  postId: string | null;
  aircraft: string | null;
  title: string;
  createdAt: Date;
  readAt: Date | null;
};

// Boas-vindas da caixa de correspondência (Charles, 2/dez/2026): quem
// NUNCA RECEBEU A BOAS-VINDAS encontra UMA mensagem de boas-vindas à
// espera — o critério é a existência da própria boas-vindas, não a
// caixa vazia (um usuário antigo com avisos do Hub também a recebe).
// O snapshot é em inglês, como os demais títulos do sistema (o idioma
// do usuário vive só no aparelho, em localStorage — não chega ao
// servidor).
const WELCOME_TITLE =
  'Welcome to Hangar 101! This is your mailbox — house notices, Hub validation updates and your merit badges will arrive here. At the end of this message you will find a link to see how the site works.';

/**
 * Semeia a boas-vindas se — e só se — a linha de boas-vindas daquele
 * usuário ainda não existe (verificação direta pela chave primária
 * determinística `welcome_<userId>`). A verificação NÃO exclui linhas
 * apagadas (exclusão suave): quem apagou a boas-vindas não a volta a
 * receber. Uma única vez por usuário, à
 * prova de corridas: duas chamadas simultâneas podem passar as duas
 * na verificação, mas só uma grava — a outra bate na PK e é engolida.
 * Fail-soft: nunca quebra o fluxo (e enquanto a tabela não existe em
 * produção, degrada pra nada).
 */
export async function ensureWelcomeNotification(userId: string): Promise<void> {
  try {
    const welcomeId = `welcome_${userId}`;
    const existing = await prisma.appNotification.findUnique({
      where: { id: welcomeId },
      select: { id: true },
    });
    if (existing) return;
    await prisma.appNotification.create({
      data: { id: welcomeId, userId, kind: 'welcome', title: WELCOME_TITLE },
    });
  } catch {
    /* boas-vindas nunca quebram o fluxo */
  }
}

export async function getNotificationSummary(
  userId: string,
): Promise<{ total: number; unread: number }> {
  try {
    const [total, unread] = await Promise.all([
      prisma.appNotification.count({ where: { userId, deletedAt: null } }),
      prisma.appNotification.count({ where: { userId, readAt: null, deletedAt: null } }),
    ]);
    return { total, unread };
  } catch {
    return { total: 0, unread: 0 };
  }
}

export async function listNotifications(userId: string): Promise<NotificationItem[]> {
  try {
    return await prisma.appNotification.findMany({
      where: { userId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
      take: 50,
      select: {
        id: true,
        kind: true,
        postId: true,
        aircraft: true,
        title: true,
        createdAt: true,
        readAt: true,
      },
    });
  } catch {
    return [];
  }
}

/** Destino do LINK no fim da mensagem aberta (desde 3/dez/2026 o
 *  toque na notificação ABRE a leitura; já não redirecciona): direto
 *  ao tópico (Hub), à placa do ranking (badge de mérito), à página
 *  que explica como o site funciona (boas-vindas →
 *  ROUTES.instructions, /instructions — "How to use Hangar 101";
 *  Charles, 2/dez/2026) ou ao Hub One (novidades da casa, kind
 *  'release'). A rota de leitura continua a devolver este destino. */
export function notificationTarget(n: {
  kind?: string | null;
  postId: string | null;
  aircraft: string | null;
}): string {
  if (n.kind === 'welcome') return '/instructions';
  if (n.kind === 'merit_badge') return '/app/ranking';
  if (n.kind === 'release') return '/app/hub-one';
  // Fórum da comunidade: postId guarda o id do TÓPICO do fórum (não é
  // um post do Hub — a aeronave vem nula, por isso esta regra corre
  // antes do ramo do Hub).
  if (n.kind === 'forum_reply' && n.postId) return `/app/forum/topic/${n.postId}`;
  if (n.postId && n.aircraft) return `/app/hub-one/${n.aircraft}/${n.postId}`;
  return '/app/hub-one/queue';
}

// ─── Avisos de novidade (broadcast) ─────────────────────────────────
// Canal pré-autorizado pelo dono (Charles, 2/dez/2026, 23:42): todo o
// deploy com mudanças visíveis publica sozinho um aviso curto na caixa
// de correspondência de TODOS os usuários. As AppNotification nasciam
// só de eventos individuais (mérito, boas-vindas, Hub) — este helper é
// o mecanismo de broadcast que faltava, disparado da secção "Novidades"
// do painel admin (/app/admin/releases).
//
// Idempotência: o id de cada cópia é determinístico
// `release_<slug>_<userId>` — re-disparar o mesmo slug nunca duplica
// (quem já tem a linha conta como "já existente"). O slug é a
// identidade editorial do aviso: um slug = uma novidade, para sempre.
// Fail-soft por usuário: o erro de uma cópia não bloqueia as outras, e
// o resultado traz as contagens (alvo / inseridas / já existentes /
// erros) pra quem dispara ver exactamente o que aconteceu.

export const RELEASE_KIND = 'release';
const RELEASE_ID_PREFIX = 'release_';

/** Slug válido: minúsculas, dígitos e hífenes (sem underscores — é o
 *  que torna o id `release_<slug>_<userId>` decomponível sem ambiguidade,
 *  porque os userIds (cuid) também não têm underscores). */
export function isValidReleaseSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 64;
}

export function releaseNotificationId(slug: string, userId: string): string {
  return `${RELEASE_ID_PREFIX}${slug}_${userId}`;
}

/** Snapshot guardado na caixa: título + corpo numa só string, o padrão
 *  da casa (mérito e boas-vindas fazem o mesmo — AppNotification só tem
 *  o campo title). */
export function releaseSnapshot(title: string, body: string): string {
  return body ? `${title} — ${body}` : title;
}

export type ReleaseBroadcastResult = {
  target: number;
  inserted: number;
  existing: number;
  failed: number;
};

/**
 * Cria a notificação de novidade `slug` na caixa de TODOS os usuários.
 * Não lança: devolve as contagens. `title`/`body` já vêm validados e
 * cortados pela rota chamadora.
 */
export async function broadcastReleaseNotice(args: {
  slug: string;
  title: string;
  body: string;
}): Promise<ReleaseBroadcastResult> {
  const users = await prisma.user.findMany({ select: { id: true } });
  const ids = users.map((u) => releaseNotificationId(args.slug, u.id));
  // Sem filtro de deletedAt de propósito: uma cópia APAGADA pelo
  // usuário (exclusão suave) conta como existente — redisparar o slug
  // nunca a re-entrega a quem a apagou.
  const already = new Set(
    (
      await prisma.appNotification.findMany({
        where: { id: { in: ids } },
        select: { id: true },
      })
    ).map((r) => r.id),
  );
  const snapshot = releaseSnapshot(args.title, args.body);
  let inserted = 0;
  let failed = 0;
  const pending = users.filter((u) => !already.has(releaseNotificationId(args.slug, u.id)));
  // Lotes pequenos: cada cópia é independente e fail-soft.
  for (let i = 0; i < pending.length; i += 25) {
    const batch = pending.slice(i, i + 25);
    await Promise.all(
      batch.map(async (u) => {
        try {
          await prisma.appNotification.create({
            data: {
              id: releaseNotificationId(args.slug, u.id),
              userId: u.id,
              kind: RELEASE_KIND,
              title: snapshot,
            },
          });
          inserted += 1;
        } catch {
          // Corrida com outro disparo do mesmo slug: a PK determinística
          // faz a segunda cópia bater e ser engolida — conta como falha
          // de inserção aqui, mas a linha existe (idempotente no efeito).
          failed += 1;
        }
      }),
    );
  }
  return { target: users.length, inserted, existing: already.size, failed };
}

export type ReleaseBroadcastSummary = {
  slug: string;
  title: string;
  recipients: number;
  firstSentAt: Date;
};

/** Novidades já disparadas (uma linha por slug), derivadas das próprias
 *  cópias na caixa — sem tabela nova. O slug sai do id determinístico. */
export async function listReleaseBroadcasts(): Promise<ReleaseBroadcastSummary[]> {
  const rows = await prisma.appNotification.findMany({
    where: { kind: RELEASE_KIND },
    select: { id: true, title: true, createdAt: true },
    orderBy: { createdAt: 'asc' },
  });
  const bySlug = new Map<string, ReleaseBroadcastSummary>();
  for (const r of rows) {
    const rest = r.id.startsWith(RELEASE_ID_PREFIX) ? r.id.slice(RELEASE_ID_PREFIX.length) : '';
    const cut = rest.lastIndexOf('_');
    if (cut <= 0) continue;
    const slug = rest.slice(0, cut);
    const cur = bySlug.get(slug);
    if (cur) {
      cur.recipients += 1;
    } else {
      bySlug.set(slug, { slug, title: r.title, recipients: 1, firstSentAt: r.createdAt });
    }
  }
  return [...bySlug.values()].sort((a, b) => b.firstSentAt.getTime() - a.firstSentAt.getTime());
}

/** Total de contas — o alvo de qualquer broadcast. */
export async function countAllUsers(): Promise<number> {
  return prisma.user.count();
}
