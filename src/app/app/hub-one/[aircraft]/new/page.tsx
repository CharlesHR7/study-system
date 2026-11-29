import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { HUB_DISCLAIMER, hubAircraftBySlug } from '@/lib/hub/constants';
import { ROUTES } from '@/lib/routes';

import NewPostForm from '@/components/hub/NewPostForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

export default async function HubNewPostPage({
  params,
}: {
  params: Promise<{ aircraft: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const { aircraft } = await params;
  const meta = hubAircraftBySlug(aircraft);
  if (!meta) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link
          href={`/app/hub-one/${aircraft}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#64748b] hover:text-[#0d213f]"
        >
          <ArrowLeft className="h-3 w-3" /> {meta.name}
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-[#0d213f]">Share a fix</h1>
        <p className="text-sm text-[#334155]">
          Tell the story of the fault the way it happened: what the aircraft did, what you
          checked, what was actually wrong and what solved it. Points and coupon credit only
          come from a moderator&apos;s final validation — never from post volume.
        </p>
      </div>

      <div className="flex items-start gap-2 rounded-2xl border border-[#f59e0b] bg-[#fef3c7] px-4 py-3 text-sm text-[#92400e]">
        <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
        <span>{HUB_DISCLAIMER}</span>
      </div>

      <Card className="rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">The fault, step by step</CardTitle>
        </CardHeader>
        <CardContent>
          <NewPostForm defaultAircraft={aircraft} />
        </CardContent>
      </Card>
    </div>
  );
}
