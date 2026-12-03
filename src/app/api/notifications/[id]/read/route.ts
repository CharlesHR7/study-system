import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { notificationTarget, parseNotificationParams } from '@/lib/notifications';

// POST /api/notifications/[id]/read — abrir o aviso marca como lido e
// devolve o destino (direto ao tópico).
export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  try {
    const row = await prisma.appNotification.findUnique({ where: { id } });
    if (!row || row.userId !== user.id) {
      return NextResponse.json({ ok: false, error: 'Notification not found' }, { status: 404 });
    }
    if (!row.readAt) {
      await prisma.appNotification.update({ where: { id }, data: { readAt: new Date() } });
    }
    return NextResponse.json({
      ok: true,
      url: notificationTarget({
        kind: row.kind,
        postId: row.postId,
        aircraft: row.aircraft,
        params: parseNotificationParams(row.params),
      }),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Notifications are not available yet.', pendingSql: true },
      { status: 503 },
    );
  }
}
