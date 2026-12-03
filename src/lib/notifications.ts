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
  'Welcome to Hangar 101! This is your mailbox — house notices, Hub validation updates and your merit badges will arrive here. Tap this message to see how the site works.';

/**
 * Semeia a boas-vindas se — e só se — a linha de boas-vindas daquele
 * usuário ainda não existe (verificação direta pela chave primária
 * determinística `welcome_<userId>`). Uma única vez por usuário, à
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
      prisma.appNotification.count({ where: { userId } }),
      prisma.appNotification.count({ where: { userId, readAt: null } }),
    ]);
    return { total, unread };
  } catch {
    return { total: 0, unread: 0 };
  }
}

export async function listNotifications(userId: string): Promise<NotificationItem[]> {
  try {
    return await prisma.appNotification.findMany({
      where: { userId },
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

/** Pra onde o toque na notificação leva: direto ao tópico (Hub), à
 *  placa do ranking (badge de mérito) ou à página que explica como o
 *  site funciona (boas-vindas → ROUTES.instructions, /instructions —
 *  "How to use Hangar 101"; Charles, 2/dez/2026). */
export function notificationTarget(n: {
  kind?: string | null;
  postId: string | null;
  aircraft: string | null;
}): string {
  if (n.kind === 'welcome') return '/instructions';
  if (n.kind === 'merit_badge') return '/app/ranking';
  if (n.postId && n.aircraft) return `/app/hub-one/${n.aircraft}/${n.postId}`;
  return '/app/hub-one/queue';
}
