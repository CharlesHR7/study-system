import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { getHubAircraftList } from '@/lib/hub/aircraft';
import { forumBoardBySlug } from '@/lib/forum/constants';
import { ForumNewTopicForm } from '@/components/forum/ForumNewTopicForm';

import { Card, CardContent } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

// Abrir tópico novo: qualquer conta com sessão (quadro de avisos é só
// da casa — quem não pode, nem vê a página).
export default async function ForumNewTopicPage({
  params,
}: {
  params: Promise<{ board: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const { board: boardSlug } = await params;
  const board = forumBoardBySlug(boardSlug);
  if (!board) notFound();

  if (board.houseOnly) {
    const profile = await getHubProfile(user);
    if (!profile.isModerator) redirect(`/app/forum/${board.slug}`);
  }

  const aircraft = await getHubAircraftList();
  const tagOptions = [
    { value: 'ame', label: 'AME One' },
    { value: 'faa', label: 'FAA One' },
    { value: 'anac', label: 'ANAC One' },
    { value: 'fam', label: 'FAM One' },
    ...aircraft
      .filter((a) => a.active)
      .map((a) => ({ value: a.slug, label: a.name })),
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link href={`/app/forum/${board.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k={board.nameKey} />
          </Link>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a]">
          <T k="fmNewTopicIn" /> · <T k={board.nameKey} />
        </h1>
      </div>

      <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
        <CardContent className="pt-6">
          <ForumNewTopicForm board={board.slug} tagOptions={tagOptions} />
        </CardContent>
      </Card>
    </div>
  );
}
