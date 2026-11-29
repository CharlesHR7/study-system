// src/lib/hub/queue.ts
import 'server-only';

import { prisma } from '@/lib/prisma';
import { parseAdminEmails } from '@/lib/adminAuth';
import { HUB_SPECIALIST_THRESHOLD } from '@/lib/hub/constants';
import { hubDisplayName, type HubProfile, type HubUser } from '@/lib/hub/server';

// =====================================================================
// FILA DE VALIDAÇÃO DO ESPECIALISTA (Charles, 2026-11-29)
//
// O trabalho que espera decisão final, por aeronave do especialista:
//  - SOLUÇÃO com pelo menos um sinal "funcionou" da comunidade e ainda
//    sem validação final;
//  - PERGUNTA com a resposta marcada por quem perguntou (nomeação) —
//    resolvida por quem perguntou, PENDENTE do crédito do especialista.
// Regra anti-esquema da validação vale aqui igual: o que a pessoa
// escreveu ou respondeu NUNCA aparece na fila dela. Dispensa é por
// usuário (HubQueueDismissal): some da fila dele, o estado público
// não muda. Sinal mais recente primeiro.
// =====================================================================

export type QueueItem = {
  postId: string;
  kind: 'solution' | 'question';
  aircraft: string;
  title: string;
  authorName: string;
  signalCount: number; // marcas "funcionou" (solução) ou 1 = nomeação (pergunta)
  signalAt: Date;
};

export function hasQueueRights(profile: Pick<HubProfile, 'isModerator' | 'specialistAircraft'>): boolean {
  return profile.isModerator || profile.specialistAircraft.length > 0;
}

export async function getValidationQueue(
  user: HubUser,
  profile: HubProfile,
): Promise<QueueItem[]> {
  if (!hasQueueRights(profile)) return [];
  try {
    const dismissed = await prisma.hubQueueDismissal.findMany({
      where: { userId: user.id },
      select: { postId: true },
    });
    const dismissedIds = new Set(dismissed.map((d) => d.postId));
    const scope = profile.isModerator ? undefined : { in: profile.specialistAircraft };

    const [solutions, questions] = await Promise.all([
      prisma.hubPost.findMany({
        where: {
          kind: 'solution',
          ...(scope ? { aircraft: scope } : {}),
          validations: { none: { annulledAt: null } },
          workedMarks: { some: {} },
        },
        include: {
          author: { select: { email: true, username: true } },
          workedMarks: { select: { createdAt: true } },
          replies: { select: { authorId: true } },
        },
        take: 200,
      }),
      prisma.hubPost.findMany({
        where: {
          kind: 'question',
          status: 'resolved',
          winningReplyId: { not: null },
          convertedSolution: { is: null },
          ...(scope ? { aircraft: scope } : {}),
        },
        include: {
          author: { select: { email: true, username: true } },
          replies: { select: { authorId: true } },
        },
        take: 200,
      }),
    ]);

    const items: QueueItem[] = [];
    for (const p of solutions) {
      if (p.authorId === user.id) continue;
      if (p.replies.some((r) => r.authorId === user.id)) continue;
      if (dismissedIds.has(p.id)) continue;
      const signalAt = p.workedMarks.reduce(
        (max, m) => (m.createdAt > max ? m.createdAt : max),
        p.workedMarks[0].createdAt,
      );
      items.push({
        postId: p.id,
        kind: 'solution',
        aircraft: p.aircraft,
        title: p.title,
        authorName: hubDisplayName(p.author),
        signalCount: p.workedMarks.length,
        signalAt,
      });
    }
    for (const p of questions) {
      if (p.authorId === user.id) continue;
      if (p.replies.some((r) => r.authorId === user.id)) continue;
      if (dismissedIds.has(p.id)) continue;
      items.push({
        postId: p.id,
        kind: 'question',
        aircraft: p.aircraft,
        title: p.title,
        authorName: hubDisplayName(p.author),
        signalCount: 1,
        signalAt: p.updatedAt,
      });
    }
    items.sort((a, b) => b.signalAt.getTime() - a.signalAt.getTime());
    return items;
  } catch {
    return []; // tabelas ainda não existem (SQL de produção pendente)
  }
}

// =====================================================================
// NOTIFICAÇÕES da fila: quando um item ENTRA na fila de alguém, a
// pessoa é AVISADA (AppNotification). Destinatários = quem enxergaria
// o item na própria fila: moderadores (fundadores/nomeados/admins) de
// qualquer aeronave + especialistas (designados ou conquistados)
// DAQUELA aeronave — menos autor, relator e quem respondeu no tópico
// (anti-esquema) e menos quem disparou o evento.
// =====================================================================

type QueuePostShape = {
  id: string;
  aircraft: string;
  title: string;
  authorId: string;
  reporterId?: string | null;
};

export async function queueRecipientIds(
  post: QueuePostShape,
  replierIds: string[],
  excludeIds: string[],
): Promise<string[]> {
  try {
    const now = new Date();
    const [blanketGrants, appointed, grantedSpecialists, validations] = await Promise.all([
      prisma.reviewerGrant.findMany({
        where: { products: null, revokedAt: null, expiresAt: { gt: now } },
        select: { email: true },
      }),
      prisma.hubModerator.findMany({
        where: { revokedAt: null },
        select: { userId: true },
      }),
      prisma.hubSpecialistGrant.findMany({
        where: {
          aircraft: post.aircraft,
          revokedAt: null,
          OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
        },
        select: { email: true },
      }),
      prisma.hubValidation.findMany({
        where: { annulledAt: null, post: { aircraft: post.aircraft } },
        select: { post: { select: { authorId: true } } },
      }),
    ]);

    // Especialistas conquistados: 5+ soluções validadas NAQUELA aeronave.
    const earnedCount = new Map<string, number>();
    for (const v of validations) {
      earnedCount.set(v.post.authorId, (earnedCount.get(v.post.authorId) ?? 0) + 1);
    }
    const earnedIds = [...earnedCount.entries()]
      .filter(([, n]) => n >= HUB_SPECIALIST_THRESHOLD)
      .map(([id]) => id);

    const emails = new Set<string>([
      ...blanketGrants.map((g) => g.email.toLowerCase()),
      ...grantedSpecialists.map((g) => g.email.toLowerCase()),
      ...parseAdminEmails(process.env.ADMIN_EMAILS),
    ]);
    try {
      const adminGrants = await prisma.adminGrant.findMany({
        where: { revokedAt: null },
        select: { email: true },
      });
      for (const g of adminGrants) emails.add(g.email.toLowerCase());
    } catch {
      /* tabela de grants de admin pode não existir ainda */
    }
    const usersByEmail = emails.size
      ? await prisma.user.findMany({
          where: { email: { in: [...emails] } },
          select: { id: true },
        })
      : [];

    const excluded = new Set<string>([
      post.authorId,
      ...(post.reporterId ? [post.reporterId] : []),
      ...replierIds,
      ...excludeIds,
    ]);
    const ids = new Set<string>([
      ...usersByEmail.map((u) => u.id),
      ...appointed.map((m) => m.userId),
      ...earnedIds,
    ]);
    return [...ids].filter((id) => !excluded.has(id));
  } catch {
    return [];
  }
}

/** Cria o aviso pra cada destinatário que ainda não tem um NÃO LIDO deste post. */
export async function notifyQueueEntry(post: QueuePostShape, actorId: string): Promise<void> {
  try {
    const replies = await prisma.hubReply.findMany({
      where: { postId: post.id },
      select: { authorId: true },
    });
    const recipients = await queueRecipientIds(
      post,
      [...new Set(replies.map((r) => r.authorId))],
      [actorId],
    );
    if (!recipients.length) return;
    const alreadyUnread = await prisma.appNotification.findMany({
      where: { postId: post.id, readAt: null, userId: { in: recipients } },
      select: { userId: true },
    });
    const skip = new Set(alreadyUnread.map((n) => n.userId));
    const fresh = recipients.filter((id) => !skip.has(id));
    if (!fresh.length) return;
    await prisma.appNotification.createMany({
      data: fresh.map((userId) => ({
        userId,
        kind: 'hub_queue',
        postId: post.id,
        aircraft: post.aircraft,
        title: post.title,
      })),
    });
  } catch {
    /* notificações nunca quebram o fluxo do Hub */
  }
}

/** Item decidido ou nomeação retirada: some o aviso NÃO LIDO daquele post. */
export async function clearQueueNotifications(postId: string): Promise<void> {
  try {
    await prisma.appNotification.deleteMany({ where: { postId, readAt: null } });
  } catch {
    /* idem */
  }
}
