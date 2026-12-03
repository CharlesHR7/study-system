import { NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';
import {
  ensureWelcomeNotification,
  getNotificationSummary,
  listNotifications,
} from '@/lib/notifications';

// GET /api/notifications — a caixa de avisos do usuário (mais novos
// primeiro) + o contador de não lidos. Antes de listar, semeia a
// boas-vindas de quem nunca teve nenhum aviso (uma vez só, fail-soft)
// — o envelope do cabeçalho chama esta rota a cada navegação, por
// isso a mensagem já está à espera no primeiro acesso.
export async function GET() {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  await ensureWelcomeNotification(user.id);
  const [items, summary] = await Promise.all([
    listNotifications(user.id),
    getNotificationSummary(user.id),
  ]);
  return NextResponse.json({ ok: true, notifications: items, unread: summary.unread });
}
