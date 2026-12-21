import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Bell, PenLine } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubUser } from '@/lib/hub/server';
import { getHubAircraftLabels } from '@/lib/hub/aircraft';
import { listMyForum } from '@/lib/forum/server';
import { ForumTopicRows } from '@/components/forum/ForumTopicRows';

import { Card, CardContent } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

// "Os meus tópicos" (o My Threads do desenho) + os tópicos que sigo —
// a vista pessoal do fórum; os avisos de resposta chegam pela caixa.
export default async function ForumMinePage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [{ mine, following }, labels] = await Promise.all([
    listMyForum(user.id),
    getHubAircraftLabels(),
  ]);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-2">
        <Link href={ROUTES.forum} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="fmBackForum" />
          </Link>
        <h1 className="flex items-center gap-2 font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
          <PenLine className="h-6 w-6 text-[#b45309]" />
          <T k="fmMineTitle" />
        </h1>
      </div>

      {mine.length === 0 ? (
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="pt-6 text-sm text-[#64748b]">
            <T k="fmMineEmpty" />
          </CardContent>
        </Card>
      ) : (
        <ForumTopicRows rows={mine} aircraftLabels={labels} showBoard />
      )}

      <div className="space-y-4">
        <h2 className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[#0b1e3a]">
          <Bell className="h-5 w-5 text-[#b45309]" />
          <T k="fmMineFollowing" />
        </h2>
        {following.length === 0 ? (
          <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardContent className="pt-6 text-sm text-[#64748b]">
              <T k="fmFollowingEmpty" />
            </CardContent>
          </Card>
        ) : (
          <ForumTopicRows rows={following} aircraftLabels={labels} showBoard />
        )}
      </div>
    </div>
  );
}
