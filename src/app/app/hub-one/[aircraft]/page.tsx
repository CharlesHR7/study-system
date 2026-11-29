import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, BadgeCheck, CheckCircle2, MessageSquare, PenLine } from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { getHubUser, hubDisplayName } from '@/lib/hub/server';
import { hubAircraftBySlug } from '@/lib/hub/constants';
import { Plural, T } from '@/lib/i18n';
import HubDisclaimer from '@/components/hub/HubDisclaimer';
import { ROUTES } from '@/lib/routes';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

export default async function HubAircraftPage({
  params,
}: {
  params: Promise<{ aircraft: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const { aircraft } = await params;
  const meta = hubAircraftBySlug(aircraft);
  if (!meta) notFound();

  const posts = await prisma.hubPost.findMany({
    where: { aircraft },
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: {
      author: { select: { email: true, username: true } },
      validation: { select: { annulledAt: true } },
      _count: { select: { replies: true, workedMarks: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href="/app/hub-one"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#64748b] hover:text-[#0d213f]"
        >
          <ArrowLeft className="h-3 w-3" /> <T k="hbAllAircraft" />
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            {meta.name}
          </h1>
          <Button asChild className="rounded-full bg-[#0b1e3a] text-white hover:bg-[#122e56]">
            <Link href={`/app/hub-one/${aircraft}/new`}>
              <PenLine className="h-4 w-4 mr-2" /> <T k="hbShareFix" />
            </Link>
          </Button>
        </div>
        <p className="text-sm text-[#334155] max-w-2xl">
          <T k={meta.noteKey} />
        </p>
      </div>

      <HubDisclaimer />

      {posts.length === 0 ? (
        <div className="rounded-[30px] border border-dashed border-[#d7dee8] bg-[#f7f8fa] px-6 py-10 text-center">
          <p className="text-sm font-semibold text-[#0d213f]">
            <T k="hbNoPosts" />
          </p>
          <p className="mt-1 text-sm text-[#64748b]">
            <T k="hbNoPostsSub" />
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {posts.map((p) => {
            const validated = !!p.validation && !p.validation.annulledAt;
            return (
              <Link
                key={p.id}
                href={`/app/hub-one/${aircraft}/${p.id}`}
                className="block rounded-2xl border border-[#d7dee8] bg-white px-4 py-3 hover:bg-[#f7f8fa]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  {validated && (
                    <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
                      <BadgeCheck className="h-3 w-3" /> <T k="hbValidatedBadge" />
                    </Badge>
                  )}
                  {p.ataChapter && (
                    <Badge className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]" variant="outline">
                      ATA {p.ataChapter}
                    </Badge>
                  )}
                  <span className="text-sm font-semibold text-[#0d213f]">{p.title}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#64748b]">
                  <span>
                    <T k="hbBy" /> {hubDisplayName(p.author)}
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
