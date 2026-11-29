import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Users, Plane, BadgeCheck, Coins, ShieldCheck, PenLine } from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser, hubDisplayName, hubPinDescriptors } from '@/lib/hub/server';
import { Plural, T } from '@/lib/i18n';
import {
  HUB_AIRCRAFT,
  hubAircraftBySlug,
  type HubPinDescriptor,
} from '@/lib/hub/constants';
import HubDisclaimer from '@/components/hub/HubDisclaimer';
import { LevelPins } from '@/components/hub/LevelPin';
import { ROUTES } from '@/lib/routes';

import { Badge } from '@/components/ui/badge';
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
        recentPinsByAuthor.set(id, hubPinDescriptors(prof, { aircraft: u.aircraft }));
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

  return (
    <div className="space-y-6">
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
          <T k="hbIntroB" />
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
            <LevelPins pins={hubPinDescriptors(profile)} />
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
                {hubAircraftBySlug(slug)?.name ?? slug}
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

      {/* Aircraft shelves */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold tracking-wide text-[#0d213f] uppercase">
          <T k="hbPickAircraft" />
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {HUB_AIRCRAFT.map((a) => (
            <Link key={a.slug} href={`/app/hub-one/${a.slug}`} className="block">
              <Card className="h-full rounded-[30px] border-[#d7dee8] bg-white shadow-sm transition-all hover:bg-[#f7f8fa] hover:shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-sm text-[#0d213f]">
                    <span className="h-8 w-8 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
                      <Plane className="h-4 w-4 text-white" />
                    </span>
                    {a.name}
                  </CardTitle>
                  <CardDescription className="text-xs text-[#64748b]">
                    <T k={a.noteKey} />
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
          ))}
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
                  {hubAircraftBySlug(v.post.aircraft)?.name ?? v.post.aircraft} · <T k="hbBy" />{' '}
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
