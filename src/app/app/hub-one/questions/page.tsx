import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, BadgeCheck, MessageCircleQuestion } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { getForumUmbrella } from '@/lib/forum/server';
import { isUnansweredLate } from '@/lib/rooms/core';
import { Plural, T } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

/**
 * Área 2 do Hub One — Dúvidas e Respostas (página própria desde a
 * decisão do dono de 5/dez/2026 ~21:23: a home do Hub One mostra três
 * cartões de entrada, um por área, e cada área abre em profundidade
 * na sua página). O conteúdo é o que vivia empilhado na home: sem
 * resposta primeiro (mais antigas primeiro, marca de atraso >24h) e
 * perguntas recentes — os carimbos são Sem resposta / Respondida /
 * Resposta aceite, NUNCA "solução" (disciplina de vocabulário do 06).
 * A lista completa vive no fórum (/app/forum), intacto.
 */
export default async function HubQuestionsPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const forumUmbrella = await getForumUmbrella();

  return (
    <div className="space-y-6">
      <div>
        <Link href={ROUTES.hubOne} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="rmBackToHub" />
          </Link>
      </div>

      <div className="space-y-2">
        <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
          <T k="huChipQA" />
        </h1>
        <p className="text-sm text-[#334155] max-w-2xl">
          <T k="huCardQADesc" />
        </p>
      </div>

      {forumUmbrella.unanswered.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            <T k="huUnansweredFirst" />
          </h2>
          {forumUmbrella.unanswered.map((topic) => {
            const late = isUnansweredLate(topic.createdAt, new Date());
            return (
              <Link
                key={topic.id}
                href={`/app/forum/topic/${topic.id}`}
                className="block rounded-[20px] border border-[#f59e0b] bg-[#fffbeb] shadow-[0_8px_28px_rgba(13,33,63,0.05)] px-4 py-3 hover:bg-[#fef3c7]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="gap-1 bg-[#fef3c7] text-[#92400e] border border-[#f59e0b]" variant="secondary">
                    <MessageCircleQuestion className="h-3 w-3" /> <T k="huStampUnanswered" />
                  </Badge>
                  <span className="text-sm font-semibold text-[#0b1e3a]">{topic.title}</span>
                  {late && (
                    <span className="rounded-full bg-[#b91c1c] px-2 py-0.5 text-[11px] font-bold text-white">
                      <T k="huLateMark" />
                    </span>
                  )}
                </div>
                <div className="mt-1 text-xs text-[#64748b]">
                  {topic.authorName} · {topic.createdAt.toLocaleDateString('en-CA')}
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {forumUmbrella.recent.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            <T k="huRecentQuestions" />
          </h2>
          {forumUmbrella.recent.map((topic) => (
            <Link
              key={topic.id}
              href={`/app/forum/topic/${topic.id}`}
              className="block rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] px-4 py-3 hover:bg-[#f7f8fa]"
            >
              <div className="flex flex-wrap items-center gap-2">
                {topic.hasAccepted ? (
                  <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
                    <BadgeCheck className="h-3 w-3" /> <T k="huStampAccepted" />
                  </Badge>
                ) : topic.replyCount > 0 ? (
                  <Badge className="gap-1 bg-[#f7f8fa] text-[#0b1e3a] border border-[#d7dee8]" variant="secondary">
                    <T k="huStampAnswered" />
                  </Badge>
                ) : (
                  <Badge className="gap-1 bg-[#fef3c7] text-[#92400e] border border-[#f59e0b]" variant="secondary">
                    <T k="huStampUnanswered" />
                  </Badge>
                )}
                <span className="text-sm font-semibold text-[#0b1e3a]">{topic.title}</span>
              </div>
              <div className="mt-1 text-xs text-[#64748b]">
                {topic.authorName} ·{' '}
                <Plural count={topic.replyCount} one="rmReplies1" many="rmRepliesN" />
              </div>
            </Link>
          ))}
        </div>
      )}

      <div>
        <Link href={ROUTES.forum} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <T k="huSeeForum" />
          </Link>
      </div>
    </div>
  );
}
