import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coins,
  HelpCircle,
  Layers,
  Plane,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { T } from '@/lib/i18n';
import HubDisclaimer from '@/components/hub/HubDisclaimer';
import { LevelPins } from '@/components/hub/LevelPin';
import { ROUTES } from '@/lib/routes';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

function SectionCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card className="rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm leading-relaxed text-[#334155]">
        {children}
      </CardContent>
    </Card>
  );
}

/**
 * "Como funciona o Hub One" — a página que explica o sistema inteiro
 * (Charles, 2026-11-29): Pergunta × Solução, o fluxo até a validação,
 * as duas camadas, os pontos (com a divisão 4+1), a escada de
 * privilégios com a governança dos moderadores, e como abrir um espaço
 * de aeronave novo. Linkada UMA vez, da página inicial do Hub.
 */
export default async function HubHowItWorksPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);

  const ladder: {
    pins: React.ComponentProps<typeof LevelPins>['pins'];
    nameKey: 'hbLevelBeginner' | 'hbLevelContributor' | 'hbLevelSpecialist' | 'hbModerator';
    bodyKey:
      | 'cfLevelBeginnerBody'
      | 'cfLevelContributorBody'
      | 'cfLevelSpecialistBody'
      | 'cfLevelModeratorBody';
  }[] = [
    { pins: [{ kind: 'beginner' }], nameKey: 'hbLevelBeginner', bodyKey: 'cfLevelBeginnerBody' },
    { pins: [{ kind: 'contributor' }], nameKey: 'hbLevelContributor', bodyKey: 'cfLevelContributorBody' },
    { pins: [{ kind: 'specialist', aircraft: 'A220' }], nameKey: 'hbLevelSpecialist', bodyKey: 'cfLevelSpecialistBody' },
    { pins: [{ kind: 'moderator' }, { kind: 'founding' }], nameKey: 'hbModerator', bodyKey: 'cfLevelModeratorBody' },
  ];

  const flowKeys = ['cfFlow1', 'cfFlow2', 'cfFlow3', 'cfFlow4'] as const;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link href="/app/hub-one" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> <T k="hbBackToHubOne" />
          </Link>
        <h1 className="font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
          <T k="cfTitle" />
        </h1>
        <p className="text-sm text-[#334155] max-w-2xl">
          <T k="cfIntro" />
        </p>
      </div>

      <HubDisclaimer />

      {/* Pergunta × Solução */}
      <SectionCard
        icon={<HelpCircle className="h-5 w-5" />}
        title={<T k="cfKindsTitle" />}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[20px] border border-[#f59e0b]/50 bg-[#fef3c7]/40 px-4 py-3">
            <p className="flex items-center gap-2 font-semibold text-[#0b1e3a]">
              <HelpCircle className="h-4 w-4 text-[#d97706]" /> <T k="cfKindQTitle" />
            </p>
            <p className="mt-1">
              <T k="cfKindQBody" />
            </p>
          </div>
          <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3">
            <p className="flex items-center gap-2 font-semibold text-[#0b1e3a]">
              <Wrench className="h-4 w-4" /> <T k="cfKindSTitle" />
            </p>
            <p className="mt-1">
              <T k="cfKindSBody" />
            </p>
          </div>
        </div>
      </SectionCard>

      {/* O fluxo */}
      <SectionCard
        icon={<CheckCircle2 className="h-5 w-5" />}
        title={<T k="cfFlowTitle" />}
      >
        <ol className="space-y-2">
          {flowKeys.map((k, i) => (
            <li key={k} className="flex items-start gap-2">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0b1e3a] font-display text-[11px] font-extrabold text-amber-400">
                {i + 1}
              </span>
              <span>
                <T k={k} />
              </span>
              {i < flowKeys.length - 1 && <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />}
            </li>
          ))}
        </ol>
      </SectionCard>

      {/* Duas camadas */}
      <SectionCard
        icon={<Layers className="h-5 w-5" />}
        title={<T k="cfLayersTitle" />}
      >
        <p>
          <strong className="text-[#0b1e3a]">
            <T k="cfLayerSignalTitle" />
          </strong>{' '}
          <T k="cfLayerSignalBody" />
        </p>
        <p>
          <strong className="text-[#0b1e3a]">
            <T k="cfLayerFinalTitle" />
          </strong>{' '}
          <T k="cfLayerFinalBody" />
        </p>
      </SectionCard>

      {/* Pontos */}
      <SectionCard
        icon={<Coins className="h-5 w-5" />}
        title={<T k="cfPointsTitle" />}
      >
        <p>
          <T k="cfPointsBody" />
        </p>
        <p>
          <T k="cfPointsSplit" />
        </p>
        <p>
          <T k="cfPointsQuestions" />
        </p>
      </SectionCard>

      {/* Escada de níveis */}
      <SectionCard
        icon={<ShieldCheck className="h-5 w-5" />}
        title={<T k="cfLevelsTitle" />}
      >
        <div className="space-y-3">
          {ladder.map((row) => (
            <div key={row.nameKey} className="flex flex-wrap items-start gap-2">
              <span className="min-w-44">
                <LevelPins pins={row.pins} />{' '}
                <strong className="text-[#0b1e3a]">
                  <T k={row.nameKey} />
                </strong>
              </span>
              <span className="min-w-56 flex-1">
                <T k={row.bodyKey} />
              </span>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#64748b]">
          <T k="cfLevelsNote" />
        </p>
      </SectionCard>

      {/* Abrir aeronave nova */}
      <SectionCard
        icon={<Plane className="h-5 w-5" />}
        title={<T k="cfAircraftTitle" />}
      >
        <p>
          <T k="cfAircraftBody" />
        </p>
      </SectionCard>

      {/* Nota de segurança */}
      <div className="rounded-[20px] border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm text-[#7f1d1d]">
        <strong>
          <T k="cfSafetyTitle" />
        </strong>{' '}
        <T k="cfSafetyBody" />
      </div>
    </div>
  );
}
