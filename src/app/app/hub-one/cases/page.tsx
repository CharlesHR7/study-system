import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, BadgeCheck, Plane, Sparkles } from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser, hubDisplayName, hubPinDescriptors } from '@/lib/hub/server';
import { Plural, T } from '@/lib/i18n';
import { hubSeedNoteKey, type HubPinDescriptor } from '@/lib/hub/constants';
import { getHubAircraftLabels, getHubAircraftList } from '@/lib/hub/aircraft';
import { LevelPins } from '@/components/hub/LevelPin';
import { ROUTES } from '@/lib/routes';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

/**
 * Área 1 do Hub One — Casos e Soluções (página própria desde a
 * decisão do dono de 5/dez/2026 ~21:23: a home do Hub One mostra três
 * cartões de entrada, um por área, e cada área abre em profundidade
 * na sua página). O conteúdo é o que vivia empilhado na home:
 * destaque do caso fundador, prateleiras por aeronave e validados
 * recentes — listagem própria, nunca feed misto com as outras áreas.
 */
export default async function HubCasesPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [aircraftList, aircraftLabels] = await Promise.all([
    getHubAircraftList(),
    getHubAircraftLabels(),
  ]);
  const aircraftNames: Record<string, string> = {};
  for (const a of aircraftList) aircraftNames[a.slug] = a.name;

  const [foundingPost, postCounts, validatedCounts, recentValidated] = await Promise.all([
    prisma.hubPost
      .findFirst({
        orderBy: { createdAt: 'asc' },
        select: { id: true, title: true, aircraft: true, createdAt: true },
      })
      .catch(() => null),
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

  return (
    <div className="space-y-6">
      <div>
        <Link href={ROUTES.hubOne} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="rmBackToHub" />
          </Link>
      </div>

      <div className="space-y-2">
        <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
          <T k="huChipCases" />
        </h1>
        <p className="text-sm text-[#334155] max-w-2xl">
          <T k="huCardHubDesc" />
        </p>
      </div>

      {/* O caso que abriu a casa — destaque único do post fundador */}
      {foundingPost && (
        <Link
          href={`/app/hub-one/${foundingPost.aircraft}/${foundingPost.id}`}
          className="block rounded-[20px] border border-[#f59e0b] bg-[#fffbeb] p-5 shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#92400e]">
            <Sparkles className="h-4 w-4" /> <T k="huFoundingCase" />
          </div>
          <div className="mt-1.5 text-base font-bold text-[#0b1e3a]">{foundingPost.title}</div>
          <div className="text-xs text-[#64748b]">
            {aircraftNames[foundingPost.aircraft] ?? foundingPost.aircraft}
          </div>
        </Link>
      )}

      {/* Aircraft shelves */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            <T k="hbPickAircraft" />
          </h2>
          <Link
            href="/app/hub-one/new-aircraft"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]"
          >
            <Plane className="h-3.5 w-3.5" /> <T k="hbOpenAircraft" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {aircraftList.map((a) => {
            const noteKey = hubSeedNoteKey(a.slug);
            return (
              <Link key={a.slug} href={`/app/hub-one/${a.slug}`} className="block">
                <Card className="h-full rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition-all hover:bg-[#f7f8fa] hover:shadow-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 font-display font-extrabold tracking-tight text-sm text-[#0b1e3a]">
                      <span className="h-8 w-8 flex items-center justify-center rounded-[10px] bg-[#0b1e3a]">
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
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
            <T k="hbRecent" />
          </h2>
          <div className="space-y-2">
            {recentValidated.map((v) => (
              <Link
                key={v.id}
                href={`/app/hub-one/${v.post.aircraft}/${v.post.id}`}
                className="block rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] px-4 py-3 hover:bg-[#f7f8fa]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
                    <BadgeCheck className="h-3 w-3" /> <T k="hbValidatedBadge" />
                  </Badge>
                  <span className="text-sm font-semibold text-[#0b1e3a]">{v.post.title}</span>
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
