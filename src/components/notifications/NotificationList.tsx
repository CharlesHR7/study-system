'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Bell, ClipboardCheck, Mail, Megaphone, MessageCircle, Scale, Trash2, Trophy } from 'lucide-react';

import { useLang, type DictKey } from '@/lib/i18n';
import { forumBoardBySlug } from '@/lib/forum/constants';
import { MERIT_WORLD_NAME_KEYS } from '@/lib/merit';
import { COURSE_TIER_NAME_KEYS, courseMedalCourse } from '@/lib/courseMedals';
import type { NotificationParams } from '@/lib/notifications';

export type NotificationRow = {
  id: string;
  kind?: string;
  title: string;
  params?: NotificationParams | null;
  url: string;
  aircraftLabel: string;
  /** ISO da criação — a data formata-se AQUI, no idioma de quem lê
   *  (QA logado, 21/dez/2026: a página do servidor formatava com
   *  'en-CA' fixo e a caixa mostrava datas ISO em qualquer língua). */
  dateIso: string;
  read: boolean;
};

const DATE_LOCALES: Record<string, string> = {
  en: 'en-US',
  pt: 'pt-BR',
  es: 'es',
  fr: 'fr-CA',
};

/** Humaniza títulos-snapshot cujo primeiro segmento é um slug interno
 *  ("Public-pages-signed-in-header — …" → "Public pages signed in
 *  header — …"). Réplica local de humanizeSlugSegment (lib/notifications
 *  é server-only e este componente é cliente). */
function humanizeTitle(title: string): string {
  const sep = title.indexOf(' — ');
  const head = sep >= 0 ? title.slice(0, sep) : title;
  const s = head.trim();
  if (!/^[a-z0-9]+(-[a-z0-9]+){2,}$/.test(s)) return title;
  const words = s.replace(/-/g, ' ');
  const human = words.charAt(0).toUpperCase() + words.slice(1);
  return sep >= 0 ? human + title.slice(sep) : human;
}

const MERIT_PHRASE_KEY: Record<'exam' | 'question' | 'exam_result', DictKey> = {
  exam: 'ntMeritPhraseExam',
  question: 'ntMeritPhraseQuestion',
  exam_result: 'ntMeritPhraseExamResult',
};

// Lista da caixa de correspondência. Desde 3/dez/2026 (dono, ao usar):
// tocar numa mensagem ABRE a leitura no lugar — texto completo, marca
// como lida — e o destino é um LINK no fim da mensagem aberta, nunca
// um redireccionamento ao toque. Mensagem aberta ganha também a acção
// de excluir (exclusão suave no servidor: a linha fica, some da lista).
// E as mensagens geradas por modelo (boas-vindas, mérito) são aqui
// renderizadas no idioma de quem lê (displayTitle) — o snapshot só
// aparece nas linhas sem params e nos textos livres de humanos.
export function NotificationList({ items }: { items: NotificationRow[] }) {
  const { t, lang } = useLang();

  const fmtDate = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat(DATE_LOCALES[lang] ?? 'en-US', {
      dateStyle: 'medium',
    }).format(d);
  };
  const [rows, setRows] = React.useState<NotificationRow[]>(items);
  const [openId, setOpenId] = React.useState('');
  const [readIds, setReadIds] = React.useState<ReadonlySet<string>>(new Set());
  const [deletingId, setDeletingId] = React.useState('');

  const isRead = (n: NotificationRow) => n.read || readIds.has(n.id);

  // Texto da mensagem: as geradas por MODELO (params presentes) são
  // renderizadas AQUI, no idioma de quem lê (decisão do dono,
  // 3/dez/2026); as restantes — textos livres de humanos e TODAS as
  // linhas antigas sem params — mostram o snapshot guardado, tal e
  // qual. Modelo desconhecido ou mundo sem nome no dicionário → cai
  // no snapshot, nunca inventa.
  function displayTitle(n: NotificationRow): string {
    const p = n.params;
    if (!p) return n.title;
    if (p.tpl === 'welcome') return t('ntWelcomeBody');
    if (p.tpl === 'merit') {
      const worldKey = MERIT_WORLD_NAME_KEYS[p.world];
      if (!worldKey) return n.title;
      const world = t(worldKey);
      let s = t(p.first ? 'ntMeritFirst' : 'ntMeritNew')
        .replace('{world}', world)
        .replace('{phrase}', t(MERIT_PHRASE_KEY[p.mk]));
      if (p.pos) {
        s +=
          ' ' +
          t('ntMeritPosition')
            .replace('{position}', String(p.pos))
            .replace('{world}', world);
      }
      return s;
    }
    if (p.tpl === 'course_medal') {
      // Medalhas de Curso (K-17): moldura da casa no idioma do leitor;
      // curso fora do registro → cai no snapshot, nunca inventa.
      const reg = courseMedalCourse(p.course);
      if (!reg) return n.title;
      const course = t(reg.nameKey);
      let s = t(p.first ? 'ntCourseMedalFirst' : 'ntCourseMedalNew')
        .replace('{course}', course)
        .replace('{tier}', t(COURSE_TIER_NAME_KEYS[p.tier]));
      if (p.pos) {
        s +=
          ' ' +
          t('ntCourseMedalPosition')
            .replace('{position}', String(p.pos))
            .replace('{course}', course);
      }
      return s;
    }
    if (p.tpl === 'forum_new') {
      // Moldura da casa no idioma do leitor; o título do tópico é
      // texto do autor e entra tal e qual. Quadro desconhecido → cai
      // no snapshot, nunca inventa.
      const board = forumBoardBySlug(p.board);
      if (!board) return n.title;
      return t('ntForumModNew')
        .replace('{board}', t(board.nameKey))
        .replace('{title}', p.title);
    }
    if (p.tpl === 'feedback_handled') {
      // Moldura da casa no idioma de quem reportou; a resolução é
      // texto de quem tratou e entra tal e qual, nunca traduzida.
      let s = t('ntFeedbackHandled');
      if (p.questionId) {
        s += ' ' + t('ntFeedbackQuestion').replace('{questionId}', p.questionId);
      }
      if (p.resolution) {
        s += ' ' + t('ntFeedbackResolution').replace('{resolution}', p.resolution);
      }
      return s;
    }
    if (p.tpl === 'support_reply') {
      // Resposta do dono num caso de suporte (22/dez/2026): moldura
      // na língua do cliente + a resposta tal e qual, nunca traduzida.
      return t('ntSupportReply').replace('{ref}', p.ref) + ' ' + p.body;
    }
    // Disputas bancárias: moldura da casa no idioma do leitor, sem
    // nenhum texto livre — os três corpos são os textos aprovados no
    // desenho da política (ntDispute*Body).
    if (p.tpl === 'dispute_opened') return t('ntDisputeOpenedBody');
    if (p.tpl === 'dispute_won') return t('ntDisputeWonBody');
    if (p.tpl === 'dispute_lost') return t('ntDisputeLostBody');
    return n.title;
  }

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
        // Destino escolhido no disparo (params da nota): o rótulo deriva
        // do destino — Logbook, History, Lobby, Pricing, Instructions e
        // página inicial ganham rótulos próprios; destinos do Hub One e
        // notas antigas, sem destino guardado, mantêm o habitual.
        if (n.url === '/app/logbook' || n.url.startsWith('/app/logbook/')) return t('ntLinkLogbook');
        if (n.url === '/app/history') return t('ntLinkHistory');
        if (n.url === '/app' || n.url === '/app/') return t('ntLinkLobby');
        if (n.url === '/pricing') return t('ntLinkPricing');
        if (n.url === '/instructions') return t('ntLinkInstructions');
        if (n.url === '/' || n.url === '') return t('ntLinkHome');
        return t('ntLinkHub');
      case 'support_reply':
        return t('ntLinkCase');
      case 'forum_reply':
        return t('ntLinkDiscussion');
      case 'forum_new_topic':
        return t('ntLinkDiscussion');
      case 'dispute_opened':
        return t('ntLinkLobby');
      case 'dispute_won':
        return t('ntLinkLobby');
      case 'dispute_lost':
        return t('ntLinkPricing');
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
      case 'forum_new_topic':
        return <MessageCircle className={cls} />;
      case 'feedback_handled':
        return <ClipboardCheck className={cls} />;
      case 'support_reply':
        return <Mail className={cls} />;
      case 'dispute_opened':
        return <Scale className={cls} />;
      case 'dispute_won':
        return <Scale className={cls} />;
      case 'dispute_lost':
        return <Scale className={cls} />;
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
        return `${n.aircraftLabel} · ${t('rkNotifKind')} · ${fmtDate(n.dateIso)}`;
      case 'forum_reply':
        return `${n.aircraftLabel} · ${t('ntForumKind')} · ${fmtDate(n.dateIso)}`;
      case 'forum_new_topic':
        return `${n.aircraftLabel} · ${t('ntForumModKind')} · ${fmtDate(n.dateIso)}`;
      case 'feedback_handled':
        return `${n.aircraftLabel} · ${t('ntFeedbackKind')} · ${fmtDate(n.dateIso)}`;
      case 'support_reply':
        return `${n.aircraftLabel} · ${t('ntSupportKind')} · ${fmtDate(n.dateIso)}`;
      case 'dispute_opened':
        return `${n.aircraftLabel} · ${t('ntDisputeKind')} · ${fmtDate(n.dateIso)}`;
      case 'dispute_won':
        return `${n.aircraftLabel} · ${t('ntDisputeKind')} · ${fmtDate(n.dateIso)}`;
      case 'dispute_lost':
        return `${n.aircraftLabel} · ${t('ntDisputeKind')} · ${fmtDate(n.dateIso)}`;
      case 'release':
        return `${n.aircraftLabel} · ${t('ntReleaseKind')} · ${fmtDate(n.dateIso)}`;
      case 'welcome':
        return `${n.aircraftLabel} · ${t('ntWelcomeKind')} · ${fmtDate(n.dateIso)}`;
      default:
        return `${n.aircraftLabel} · ${t('ntWaitingValidation')} · ${fmtDate(n.dateIso)}`;
    }
  }

  if (rows.length === 0) {
    return (
      <div className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] px-6 py-6 text-sm text-[#64748b]">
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
            className={`rounded-[20px] border px-5 py-4 shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition ${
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
                    }${read ? 'font-medium text-[#334155]' : 'font-bold text-[#0b1e3a]'}`}
                  >
                    {humanizeTitle(displayTitle(n))}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#64748b]">{kindLine(n)}</span>
                </span>
                {!read && <span className="ml-auto mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#f59e0b]" />}
              </span>
            </button>
            {open && (
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#e2e8f0] pt-3">
                {/* Report tratado não tem destino: a mensagem É a
                    resposta. Os outros kinds mantêm o link no fim. */}
                {n.kind !== 'feedback_handled' && (
                  <Link
                    href={n.url}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0b1e3a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#16305c]"
                  >
                    {linkLabel(n)}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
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
