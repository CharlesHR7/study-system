import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, BadgeCheck, HelpCircle, ShieldCheck } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { T } from '@/lib/i18n';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DismissQueueButton } from '@/components/hub/HubPostActions';
import { getHubProfile, getHubUser } from '@/lib/hub/server';
import { getValidationQueue, hasQueueRights } from '@/lib/hub/queue';
import { getHubAircraftLabels } from '@/lib/hub/aircraft';

export const dynamic = 'force-dynamic';

// FILA DE VALIDAÇÃO (Charles, 2026-11-29): a área do especialista —
// os tópicos das aeronaves dele esperando a decisão final. Abrir o
// tópico leva à página dele, onde o crédito acontece pela MESMA ação
// de validar de sempre (nenhum segundo mecanismo). Dispensar tira só
// da fila dele.
export default async function HubValidationQueuePage({
  searchParams,
}: {
  searchParams: Promise<{ aircraft?: string }>;
}) {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  const profile = await getHubProfile(user);
  const { aircraft } = await searchParams;

  if (!hasQueueRights(profile)) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a]">
          <T k="hbQueueTitle" />
        </h1>
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="pt-6 text-sm text-[#64748b]">
            <T k="hbQueueEmpty" />
          </CardContent>
        </Card>
      </div>
    );
  }

  const [allItems, labels] = await Promise.all([
    getValidationQueue(user, profile),
    getHubAircraftLabels(),
  ]);
  const items = aircraft ? allItems.filter((i) => i.aircraft === aircraft) : allItems;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link href={ROUTES.hubOne} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="hbBackToHubOne" />
          </Link>
        <h1 className="flex items-center gap-2 font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
          <ShieldCheck className="h-6 w-6 text-[#15803d]" />
          <T k="hbQueueTitle" />
          {items.length > 0 && (
            <span className="rounded-full bg-amber-500 px-2.5 py-0.5 font-display text-sm font-extrabold text-[#0b1e3a]">
              {items.length}
            </span>
          )}
        </h1>
        <p className="text-sm text-[#334155] max-w-2xl">
          <T k="hbQueueIntro" />
        </p>
      </div>

      {items.length === 0 ? (
        <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardContent className="pt-6 text-sm text-[#64748b]">
            <T k="hbQueueEmpty" />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item.postId} className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
              <CardContent className="pt-4 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="border-[#d7dee8] text-[#0b1e3a]">
                    {labels[item.aircraft] ?? item.aircraft}
                  </Badge>
                  {item.kind === 'question' ? (
                    <Badge className="gap-1 border-[#f59e0b] bg-[#fef3c7] text-[#92400e]" variant="outline">
                      <HelpCircle className="h-3 w-3" /> <T k="hbKindQuestion" />
                    </Badge>
                  ) : (
                    <Badge className="gap-1 border-[#15803d] bg-[#dcfce7] text-[#14532d]" variant="outline">
                      <BadgeCheck className="h-3 w-3" /> <T k="hbKindSolution" />
                    </Badge>
                  )}
                  <span className="text-xs text-[#64748b]">
                    {item.signalAt.toLocaleDateString('en-CA')}
                  </span>
                </div>
                <Link
                  href={`/app/hub-one/${item.aircraft}/${item.postId}`}
                  className="block text-base font-semibold text-[#0b1e3a] hover:underline"
                >
                  {item.title}
                </Link>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#64748b]">
                    {item.authorName} ·{' '}
                    {item.kind === 'question' ? (
                      <T k="hbQueueNomination" />
                    ) : (
                      <>
                        {item.signalCount}{' '}
                        <T k={item.signalCount === 1 ? 'hbQueueSignals1' : 'hbQueueSignalsN'} />
                      </>
                    )}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Link
                      href={`/app/hub-one/${item.aircraft}/${item.postId}`}
                      className="rounded-full bg-[#0b1e3a] px-3 py-1 text-xs font-semibold text-white hover:bg-[#0b1e3a]"
                    >
                      <T k="hbQueueOpenTopic" />
                    </Link>
                    <DismissQueueButton postId={item.postId} />
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
