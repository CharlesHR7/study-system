'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Bell, Mail, Megaphone, MessageCircle, Trophy } from 'lucide-react';

import { useLang } from '@/lib/i18n';

export type NotificationRow = {
  id: string;
  kind?: string;
  title: string;
  aircraftLabel: string;
  dateLabel: string;
  read: boolean;
};

// Lista da caixa de notificações: tocar num aviso marca como lido (via
// API) e vai direto ao tópico. Não lido = ponto âmbar + título forte.
export function NotificationList({ items }: { items: NotificationRow[] }) {
  const { t } = useLang();
  const router = useRouter();
  const [busyId, setBusyId] = React.useState('');

  async function open(id: string) {
    setBusyId(id);
    const r = await fetch(`/api/notifications/${id}/read`, { method: 'POST' });
    const j = await r.json().catch(() => ({}));
    setBusyId('');
    if (j.ok && j.url) router.push(j.url);
    else router.refresh();
  }

  return (
    <div className="space-y-3">
      {items.map((n) => (
        <button
          key={n.id}
          type="button"
          onClick={() => open(n.id)}
          disabled={busyId === n.id}
          className={`block w-full rounded-[24px] border px-5 py-4 text-left shadow-sm transition ${
            n.read
              ? 'border-[#d7dee8] bg-white hover:bg-[#f7f8fa]'
              : 'border-[#f59e0b] bg-[#fffbeb] hover:bg-[#fef3c7]'
          }`}
        >
          <span className="flex items-start gap-3">
            {n.kind === 'merit_badge' ? (
              <Trophy className={`mt-0.5 h-4 w-4 shrink-0 ${n.read ? 'text-[#94a3b8]' : 'text-[#f59e0b]'}`} />
            ) : n.kind === 'forum_reply' ? (
              <MessageCircle className={`mt-0.5 h-4 w-4 shrink-0 ${n.read ? 'text-[#94a3b8]' : 'text-[#f59e0b]'}`} />
            ) : n.kind === 'release' ? (
              <Megaphone className={`mt-0.5 h-4 w-4 shrink-0 ${n.read ? 'text-[#94a3b8]' : 'text-[#f59e0b]'}`} />
            ) : n.kind === 'welcome' ? (
              <Mail className={`mt-0.5 h-4 w-4 shrink-0 ${n.read ? 'text-[#94a3b8]' : 'text-[#f59e0b]'}`} />
            ) : (
              <Bell className={`mt-0.5 h-4 w-4 shrink-0 ${n.read ? 'text-[#94a3b8]' : 'text-[#f59e0b]'}`} />
            )}
            <span className="min-w-0">
              <span
                className={`block truncate text-sm ${
                  n.read ? 'font-medium text-[#334155]' : 'font-bold text-[#0d213f]'
                }`}
              >
                {n.title}
              </span>
              <span className="mt-0.5 block text-xs text-[#64748b]">
                {n.kind === 'merit_badge'
                  ? `${n.aircraftLabel} · ${t('rkNotifKind')} · ${n.dateLabel}`
                  : n.kind === 'forum_reply'
                    ? `${n.aircraftLabel} · ${t('ntForumKind')} · ${n.dateLabel}`
                    : n.kind === 'release'
                    ? `${n.aircraftLabel} · ${t('ntReleaseKind')} · ${n.dateLabel}`
                    : n.kind === 'welcome'
                    ? `${n.aircraftLabel} · ${t('ntWelcomeKind')} · ${n.dateLabel}`
                    : `${n.aircraftLabel} · ${t('ntWaitingValidation')} · ${n.dateLabel}`}
              </span>
            </span>
            {!n.read && <span className="ml-auto mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#f59e0b]" />}
          </span>
        </button>
      ))}
    </div>
  );
}
