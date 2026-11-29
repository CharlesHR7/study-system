import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { getHubAircraftBySlug, getHubAircraftList } from '@/lib/hub/aircraft';
import { T } from '@/lib/i18n';
import HubDisclaimer from '@/components/hub/HubDisclaimer';
import { ROUTES } from '@/lib/routes';

import NewPostForm from '@/components/hub/NewPostForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

export default async function HubNewPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ aircraft: string }>;
  searchParams: Promise<{ kind?: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const { aircraft } = await params;
  const { kind } = await searchParams;
  const meta = await getHubAircraftBySlug(aircraft);
  if (!meta) notFound();

  const list = await getHubAircraftList();
  // Sem ?kind= na URL (o botão da página da aeronave é neutro — "Compartilhar
  // no Hub"), o cabeçalho também é neutro: a escolha do TIPO (pergunta ×
  // solução) é o primeiro passo do formulário, não uma decisão escondida
  // no rótulo do botão. Com ?kind= explícito, o cabeçalho acompanha o tipo.
  const isQuestion = kind === 'question';
  const isSolution = kind === 'solution';
  const isNeutral = !isQuestion && !isSolution;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link
          href={`/app/hub-one/${aircraft}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#64748b] hover:text-[#0d213f]"
        >
          <ArrowLeft className="h-3 w-3" /> {meta.name}
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-[#0d213f]">
          {isQuestion ? <T k="hbAskQuestion" /> : isSolution ? <T k="hbShareFix" /> : <T k="hbShareHub" />}
        </h1>
        <p className="text-sm text-[#334155]">
          {isQuestion ? <T k="hbNewQuestionIntro" /> : isSolution ? <T k="hbNewIntro" /> : <T k="hbNewHubIntro" />}
        </p>
      </div>

      <HubDisclaimer />

      <Card className="rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">
            {isQuestion ? <T k="hbQuestionSteps" /> : isSolution ? <T k="hbFaultSteps" /> : <T k="hbNewHubSteps" />}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <NewPostForm
            aircraftOptions={list.map((a) => ({ slug: a.slug, name: a.name }))}
            defaultAircraft={aircraft}
            initialKind={isQuestion ? 'question' : 'solution'}
          />
        </CardContent>
      </Card>
    </div>
  );
}
