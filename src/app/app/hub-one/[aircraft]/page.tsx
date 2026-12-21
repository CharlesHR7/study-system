import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, BadgeCheck, CheckCircle2, HelpCircle, MessageSquare, PenLine, ShieldCheck, Wrench } from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser, hubDisplayName, hubPinDescriptors } from '@/lib/hub/server';
import { getValidationQueue } from '@/lib/hub/queue';
import type { HubPinDescriptor } from '@/lib/hub/constants';
import { hubSeedNoteKey } from '@/lib/hub/constants';
import {
  getHubAircraftBySlug,
  getHubAircraftLabels,
  getHubAircraftList,
} from '@/lib/hub/aircraft';
import { Plural, T } from '@/lib/i18n';
import HubDisclaimer from '@/components/hub/HubDisclaimer';
import { LevelPins } from '@/components/hub/LevelPin';
import { ManageSpacePanel, ProposeMergePanel } from '@/components/hub/AircraftSpace';
import { ROUTES } from '@/lib/routes';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

export default async function HubAircraftPage({
  params,
  searchParams,
}: {
  params: Promise<{ aircraft: string }>;
  searchParams: Promise<{ f?: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const { aircraft } = await params;
  const { f } = await searchParams;
  const filter = f === 'questions' || f === 'solutions' ? f : 'all';
  const meta = await getHubAircraftBySlug(aircraft);
  if (!meta) notFound();

  const [allPosts, labels, allSpaces, myProfile] = await Promise.all([
    prisma.hubPost.findMany({
      where: { aircraft },
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        author: { select: { id: true, email: true, username: true } },
        validations: { select: { annulledAt: true } },
        _count: { select: { replies: true, workedMarks: true } },
      },
    }),
    getHubAircraftLabels(),
    getHubAircraftList(),
    getHubProfile(user),
  ]);
  const posts = allPosts.filter((p) =>
    filter === 'all' ? true : filter === 'questions' ? p.kind === 'question' : p.kind === 'solution',
  );
  // Pendências da fila NESTA aeronave pra este usuário (se ele cobre).
  const pendingHere =
    myProfile.isModerator || myProfile.specialistAircraft.includes(aircraft)
      ? (await getValidationQueue(user, myProfile)).filter((i) => i.aircraft === aircraft).length
      : 0;

  // Pins de nível por autor (um perfil por usuário distinto da página),
  // com o especialista avaliado NESTA aeronave.
  const pinsByAuthor = new Map<string, HubPinDescriptor[]>();
  {
    const distinct = new Map<string, { email: string; username: string | null }>();
    for (const p of allPosts) {
      distinct.set(p.authorId, { email: p.author.email, username: p.author.username });
    }
    await Promise.all(
      [...distinct.entries()].map(async ([id, u]) => {
        const prof = await getHubProfile({ id, email: u.email, username: u.username });
        pinsByAuthor.set(id, hubPinDescriptors(prof, { aircraft, labels }));
      }),
    );
  }

  const noteKey = hubSeedNoteKey(aircraft);
  const filterLink = (value: string, key: 'hbFilterAll' | 'hbFilterSolutions' | 'hbFilterQuestions') => (
    <Link
      href={value === 'all' ? `/app/hub-one/${aircraft}` : `/app/hub-one/${aircraft}?f=${value}`}
      className={
        filter === value
          ? 'rounded-full bg-[#0b1e3a] text-white px-3.5 py-1.5 text-xs font-semibold'
          : 'rounded-full border border-[#d7dee8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]'
      }
    >
      <T k={key} />
    </Link>
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link href={ROUTES.hubCases} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="hbBackToCases" />
          </Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="flex flex-wrap items-center gap-2 font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
            {meta.name}
            {!meta.official && (
              <Badge className="border-[#f59e0b] bg-[#fef3c7] text-[#92400e]" variant="outline">
                <T k="hbCommunitySpace" />
              </Badge>
            )}
          </h1>
          <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
            <Link href={`/app/hub-one/${aircraft}/new`}>
              <PenLine className="h-4 w-4 mr-2" /> <T k="hbShareHub" />
            </Link>
          </Button>
        </div>
        <p className="text-sm text-[#334155] max-w-2xl">
          {noteKey ? <T k={noteKey} /> : (meta.note ?? '')}
        </p>
      </div>

      <HubDisclaimer />

      {/* Trabalho esperando ESTE especialista/moderador NESTA aeronave */}
      {pendingHere > 0 && (
        <Link
          href={`${ROUTES.hubQueue}?aircraft=${aircraft}`}
          className="block transition hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between gap-3 rounded-[20px] border border-[#f59e0b] bg-[#fef3c7] p-4 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <span className="flex items-center gap-2 text-sm font-semibold text-[#92400e]">
              <ShieldCheck className="h-5 w-5 text-[#d97706]" />
              {pendingHere} <T k={pendingHere === 1 ? 'hbQueueWaiting1' : 'hbQueueWaitingN'} />
            </span>
            <span className="rounded-full bg-amber-500 px-2.5 py-0.5 font-display text-xs font-extrabold text-[#0b1e3a]">
              {pendingHere}
            </span>
          </div>
        </Link>
      )}

      {myProfile.isModerator && (
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
              <ShieldCheck className="h-5 w-5" />
              <T k="hbManageSpace" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ManageSpacePanel
              slug={meta.slug}
              name={meta.name}
              shortLabel={meta.shortLabel}
              official={meta.official}
              others={allSpaces
                .filter((a) => a.slug !== aircraft)
                .map((a) => ({ slug: a.slug, name: a.name }))}
            />
          </CardContent>
        </Card>
      )}

      {/* Colaborador+ pode propor a fusão de um espaço duplicado; o
          moderador executa pela fila (página inicial do Hub). */}
      {!myProfile.isModerator && myProfile.validatedTotal >= 1 && (
        <ProposeMergePanel
          source={{ slug: meta.slug, name: meta.name }}
          targets={allSpaces
            .filter((a) => a.slug !== aircraft)
            .map((a) => ({ slug: a.slug, name: a.name }))}
        />
      )}

      <div className="flex flex-wrap gap-2">
        {filterLink('all', 'hbFilterAll')}
        {filterLink('solutions', 'hbFilterSolutions')}
        {filterLink('questions', 'hbFilterQuestions')}
      </div>

      {posts.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-[#d7dee8] bg-[#f7f8fa] px-6 py-10 text-center">
          <p className="text-sm font-semibold text-[#0b1e3a]">
            <T k="hbNoPosts" />
          </p>
          <p className="mt-1 text-sm text-[#64748b]">
            <T k="hbNoPostsSub" />
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {posts.map((p) => {
            const validated = p.validations.some((v) => !v.annulledAt);
            const isQuestion = p.kind === 'question';
            return (
              <Link
                key={p.id}
                href={`/app/hub-one/${aircraft}/${p.id}`}
                className="block rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] px-4 py-3 hover:bg-[#f7f8fa]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  {isQuestion ? (
                    <Badge className="gap-1 border-[#f59e0b] bg-[#fef3c7] text-[#92400e]" variant="outline">
                      <HelpCircle className="h-3 w-3" /> <T k="hbKindQuestion" />
                    </Badge>
                  ) : (
                    <Badge className="gap-1 border-[#d7dee8] bg-[#f7f8fa] text-[#0b1e3a]" variant="outline">
                      <Wrench className="h-3 w-3" /> <T k="hbKindSolution" />
                    </Badge>
                  )}
                  {isQuestion && (
                    <Badge
                      className={
                        p.status === 'resolved'
                          ? 'gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]'
                          : 'gap-1 border-[#d7dee8] bg-white text-[#64748b]'
                      }
                      variant="secondary"
                    >
                      <CheckCircle2 className="h-3 w-3" />{' '}
                      <T k={p.status === 'resolved' ? 'hbStatusResolved' : 'hbStatusOpen'} />
                    </Badge>
                  )}
                  {validated && (
                    <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
                      <BadgeCheck className="h-3 w-3" /> <T k="hbValidatedBadge" />
                    </Badge>
                  )}
                  {p.ataChapter && (
                    <Badge className="border-[#d7dee8] bg-[#f7f8fa] font-mono text-[#0b1e3a]" variant="outline">
                      ATA {p.ataChapter}
                    </Badge>
                  )}
                  <span className="text-sm font-semibold text-[#0b1e3a]">{p.title}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#64748b]">
                  <span>
                    <T k="hbBy" /> {hubDisplayName(p.author)}{' '}
                    <LevelPins pins={pinsByAuthor.get(p.authorId) ?? []} />
                  </span>
                  <span>{p.createdAt.toLocaleDateString('en-CA')}</span>
                  <span className="inline-flex items-center gap-1">
                    <MessageSquare className="h-3 w-3" /> {p._count.replies}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />{' '}
                    <Plural count={p._count.workedMarks} one="hbConfirmOne" many="hbConfirmMany" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
