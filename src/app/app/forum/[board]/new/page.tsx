import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { getHubAircraftList } from '@/lib/hub/aircraft';
import { forumBoardBySlug } from '@/lib/forum/constants';
import { ForumNewTopicForm } from '@/components/forum/ForumNewTopicForm';

import { Button } from '@/components/ui/button';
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
        <Button asChild variant="outline" size="sm" className="btn-outline-light">
          <Link href={`/app/forum/${board.slug}`}>
            <ArrowLeft className="h-4 w-4" /> <T k={board.nameKey} />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight text-[#0d213f]">
          <T k="fmNewTopicIn" /> · <T k={board.nameKey} />
        </h1>
      </div>

      <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
        <CardContent className="pt-6">
          <ForumNewTopicForm board={board.slug} tagOptions={tagOptions} />
        </CardContent>
      </Card>
    </div>
  );
}
