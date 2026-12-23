import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Mail, ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { NotificationList, type NotificationRow } from '@/components/notifications/NotificationList';
import { getHubUser } from '@/lib/hub/server';
import { ensureWelcomeNotification, listNotifications, notificationTarget } from '@/lib/notifications';
import { getHubAircraftLabels } from '@/lib/hub/aircraft';

export const dynamic = 'force-dynamic';

// Caixa de notificações (Charles, 2026-11-29): os avisos do sistema —
// nasce com os eventos da fila de validação do Hub. Não é mensageria
// entre usuários. Mais novos primeiro; abrir mostra a mensagem na
// íntegra e marca como lido (o destino é um link no fim da mensagem,
// não um redireccionamento — Charles, 3/dez/2026) e cada mensagem lida
// pode ser excluída (exclusão suave). As mensagens geradas por modelo
// (boas-vindas, mérito) são renderizadas no idioma de quem lê a partir
// dos params estruturados; o snapshot é o fallback (Charles, 3/dez/2026).
export default async function NotificationsPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  // Entrada direta na caixa (sem passar pela rota da API): semeia a
  // boas-vindas de quem nunca teve avisos, idempotente e fail-soft.
  await ensureWelcomeNotification(user.id);

  const [items, labels] = await Promise.all([
    listNotifications(user.id),
    getHubAircraftLabels(),
  ]);

  const rows: NotificationRow[] = items.map((n) => ({
    id: n.id,
    kind: n.kind,
    title: n.title,
    params: n.params,
    url: notificationTarget(n),
    aircraftLabel:
      n.kind === 'merit_badge' ||
      n.kind === 'welcome' ||
      n.kind === 'release' ||
      n.kind === 'forum_reply' ||
      n.kind === 'forum_new_topic' ||
      n.kind === 'feedback_handled' ||
      n.kind === 'support_reply'
        ? 'Hangar 101'
        : n.aircraft
          ? (labels[n.aircraft] ?? n.aircraft)
          : 'Hub One',
    // A formatação da data é do cliente, no idioma de quem lê
    // (QA logado, 21/dez/2026 — antes 'en-CA' fixo no servidor).
    dateIso: n.createdAt.toISOString(),
    read: !!n.readAt,
  }));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> <T k="libBack" />
          </Link>
        </Button>
      </div>
      <section className="rounded-[24px] bg-[#0b1e3a] p-6 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-8">
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">Hangar 101</div>
        <h1 className="mt-2 flex items-center gap-2 font-display text-3xl font-black tracking-tight">
          <Mail className="h-7 w-7 text-amber-400" />
          <T k="ntTitle" />
        </h1>
      </section>
      {rows.length === 0 ? (
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="pt-6 text-sm text-[#64748b]">
            <T k="ntEmpty" />
          </CardContent>
        </Card>
      ) : (
        <NotificationList items={rows} />
      )}
    </div>
  );
}
