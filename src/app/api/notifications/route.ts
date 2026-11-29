import { NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import { getNotificationSummary, listNotifications } from '@/lib/notifications';

// GET /api/notifications — a caixa de avisos do usuário (mais novos
// primeiro) + o contador de não lidos.
export async function GET() {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  const [items, summary] = await Promise.all([
    listNotifications(user.id),
    getNotificationSummary(user.id),
  ]);
  return NextResponse.json({ ok: true, notifications: items, unread: summary.unread });
}
