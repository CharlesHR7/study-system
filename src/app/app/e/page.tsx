// src/app/app/e/page.tsx
import { redirect } from 'next/navigation';

import LicenceSpaceHome, { type SpaceSession } from '@/components/spaces/LicenceSpaceHome';
import { ROUTES } from '@/lib/routes';
import { getHubUser } from '@/lib/hub/server';
import { getUserSpaces } from '@/lib/spacesServer';
import { getProgressSummary } from '@/lib/progressServer';
import { progressWorld, type ProgressModuleSummary } from '@/lib/progress';

export const dynamic = 'force-dynamic';

/**
 * LEARNING SPACE — AME Licence E (follow-on do redesign, dono
 * 21/dez/2026): a antiga "E – Licence Home" (cartões soltos, sem
 * separadores) entra na mesma concha da Licence M — leitura UMA vez
 * no servidor (read-model de espaços + getProgressSummary, a fonte
 * única dos números) e renderização em
 * components/spaces/LicenceSpaceHome, com separadores reais.
 * Paridade de destinos com a página antiga: E Hub, REGS (?from=e),
 * Compass do mundo e, UnlockCard 'e' e a nota de estudo.
 */
export default async function EMenuPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [model, summary] = await Promise.all([
    getUserSpaces({ id: user.id, email: user.email }),
    getProgressSummary(user.id).catch(() => null),
  ]);
  const space = model.spaces.find((s) => s.def.id === 'ame-e') ?? model.spaces[0];

  // Matérias do mundo 'e' na ordem do registo de progresso; sem
  // resumo no servidor, linhas do registo com zeros de ACTIVIDADE
  // reais (seen 0) — nunca notas.
  const world = summary?.agencies.flatMap((a) => a.worlds).find((w) => w.world === 'e');
  const reg = progressWorld('e');
  const emptyModule = (moduleId: string): ProgressModuleSummary => ({
    moduleId,
    total: null,
    seen: 0,
    mastered: 0,
    pctMastered: null,
    tests: 0,
    practices: 0,
    firstTestPct: null,
    latestTestPct: null,
    examCount: null,
    bestExamPct: null,
    avgExamPct: null,
    recentAvgExamPct: null,
    passMark: null,
    examSeries: null,
  });
  const modules: ProgressModuleSummary[] = (reg?.modules ?? []).map(
    (rm) => world?.modules.find((m) => m.moduleId === rm.moduleId) ?? emptyModule(rm.moduleId),
  );

  // REGS transversal (mundo 'regs'): linha na MESMA lista de
  // matérias, com os dados reais do mesmo resumo.
  const regsWorld = summary?.agencies.flatMap((a) => a.worlds).find((w) => w.world === 'regs');
  const regsModule: ProgressModuleSummary =
    regsWorld?.modules.find((m) => m.moduleId === 'regs') ?? emptyModule('regs');

  const sessions: SpaceSession[] = [
    ...(world?.sessions ?? []).map((s) => ({ ...s, world: 'e' })),
    ...(regsWorld?.sessions ?? []).map((s) => ({ ...s, world: 'regs' })),
  ];

  return (
    <LicenceSpaceHome
      space={space}
      modules={modules}
      regsModule={regsModule}
      sessions={sessions}
      config={{
        world: 'e',
        licenceLabel: 'Licence E',
        productId: 'e',
        subjects: [
          { moduleId: 'standard-practices-avionics', href: ROUTES.eStandardPractices },
          { moduleId: 'rating-avionics', href: ROUTES.eRatingAvionics },
        ],
        regsFrom: 'e',
        compassWorld: 'e',
        compassBlurb: 'Illustrated guides for the E subjects — Standard Practices and the Avionics Rating, free for every account.',
        hub: {
          href: ROUTES.eHub,
          title: 'E Hub (Module chooser)',
          description: 'Choose between Standard Practices and Avionics Systems.',
          bullets: [
            'Standard Practices – Avionics',
            'E Rating – Avionics Systems & Theory',
            'Flashcards, Practice, and Test mode',
          ],
          cta: 'Open E Hub',
        },
      }}
    />
  );
}
