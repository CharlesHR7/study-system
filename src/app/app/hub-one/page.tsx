import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Users, Plane, BadgeCheck, Coins, ShieldCheck, AlertTriangle, PenLine } from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser, hubDisplayName } from '@/lib/hub/server';
import {
  HUB_AIRCRAFT,
  HUB_DISCLAIMER,
  hubAircraftBySlug,
  hubLevelLabel,
} from '@/lib/hub/constants';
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
  const level = hubLevelLabel(profile);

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
            author: { select: { email: true, username: true } },
          },
        },
      },
    }),
  ]);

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
          <span>Hub One — Community by Aircraft</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          How was that fault fixed?
        </h1>
        <p className="text-sm text-[#334155] max-w-2xl">
          Real faults, real fixes — shared by the mechanics who solved them, organized by
          aircraft. Your account already includes Hub access: you start as a{' '}
          <strong>Beginner</strong>, and confirmed solutions move you up.
        </p>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2 rounded-2xl border border-[#f59e0b] bg-[#fef3c7] px-4 py-3 text-sm text-[#92400e]">
        <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
        <span>{HUB_DISCLAIMER}</span>
      </div>

      {/* My Hub profile */}
      <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex flex-wrap items-center gap-2 text-base text-[#0d213f]">
            <ShieldCheck className="h-5 w-5" />
            My Hub profile — {hubDisplayName(user)}
            <Badge className="bg-[#0b1e3a] text-white" variant="secondary">
              {level}
            </Badge>
            {profile.isFoundingModerator && (
              <Badge className="bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
                Founding moderator
              </Badge>
            )}
          </CardTitle>
          <CardDescription className="text-xs text-[#334155]">
            Levels come from confirmed contributions only — never from post volume.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0 text-sm text-[#334155]">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
              <BadgeCheck className="h-3 w-3" /> {profile.validatedTotal} validated solution
              {profile.validatedTotal === 1 ? '' : 's'}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
              <PenLine className="h-3 w-3" /> {profile.postsCount} post
              {profile.postsCount === 1 ? '' : 's'}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs text-[#92400e]">
              <Coins className="h-3 w-3" /> {profile.pointsBalance} points · C$
              {(profile.couponCreditCents / 100).toFixed(2)} coupon credit
            </span>
            {profile.specialistAircraft.map((slug) => (
              <span
                key={slug}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#bbf7d0] bg-[#dcfce7] px-3 py-1 text-xs text-[#15803d]"
              >
                <Plane className="h-3 w-3" /> Specialist — {hubAircraftBySlug(slug)?.name ?? slug}
              </span>
            ))}
          </div>
          {profile.couponIssuedCents > 0 && (
            <p className="mt-2 text-xs text-[#64748b]">
              Coupons already issued to you: C${(profile.couponIssuedCents / 100).toFixed(2)}.
            </p>
          )}
          {profile.isAdmin && (
            <p className="mt-3 text-xs">
              <Link href="/app/admin/hub" className="font-semibold text-[#1d4ed8] underline">
                Open the Hub admin log (validations, annulments, coupon issuance)
              </Link>
            </p>
          )}
        </CardContent>
      </Card>

      {/* Aircraft shelves */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold tracking-wide text-[#0d213f] uppercase">
          Pick an aircraft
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
                  <CardDescription className="text-xs text-[#64748b]">{a.note}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex gap-2 text-xs text-[#334155]">
                    <span className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-2.5 py-1">
                      {postsByAircraft[a.slug] ?? 0} posts
                    </span>
                    <span className="rounded-full border border-[#bbf7d0] bg-[#dcfce7] px-2.5 py-1 text-[#15803d]">
                      {validatedByAircraft[a.slug] ?? 0} validated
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
            Recently validated solutions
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
                    <BadgeCheck className="h-3 w-3" /> Validated
                  </Badge>
                  <span className="text-sm font-semibold text-[#0d213f]">{v.post.title}</span>
                </div>
                <div className="mt-1 text-xs text-[#64748b]">
                  {hubAircraftBySlug(v.post.aircraft)?.name ?? v.post.aircraft} · by{' '}
                  {hubDisplayName(v.post.author)}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
