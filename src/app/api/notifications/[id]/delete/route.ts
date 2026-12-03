import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';

// POST /api/notifications/[id]/delete — exclusão SUAVE (dono,
// 3/dez/2026): marca deletedAt; a mensagem some da lista e das
// contagens do usuário, mas a linha FICA no banco. É a existência da
// linha que garante as duas protecções: a boas-vindas apagada não
// volta a ser semeada (a semente verifica a PK welcome_<userId>) e a
// novidade apagada não é re-entregue se o slug for redisparado (o
// broadcast conta as cópias existentes, apagadas incluídas).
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
    if (!row.deletedAt) {
      await prisma.appNotification.update({ where: { id }, data: { deletedAt: new Date() } });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Notifications are not available yet.', pendingSql: true },
      { status: 503 },
    );
  }
}
