// src/app/app/m/page.tsx
import { redirect } from 'next/navigation';

import MSpaceHome from '@/components/spaces/MSpaceHome';
import { ROUTES } from '@/lib/routes';
import { getHubUser } from '@/lib/hub/server';
import { getUserSpaces } from '@/lib/spacesServer';
import { getProgressSummary } from '@/lib/progressServer';
import { progressWorld, type ProgressModuleSummary, type ProgressSessionRow } from '@/lib/progress';

type SpaceSession = ProgressSessionRow & { world: string };

export const dynamic = 'force-dynamic';

/**
 * LEARNING SPACE piloto — AME Licence M (Etapa 3 do redesign,
 * 16/dez/2026; mock auditoria/mock-limpeza-2026-12-16/espaco.html).
 * A antiga "M — Home" (lista de atalhos) torna-se o espaço: a
 * leitura faz-se UMA vez no servidor — read-model de espaços
 * (lib/spacesServer: acesso efectivo + próxima actividade) e
 * getProgressSummary (a MESMA função que alimenta o ProgressCard da
 * conta e os agregados da Student Home — fonte única dos números).
 * A renderização vive em components/spaces/MSpaceHome.
 */
export default async function MMenuPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const [model, summary] = await Promise.all([
    getUserSpaces({ id: user.id, email: user.email }),
    getProgressSummary(user.id).catch(() => null),
  ]);
  const space = model.spaces.find((s) => s.def.id === 'ame-m') ?? model.spaces[0];

  // Matérias do mundo 'm' na ordem do registo de progresso; sem
  // resumo no servidor (tabelas por aplicar), as linhas nascem do
  // registo com zeros de ACTIVIDADE reais (seen 0) — nunca notas.
  const world = summary?.agencies.flatMap((a) => a.worlds).find((w) => w.world === 'm');
  const reg = progressWorld('m');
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

  // REGS transversal (mundo próprio 'regs', módulo 'core'): a linha
  // vive na MESMA lista de matérias do espaço (deduplicação 21/dez —
  // antes só existia na grelha de atalhos removida), com os dados
  // reais do mesmo resumo; sem resumo, zeros de actividade.
  const regsWorld = summary?.agencies.flatMap((a) => a.worlds).find((w) => w.world === 'regs');
  const regsModule: ProgressModuleSummary =
    regsWorld?.modules.find((m) => m.moduleId === 'regs') ?? emptyModule('regs');

  // Sessões reais dos dois mundos do espaço (m + regs transversal),
  // do MESMO resumo — alimentam os separadores Prática/Testes
  // (contagens por matéria e histórico recente). Sem resumo, [].
  const sessions: SpaceSession[] = [
    ...(world?.sessions ?? []).map((s) => ({ ...s, world: 'm' })),
    ...(regsWorld?.sessions ?? []).map((s) => ({ ...s, world: 'regs' })),
  ];

  return <MSpaceHome space={space} modules={modules} regsModule={regsModule} sessions={sessions} />;
}
