import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, ShieldAlert, ShieldCheck } from 'lucide-react';

import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { canModerateRoomContent, canPostInRoom, canViewRoom } from '@/lib/rooms/core';
import {
  getRoomActor,
  getRoomBySlug,
  getRoomModerators,
  listRoomPosts,
  listRoomReplies,
} from '@/lib/rooms/server';
import { Plural, T } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import {
  RoomDeleteButton,
  RoomEditForm,
  RoomFlagControl,
  RoomHouseControls,
  RoomModeratorsPanel,
  RoomPostForm,
  RoomReplyForm,
} from '@/components/rooms/RoomControls';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

/**
 * A sala de membro (Etapa B, Fase 1). Nasce com a carta visível
 * dentro dela (pacote §3): etiqueta permanente de sala de membro,
 * banner "não é moderada pela casa", zero pontos/zero selo, aviso de
 * não-consultoria, regras da casa por cima, dono e substitutos
 * nomeados. A conversa é simples (tópicos + respostas) e NUNCA toca
 * no ledger de pontos nem nas validações do Hub.
 */
export default async function MemberRoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  const { slug } = await params;

  const room = await getRoomBySlug(slug);
  if (!room) notFound();

  const profile = await getHubProfile(user);
  const actor = await getRoomActor(user, profile, room);

  if (!canViewRoom(actor, room)) {
    return (
      <div className="space-y-6">
        <div>
          <Link href={ROUTES.hubRooms} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
              <ArrowLeft className="h-4 w-4" /> <T k="rmBackToRooms" />
            </Link>
        </div>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a]">{room.name}</h1>
        <p className="text-sm text-[#334155]">
          <T k="rmInviteOnly" />
        </p>
      </div>
    );
  }

  const [moderators, posts] = await Promise.all([
    getRoomModerators(room.id),
    listRoomPosts(room.id),
  ]);
  const repliesByPost = new Map<string, Awaited<ReturnType<typeof listRoomReplies>>>();
  await Promise.all(
    posts.map(async (p) => {
      repliesByPost.set(p.id, await listRoomReplies(p.id));
    }),
  );

  const canPost = canPostInRoom(actor, room);
  const canModerate = canModerateRoomContent(actor);
  const canManage = actor.isHouse || actor.isRoomOwner;
  const fmtDate = (d: Date) => d.toLocaleDateString('en-CA');

  return (
    <div className="space-y-6">
      <div>
        <Link href={ROUTES.hubRooms} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="rmBackToRooms" />
          </Link>
      </div>

      {/* Etiqueta permanente + banner de suporte (pacote §1/§3) */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs font-semibold text-[#92400e]">
          <ShieldAlert className="h-3 w-3" />
          <T k="rmMemberLabel" />
        </div>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">{room.name}</h1>
        <p className="text-xs font-medium text-[#64748b]">
          <T k="rmNotModeratedBanner" />
        </p>
        {room.status === 'suspended' && (
          <p className="rounded-[20px] border border-[#fecaca] bg-[#fee2e2] px-4 py-3 text-sm font-semibold text-[#991b1b]">
            <T k="rmSuspendedBanner" />
          </p>
        )}
        {room.status === 'archived' && (
          <p className="rounded-[20px] border border-[#d7dee8] bg-[#f1f5f9] px-4 py-3 text-sm font-semibold text-[#334155]">
            <T k="rmArchivedBanner" />
          </p>
        )}
      </div>

      {/* Carta da sala (pacote §3, na íntegra) */}
      <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
            <ShieldCheck className="h-5 w-5" /> <T k="rmCharterTitle" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-[#334155]">
          {room.description && <p>{room.description}</p>}
          <p>
            <T k="rmCharterNoPoints" />
          </p>
          <p>
            <T k="rmCharterNotConsulting" />
          </p>
          <p>
            <T k="rmCharterHouseRules" />
          </p>
          <p className="text-xs text-[#64748b]">
            <T k="rmCharterOwner" />: <strong className="text-[#0b1e3a]">{room.ownerName}</strong>
            {moderators.length > 0 && (
              <>
                {' · '}
                <T k="rmCharterSubstitutes" />:{' '}
                <strong className="text-[#0b1e3a]">
                  {moderators.map((m) => m.name).join(', ')}
                </strong>
              </>
            )}
          </p>
          <div className="pt-1">
            <RoomFlagControl roomId={room.id} labelKey="rmFlagRoom" />
          </div>
        </CardContent>
      </Card>

      {/* Conversa */}
      <div className="space-y-3">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          <T k="rmDiscussions" />
        </h2>
        {posts.length === 0 ? (
          <p className="text-sm text-[#64748b]">
            <T k="rmEmpty" />
          </p>
        ) : (
          <div className="space-y-3">
            {posts.map((post) => {
              const replies = repliesByPost.get(post.id) ?? [];
              return (
                <Card key={post.id} className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
                  <CardContent className="space-y-3 pt-5">
                    <div>
                      <div className="font-display text-sm font-extrabold tracking-tight text-[#0b1e3a]">{post.title}</div>
                      <div className="mt-0.5 text-xs text-[#64748b]">
                        {post.authorName} · {fmtDate(post.createdAt)} ·{' '}
                        <Plural count={post.replyCount} one="rmReplies1" many="rmRepliesN" />
                      </div>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#334155]">
                        {post.body}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-3">
                        <RoomFlagControl roomId={room.id} postId={post.id} labelKey="rmFlagPost" />
                        {canModerate && (
                          <RoomDeleteButton roomId={room.id} postId={post.id} />
                        )}
                      </div>
                    </div>
                    {replies.length > 0 && (
                      <ul className="space-y-2 border-t border-[#eef1f5] pt-3">
                        {replies.map((r) => (
                          <li key={r.id} className="text-sm">
                            <span className="font-semibold text-[#0b1e3a]">{r.authorName}</span>{' '}
                            <span className="text-xs text-[#64748b]">{fmtDate(r.createdAt)}</span>
                            <p className="whitespace-pre-wrap leading-relaxed text-[#334155]">{r.body}</p>
                            {canModerate && (
                              <RoomDeleteButton roomId={room.id} replyId={r.id} />
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                    {canPost && <RoomReplyForm roomId={room.id} postId={post.id} />}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
        {canPost && (
          <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardContent className="pt-5">
              <RoomPostForm roomId={room.id} />
            </CardContent>
          </Card>
        )}
      </div>

      {/* Gestão da sala: dono (co-moderadores + edição) */}
      {canManage && room.status !== 'archived' && (
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="space-y-6 pt-5">
            <RoomModeratorsPanel roomId={room.id} moderators={moderators} />
            <RoomEditForm
              roomId={room.id}
              description={room.description}
              language={room.language}
              visibility={room.visibility}
            />
          </CardContent>
        </Card>
      )}

      {/* Poderes da casa — só admin do site, sempre com registo */}
      {actor.isHouse && (
        <Card className="rounded-[20px] border-[#f59e0b] bg-[#fffbeb] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="pt-5">
            <RoomHouseControls
              roomId={room.id}
              roomName={room.name}
              status={room.status}
              listed={room.listed}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
