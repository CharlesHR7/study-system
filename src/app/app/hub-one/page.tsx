import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Users, Plane, BadgeCheck, Coins, ShieldCheck, PenLine, ArrowLeft, DoorOpen, MessageCircleQuestion } from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser, hubDisplayName, hubPinDescriptors } from '@/lib/hub/server';
import { getValidationQueue, hasQueueRights } from '@/lib/hub/queue';
import { getForumUmbrella, getOpenForumFlags } from '@/lib/forum/server';
import { getOpenRoomFlags, listCommunityRooms } from '@/lib/rooms/server';
import { Plural, T } from '@/lib/i18n';
import { getHubAircraftLabels, getHubAircraftList } from '@/lib/hub/aircraft';
import HubDisclaimer from '@/components/hub/HubDisclaimer';
import { LevelPins } from '@/components/hub/LevelPin';
import {
  ModerationQueue,
  type AppointedModerator,
  type QueueFlag,
  type QueueForumFlag,
  type QueueProposal,
  type QueueRoomFlag,
} from '@/components/hub/ModerationQueue';
import { ROUTES } from '@/lib/routes';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export const dynamic = 'force-dynamic';

/**
 * Home do Hub One — a porta da comunidade. Desde a decisão do dono
 * de 5/dez/2026 ~21:23, o interior NÃO é uma página longa com as
 * áreas empilhadas: são TRÊS CARTÕES DE ENTRADA, um por área, no
 * mesmo jeito dos cartões das licenças no Lobby — o aluno escolhe o
 * que quer ver e entra mais a fundo na página da área:
 *   Hub (Casos e Soluções) → /app/hub-one/cases
 *   Dúvidas e Respostas    → /app/hub-one/questions
 *   Comunidades            → /app/hub-one/rooms
 * Os cartões carregam os contadores vivos da casa. As âncoras
 * antigas (#hub-cases/#hub-qa/#hub-rooms) vivem nos cartões, para
 * links guardados continuarem a aterrar na área certa.
 */
export default async function HubOneIndexPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const profile = await getHubProfile(user);
  // Fila de validação do especialista/moderador: o trabalho esperando
  // ELE — impossível de perder (Charles: "fiquei meio perdido").
  const validationPending = hasQueueRights(profile)
    ? (await getValidationQueue(user, profile)).length
    : 0;
  const [aircraftList, aircraftLabels] = await Promise.all([
    getHubAircraftList(),
    getHubAircraftLabels(),
  ]);
  const aircraftNames: Record<string, string> = {};
  for (const a of aircraftList) aircraftNames[a.slug] = a.name;

  // Contadores dos três cartões + faixa de actividade.
  const weekStart = (() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // segunda-feira
    return d;
  })();
  const [forumUmbrella, communityRooms, totalCases, validatedThisWeek] = await Promise.all([
    getForumUmbrella(),
    listCommunityRooms(),
    prisma.hubPost.count().catch(() => 0),
    prisma.hubValidation
      .count({ where: { annulledAt: null, createdAt: { gte: weekStart } } })
      .catch(() => 0),
  ]);

  // Fila de moderação (só moderadores): sinalizações abertas, propostas
  // de fusão pendentes e moderadores nomeados. try/catch: as tabelas
  // podem não existir ainda (SQL de produção pendente) — a página segue.
  let queue: {
    flags: QueueFlag[];
    forumFlags: QueueForumFlag[];
    roomFlags: QueueRoomFlag[];
    proposals: QueueProposal[];
    moderators: AppointedModerator[];
    canAppoint: boolean;
  } | null = null;
  if (profile.isModerator) {
    try {
      const [flagRows, proposalRows, modRows] = await Promise.all([
        prisma.hubModerationFlag.findMany({
          where: { status: 'open' },
          orderBy: { createdAt: 'asc' },
          take: 20,
          include: {
            post: { select: { id: true, title: true } },
            reporter: { select: { email: true, username: true } },
          },
        }),
        prisma.hubAircraftMergeProposal.findMany({
          where: { status: 'pending' },
          orderBy: { createdAt: 'asc' },
          take: 20,
          include: { proposer: { select: { email: true, username: true } } },
        }),
        prisma.hubModerator.findMany({
          where: { revokedAt: null },
          orderBy: { appointedAt: 'asc' },
          include: {
            user: { select: { email: true } },
            appointedByUser: { select: { email: true, username: true } },
          },
        }),
      ]);
      const forumFlags: QueueForumFlag[] = (await getOpenForumFlags()).map((f) => ({
        id: f.id,
        reason: f.reason,
        createdAtLabel: f.createdAt.toLocaleDateString('en-CA'),
        topicId: f.topicId ?? '',
        topicTitle: f.topicTitle,
        reporterName: f.reporterName,
        isReply: f.isReply,
      }));
      // Denúncias de salas de membros: a fila é da casa (pacote §1.5).
      const roomFlags: QueueRoomFlag[] = (await getOpenRoomFlags()).map((f) => ({
        id: f.id,
        reason: f.reason,
        createdAtLabel: f.createdAt.toLocaleDateString('en-CA'),
        roomSlug: f.roomSlug,
        roomName: f.roomName,
        isRoomReport: f.isRoomReport,
        postTitle: f.postTitle,
        reporterName: f.reporterName,
      }));
      queue = {
        flags: flagRows.map((f) => ({
          id: f.id,
          reason: f.reason,
          createdAtLabel: f.createdAt.toLocaleDateString('en-CA'),
          postId: f.post.id,
          postTitle: f.post.title,
          reporterName: hubDisplayName(f.reporter),
        })),
        forumFlags,
        roomFlags,
        proposals: proposalRows.map((p) => ({
          id: p.id,
          sourceName: aircraftNames[p.sourceSlug] ?? p.sourceSlug,
          targetName: aircraftNames[p.targetSlug] ?? p.targetSlug,
          proposerName: hubDisplayName(p.proposer),
          note: p.note,
        })),
        moderators: modRows.map((m) => ({
          id: m.id,
          email: m.user.email,
          appointedByName: hubDisplayName(m.appointedByUser),
          appointedAtLabel: m.appointedAt.toLocaleDateString('en-CA'),
          canRevoke: profile.isAdmin || m.appointedBy === user.id,
        })),
        canAppoint: profile.isFoundingModerator,
      };
    } catch {
      queue = null;
    }
  }

  return (
    <div className="space-y-6">
      {/* Voltar para o Lobby — o MESMO padrão das páginas editoriais
          (News/History/Library): um link só, acima do cabeçalho. */}
      <div>
        <Link
          href={ROUTES.appHome}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" /> <T k="libBack" />
        </Link>
      </div>

      {/* Header — faixa navy de abertura do padrão da casa */}
      <section className="overflow-hidden rounded-[24px] bg-[#0b1e3a] text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)]">
        <div className="space-y-2 p-6 md:p-8">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
            <Users className="h-3.5 w-3.5" />
            <span>
              <T k="hbCommunityTitle" />
            </span>
          </div>
          <h1 className="font-display text-3xl font-black tracking-tight md:text-4xl">
            <T k="hbH1" />
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-200">
            <T k="hbIntroA" />{' '}
            <strong>
              <T k="hbLevelBeginner" />
            </strong>
            <T k="hbIntroB" />{' '}
            <Link
              href="/app/hub-one/como-funciona"
              className="font-semibold text-amber-400 underline underline-offset-2"
            >
              <T k="hbHowItWorks" />
            </Link>
          </p>
        {/* Guarda-chuva (direcção A, dono 4/dez): o subtítulo nomeia
            as três áreas e a linha de promessa diz o que a casa é —
            existência das áreas no primeiro ecrã, sem scroll. */}
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-slate-300">
            <T k="huAreasLine" />
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-200">
            <T k="huPromise" />
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <HubDisclaimer />

      {/* Faixa de actividade em CONTADORES — transversal em números,
          nunca em lista (desenho aprovado): perguntas sem resposta ·
          validados da semana · fila de validação de quem tem direitos. */}
      <div className="flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-white px-3 py-1.5 text-xs font-semibold text-[#0b1e3a] shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <MessageCircleQuestion className="h-3.5 w-3.5 text-[#d97706]" />
          <Plural
            count={forumUmbrella.unansweredCount}
            one="huCountUnanswered1"
            many="huCountUnansweredN"
          />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#bbf7d0] bg-[#dcfce7] px-3 py-1.5 text-xs font-semibold text-[#15803d]">
          <BadgeCheck className="h-3.5 w-3.5" />
          <Plural
            count={validatedThisWeek}
            one="huCountValidatedWeek1"
            many="huCountValidatedWeekN"
          />
        </span>
        {hasQueueRights(profile) && (
          <Link
            href={ROUTES.hubQueue}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1.5 text-xs font-semibold text-[#92400e]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {validationPending}{' '}
            <T k={validationPending === 1 ? 'hbQueueWaiting1' : 'hbQueueWaitingN'} />
          </Link>
        )}
      </div>

      {/* My Hub profile */}
      <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardHeader className="pb-2">
          <CardTitle className="flex flex-wrap items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
            <ShieldCheck className="h-5 w-5" />
            <T k="hbMyProfile" /> — {hubDisplayName(user)}
            <LevelPins pins={hubPinDescriptors(profile, { labels: aircraftLabels })} />
          </CardTitle>
          <CardDescription className="text-xs text-[#334155]">
            <T k="hbLevelsNote" />
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0 text-sm text-[#334155]">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
              <BadgeCheck className="h-3 w-3" />{' '}
              <Plural count={profile.validatedTotal} one="hbValidatedOne" many="hbValidatedMany" />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
              <PenLine className="h-3 w-3" />{' '}
              <Plural count={profile.postsCount} one="hbPostOne" many="hbPostMany" />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs text-[#92400e]">
              <Coins className="h-3 w-3" />{' '}
              <Plural count={profile.pointsBalance} one="hbPointOne" many="hbPointMany" /> · C$
              {(profile.couponCreditCents / 100).toFixed(2)} <T k="hbCouponCredit" />
            </span>
            {profile.specialistAircraft.map((slug) => (
              <span
                key={slug}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#bbf7d0] bg-[#dcfce7] px-3 py-1 text-xs text-[#15803d]"
              >
                <Plane className="h-3 w-3" /> <T k="hbSpecialist" /> —{' '}
                {aircraftNames[slug] ?? slug}
              </span>
            ))}
          </div>
          {profile.couponIssuedCents > 0 && (
            <p className="mt-2 text-xs text-[#64748b]">
              <T k="hbCouponsIssued" /> C${(profile.couponIssuedCents / 100).toFixed(2)}.
            </p>
          )}
          {profile.isAdmin && (
            <p className="mt-3 text-xs">
              <Link href="/app/admin/hub" className="font-semibold text-[#b45309] underline">
                <T k="hbAdminLog" />
              </Link>
            </p>
          )}
        </CardContent>
      </Card>

      {/* Fila de validação — o trabalho esperando o especialista/moderador */}
      {hasQueueRights(profile) && (
        <Link href={ROUTES.hubQueue} className="block transition hover:-translate-y-0.5">
          <div
            className={`flex items-center justify-between gap-3 rounded-[20px] border p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] ${
              validationPending > 0
                ? 'border-[#f59e0b] bg-[#fef3c7]'
                : 'border-[#d7dee8] bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <ShieldCheck
                className={`h-6 w-6 ${validationPending > 0 ? 'text-[#d97706]' : 'text-[#15803d]'}`}
              />
              <div>
                <div className="font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
                  <T k="hbQueueTitle" />
                </div>
                <div className="text-sm text-[#64748b]">
                  {validationPending > 0 ? (
                    <>
                      {validationPending}{' '}
                      <T k={validationPending === 1 ? 'hbQueueWaiting1' : 'hbQueueWaitingN'} />
                    </>
                  ) : (
                    <T k="hbQueueEmpty" />
                  )}
                </div>
              </div>
            </div>
            {validationPending > 0 && (
              <span className="rounded-full bg-amber-500 px-3 py-1 font-display text-sm font-extrabold text-[#0b1e3a]">
                {validationPending}
              </span>
            )}
          </div>
        </Link>
      )}

      {/* Fila de moderação — só moderadores */}
      {queue && (
        <ModerationQueue
          flags={queue.flags}
          forumFlags={queue.forumFlags}
          roomFlags={queue.roomFlags}
          proposals={queue.proposals}
          moderators={queue.moderators}
          canAppoint={queue.canAppoint}
        />
      )}

      {/* ═══ OS TRÊS CARTÕES DE ENTRADA — um por área (decisão do
          dono, 5/dez/2026 ~21:23). Cada cartão abre a área em
          profundidade na sua página; as listagens vivem lá dentro,
          nunca empilhadas aqui. ═══ */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Cartão 1 — Hub (Casos e Soluções) */}
        <Link id="hub-cases" href={ROUTES.hubCases} className="block scroll-mt-32">
          <Card className="h-full rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition-all hover:bg-[#f7f8fa] hover:shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
                <span className="h-9 w-9 flex items-center justify-center rounded-[10px] bg-[#0b1e3a]">
                  <Plane className="h-5 w-5 text-white" />
                </span>
                <T k="huCardHubName" />
              </CardTitle>
              <CardDescription className="text-xs text-[#64748b]">
                <T k="huChipCases" />
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm leading-relaxed text-[#334155]">
                <T k="huCardHubDesc" />
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#334155]">
                <span className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-2.5 py-1">
                  <Plural count={totalCases} one="hbPostOne" many="hbPostMany" />
                </span>
                <span className="rounded-full border border-[#bbf7d0] bg-[#dcfce7] px-2.5 py-1 text-[#15803d]">
                  <Plural
                    count={validatedThisWeek}
                    one="huCountValidatedWeek1"
                    many="huCountValidatedWeekN"
                  />
                </span>
              </div>
              <p className="mt-3 text-xs font-semibold text-[#b45309]">
                <T k="huCardEnter" /> →
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Cartão 2 — Dúvidas e Respostas */}
        <Link id="hub-qa" href={ROUTES.hubQuestions} className="block scroll-mt-32">
          <Card className="h-full rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition-all hover:bg-[#f7f8fa] hover:shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
                <span className="h-9 w-9 flex items-center justify-center rounded-[10px] bg-[#0b1e3a]">
                  <MessageCircleQuestion className="h-5 w-5 text-white" />
                </span>
                <T k="huCardQAName" />
              </CardTitle>
              <CardDescription className="text-xs text-[#64748b]">
                <T k="huChipQA" />
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm leading-relaxed text-[#334155]">
                <T k="huCardQADesc" />
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#334155]">
                <span className="rounded-full border border-[#f59e0b] bg-[#fef3c7] px-2.5 py-1 text-[#92400e]">
                  <Plural
                    count={forumUmbrella.unansweredCount}
                    one="huCountUnanswered1"
                    many="huCountUnansweredN"
                  />
                </span>
              </div>
              <p className="mt-3 text-xs font-semibold text-[#b45309]">
                <T k="huCardEnter" /> →
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Cartão 3 — Comunidades (Salas da Comunidade) */}
        <Link id="hub-rooms" href={ROUTES.hubRooms} className="block scroll-mt-32">
          <Card className="h-full rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition-all hover:bg-[#f7f8fa] hover:shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
                <span className="h-9 w-9 flex items-center justify-center rounded-[10px] bg-[#0b1e3a]">
                  <DoorOpen className="h-5 w-5 text-white" />
                </span>
                <T k="huCardRoomsName" />
              </CardTitle>
              <CardDescription className="text-xs text-[#64748b]">
                <T k="huChipRooms" />
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm leading-relaxed text-[#334155]">
                <T k="huCardRoomsDesc" />
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#334155]">
                <span className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-2.5 py-1">
                  <Plural
                    count={communityRooms.length}
                    one="huCardRoomsCount1"
                    many="huCardRoomsCountN"
                  />
                </span>
              </div>
              <p className="mt-3 text-xs font-semibold text-[#b45309]">
                <T k="huCardEnter" /> →
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Rodapé do guarda-chuva: como funciona + nota permanente de
          vocabulário (a diferença dos dois carimbos, sempre visível). */}
      <footer className="space-y-2 border-t border-[#d7dee8] pt-4">
        <p className="text-sm text-[#334155]">
          <Link
            href="/app/hub-one/como-funciona"
            className="font-semibold text-[#b45309] underline underline-offset-2"
          >
            <T k="hbHowItWorks" />
          </Link>
        </p>
        <p className="text-xs leading-relaxed text-[#64748b]">
          <T k="huVocabNote" />
        </p>
      </footer>
    </div>
  );
}
