import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Users, Plane, BadgeCheck, Coins, ShieldCheck, PenLine, ArrowLeft } from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser, hubDisplayName, hubPinDescriptors } from '@/lib/hub/server';
import { getValidationQueue, hasQueueRights } from '@/lib/hub/queue';
import { getOpenForumFlags } from '@/lib/forum/server';
import { Plural, T } from '@/lib/i18n';
import { hubSeedNoteKey, type HubPinDescriptor } from '@/lib/hub/constants';
import {
  getHubAircraftLabels,
  getHubAircraftList,
} from '@/lib/hub/aircraft';
import HubDisclaimer from '@/components/hub/HubDisclaimer';
import { LevelPins } from '@/components/hub/LevelPin';
import {
  ModerationQueue,
  type AppointedModerator,
  type QueueFlag,
  type QueueForumFlag,
  type QueueProposal,
} from '@/components/hub/ModerationQueue';
import { ROUTES } from '@/lib/routes';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export const dynamic = 'force-dynamic';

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

  const [postCounts, validatedCounts, recentValidated] = await Promise.all([
    prisma.hubPost.groupBy({ by: ['aircraft'], _count: { _all: true } }),
    prisma.hubValidation.groupBy({
      by: ['postId'],
      where: { annulledAt: null },
      _count: { _all: true },
    }),
    prisma.hubValidation.findMany({
      where: { annulledAt: null },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        post: {
          select: {
            id: true,
            title: true,
            aircraft: true,
            authorId: true,
            author: { select: { email: true, username: true } },
          },
        },
      },
    }),
  ]);

  // Pins de nível dos autores das validações recentes (por aeronave do post).
  const recentPinsByAuthor = new Map<string, HubPinDescriptor[]>();
  {
    const distinct = new Map<string, { email: string; username: string | null; aircraft: string }>();
    for (const v of recentValidated) {
      distinct.set(v.post.authorId, {
        email: v.post.author.email,
        username: v.post.author.username,
        aircraft: v.post.aircraft,
      });
    }
    await Promise.all(
      [...distinct.entries()].map(async ([id, u]) => {
        const prof = await getHubProfile({ id, email: u.email, username: u.username });
        recentPinsByAuthor.set(id, hubPinDescriptors(prof, { aircraft: u.aircraft, labels: aircraftLabels }));
      }),
    );
  }

  // Validações por aeronave: resolve os posts validados.
  const validatedPostIds = validatedCounts.map((v) => v.postId);
  const validatedPosts = validatedPostIds.length
    ? await prisma.hubPost.findMany({
        where: { id: { in: validatedPostIds } },
        select: { aircraft: true },
      })
    : [];
  const validatedByAircraft: Record<string, number> = {};
  for (const p of validatedPosts) {
    validatedByAircraft[p.aircraft] = (validatedByAircraft[p.aircraft] ?? 0) + 1;
  }
  const postsByAircraft: Record<string, number> = {};
  for (const c of postCounts) postsByAircraft[c.aircraft] = c._count._all;

  // Fila de moderação (só moderadores): sinalizações abertas, propostas
  // de fusão pendentes e moderadores nomeados. try/catch: as tabelas
  // podem não existir ainda (SQL de produção pendente) — a página segue.
  let queue: {
    flags: QueueFlag[];
    forumFlags: QueueForumFlag[];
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
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> <T k="libBack" />
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
          <Users className="h-3 w-3" />
          <span>
            <T k="hbCommunityTitle" />
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          <T k="hbH1" />
        </h1>
        <p className="text-sm text-[#334155] max-w-2xl">
          <T k="hbIntroA" />{' '}
          <strong>
            <T k="hbLevelBeginner" />
          </strong>
          <T k="hbIntroB" />{' '}
          <Link
            href="/app/hub-one/como-funciona"
            className="font-semibold text-[#1d4ed8] underline underline-offset-2"
          >
            <T k="hbHowItWorks" />
          </Link>
        </p>
      </div>

      {/* Disclaimer */}
      <HubDisclaimer />

      {/* My Hub profile */}
      <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex flex-wrap items-center gap-2 text-base text-[#0d213f]">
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
              <Link href="/app/admin/hub" className="font-semibold text-[#1d4ed8] underline">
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
            className={`flex items-center justify-between gap-3 rounded-[26px] border p-5 shadow-sm ${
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
                <div className="font-display text-base font-extrabold tracking-tight text-[#0d213f]">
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
              <span className="rounded-full bg-[#f59e0b] px-3 py-1 text-sm font-bold text-white">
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
          proposals={queue.proposals}
          moderators={queue.moderators}
          canAppoint={queue.canAppoint}
        />
      )}

      {/* Aircraft shelves */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-[#0d213f] uppercase">
            <T k="hbPickAircraft" />
          </h2>
          <Link
            href="/app/hub-one/new-aircraft"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0d213f] hover:bg-[#f7f8fa]"
          >
            <Plane className="h-3.5 w-3.5" /> <T k="hbOpenAircraft" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {aircraftList.map((a) => {
            const noteKey = hubSeedNoteKey(a.slug);
            return (
            <Link key={a.slug} href={`/app/hub-one/${a.slug}`} className="block">
              <Card className="h-full rounded-[30px] border-[#d7dee8] bg-white shadow-sm transition-all hover:bg-[#f7f8fa] hover:shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-sm text-[#0d213f]">
                    <span className="h-8 w-8 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
                      <Plane className="h-4 w-4 text-white" />
                    </span>
                    {a.name}
                    {!a.official && (
                      <Badge className="border-[#f59e0b] bg-[#fef3c7] text-[#92400e]" variant="outline">
                        <T k="hbCommunitySpace" />
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription className="text-xs text-[#64748b]">
                    {noteKey ? <T k={noteKey} /> : (a.note ?? '')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex gap-2 text-xs text-[#334155]">
                    <span className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-2.5 py-1">
                      <Plural count={postsByAircraft[a.slug] ?? 0} one="hbPostOne" many="hbPostMany" />
                    </span>
                    <span className="rounded-full border border-[#bbf7d0] bg-[#dcfce7] px-2.5 py-1 text-[#15803d]">
                      <Plural
                        count={validatedByAircraft[a.slug] ?? 0}
                        one="hbValidatedOneW"
                        many="hbValidatedManyW"
                      />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
            );
          })}
        </div>
      </div>

      {/* Recently validated */}
      {recentValidated.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold tracking-wide text-[#0d213f] uppercase">
            <T k="hbRecent" />
          </h2>
          <div className="space-y-2">
            {recentValidated.map((v) => (
              <Link
                key={v.id}
                href={`/app/hub-one/${v.post.aircraft}/${v.post.id}`}
                className="block rounded-2xl border border-[#d7dee8] bg-white px-4 py-3 hover:bg-[#f7f8fa]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
                    <BadgeCheck className="h-3 w-3" /> <T k="hbValidatedBadge" />
                  </Badge>
                  <span className="text-sm font-semibold text-[#0d213f]">{v.post.title}</span>
                </div>
                <div className="mt-1 text-xs text-[#64748b]">
                  {aircraftNames[v.post.aircraft] ?? v.post.aircraft} · <T k="hbBy" />{' '}
                  {hubDisplayName(v.post.author)}{' '}
                  <LevelPins pins={recentPinsByAuthor.get(v.post.authorId) ?? []} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
