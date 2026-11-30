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

/** Pra onde o toque na notificação leva: direto ao tópico (Hub) ou
 *  à placa do ranking (badge de mérito). */
export function notificationTarget(n: {
  kind?: string | null;
  postId: string | null;
  aircraft: string | null;
}): string {
  if (n.kind === 'merit_badge') return '/app/ranking';
  if (n.postId && n.aircraft) return `/app/hub-one/${n.aircraft}/${n.postId}`;
  return '/app/hub-one/queue';
}
