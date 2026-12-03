'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Bell, Mail, Megaphone, MessageCircle, Trash2, Trophy } from 'lucide-react';

import { useLang } from '@/lib/i18n';

export type NotificationRow = {
  id: string;
  kind?: string;
  title: string;
  url: string;
  aircraftLabel: string;
  dateLabel: string;
  read: boolean;
};

// Lista da caixa de correspondência. Desde 3/dez/2026 (dono, ao usar):
// tocar numa mensagem ABRE a leitura no lugar — texto completo, marca
// como lida — e o destino é um LINK no fim da mensagem aberta, nunca
// um redireccionamento ao toque. Mensagem aberta ganha também a acção
// de excluir (exclusão suave no servidor: a linha fica, some da lista).
export function NotificationList({ items }: { items: NotificationRow[] }) {
  const { t } = useLang();
  const [rows, setRows] = React.useState<NotificationRow[]>(items);
  const [openId, setOpenId] = React.useState('');
  const [readIds, setReadIds] = React.useState<ReadonlySet<string>>(new Set());
  const [deletingId, setDeletingId] = React.useState('');

  const isRead = (n: NotificationRow) => n.read || readIds.has(n.id);

  async function toggle(n: NotificationRow) {
    if (openId === n.id) {
      setOpenId('');
      return;
    }
    setOpenId(n.id);
    if (!isRead(n)) {
      // Marcar como lido usa a MESMA rota de leitura; a resposta traz o
      // destino, mas já não navegamos — o destino é o link no fim da
      // mensagem. Falhar a marcação não impede a leitura.
      const r = await fetch(`/api/notifications/${n.id}/read`, { method: 'POST' }).catch(() => null);
      const j = r ? await r.json().catch(() => ({})) : {};
      if (j.ok) {
        setReadIds((prev) => new Set(prev).add(n.id));
      }
    }
  }

  async function remove(n: NotificationRow) {
    setDeletingId(n.id);
    const r = await fetch(`/api/notifications/${n.id}/delete`, { method: 'POST' }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    setDeletingId('');
    if (j.ok) {
      setRows((prev) => prev.filter((x) => x.id !== n.id));
      if (openId === n.id) setOpenId('');
    }
  }

  function linkLabel(n: NotificationRow): string {
    switch (n.kind) {
      case 'welcome':
        return t('ntLinkInstructions');
      case 'merit_badge':
        return t('rkSeeRanking');
      case 'release':
        return t('ntLinkHub');
      case 'forum_reply':
        return t('ntLinkDiscussion');
      default:
        return n.url.endsWith('/queue') ? t('ntLinkQueue') : t('ntLinkDiscussion');
    }
  }

  function kindIcon(n: NotificationRow) {
    const cls = `mt-0.5 h-4 w-4 shrink-0 ${isRead(n) ? 'text-[#94a3b8]' : 'text-[#f59e0b]'}`;
    switch (n.kind) {
      case 'merit_badge':
        return <Trophy className={cls} />;
      case 'forum_reply':
        return <MessageCircle className={cls} />;
      case 'release':
        return <Megaphone className={cls} />;
      case 'welcome':
        return <Mail className={cls} />;
      default:
        return <Bell className={cls} />;
    }
  }

  function kindLine(n: NotificationRow): string {
    switch (n.kind) {
      case 'merit_badge':
        return `${n.aircraftLabel} · ${t('rkNotifKind')} · ${n.dateLabel}`;
      case 'forum_reply':
        return `${n.aircraftLabel} · ${t('ntForumKind')} · ${n.dateLabel}`;
      case 'release':
        return `${n.aircraftLabel} · ${t('ntReleaseKind')} · ${n.dateLabel}`;
      case 'welcome':
        return `${n.aircraftLabel} · ${t('ntWelcomeKind')} · ${n.dateLabel}`;
      default:
        return `${n.aircraftLabel} · ${t('ntWaitingValidation')} · ${n.dateLabel}`;
    }
  }

  if (rows.length === 0) {
    return (
      <div className="rounded-[30px] border border-[#d7dee8] bg-white px-6 py-6 text-sm text-[#64748b] shadow-sm">
        {t('ntEmpty')}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {rows.map((n) => {
        const open = openId === n.id;
        const read = isRead(n);
        return (
          <div
            key={n.id}
            className={`rounded-[24px] border px-5 py-4 shadow-sm transition ${
              read
                ? 'border-[#d7dee8] bg-white'
                : 'border-[#f59e0b] bg-[#fffbeb]'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(n)}
              aria-expanded={open}
              className="block w-full text-left"
            >
              <span className="flex items-start gap-3">
                {kindIcon(n)}
                <span className="min-w-0">
                  <span
                    className={`block text-sm ${
                      open ? '' : 'truncate '
                    }${read ? 'font-medium text-[#334155]' : 'font-bold text-[#0d213f]'}`}
                  >
                    {n.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#64748b]">{kindLine(n)}</span>
                </span>
                {!read && <span className="ml-auto mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#f59e0b]" />}
              </span>
            </button>
            {open && (
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#e2e8f0] pt-3">
                <Link
                  href={n.url}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0d213f] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#16305c]"
                >
                  {linkLabel(n)}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => remove(n)}
                  disabled={deletingId === n.id}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] px-3.5 py-2 text-xs font-semibold text-[#b91c1c] transition hover:bg-[#fef2f2] disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t('ntDelete')}
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
