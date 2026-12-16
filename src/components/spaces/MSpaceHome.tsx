'use client';

// src/components/spaces/MSpaceHome.tsx
//
// LEARNING SPACE piloto — AME Licence M (Etapa 3 do redesign,
// 16/dez/2026; mock auditoria/mock-limpeza-2026-12-16/espaco.html;
// veredicto §8.5/§9; checklist (iii), (viii)). A página servidora
// (src/app/app/m/page.tsx) lê a read-model de espaços
// (lib/spacesServer) + getProgressSummary e entrega os dados; esta
// peça renderiza a anatomia do espaço:
//   breadcrumb → cabeçalho → tabs contextuais → PRÓXIMO PASSO
//   (primeiro) → matérias → progresso (dois blocos separados) →
//   acesso. Paridade de destinos com a antiga home /app/m: atalhos
//   SP/AF/PP, REGS (?from=m), Compass do mundo m, UnlockCard e a
//   nota de estudo (guia /become-ame) — guarda
//   scripts/test-redesign-stage3.mjs.

import React from 'react';
import Link from 'next/link';
import { Cog, Plane, ShieldCheck, Wrench } from 'lucide-react';

import ModuleShortcutCard from '@/components/ModuleShortcutCard';
import LicenceStudyNote from '@/components/LicenceStudyNote';
import UnlockCard from '@/components/student/UnlockCard';
import CompassEntryCard from '@/components/compass/CompassEntryCard';
import MSpaceProgress from '@/components/spaces/MSpaceProgress';
import { SpaceAccessCard, SpaceBreadcrumb, SpaceHeader, SpaceTabs } from '@/components/spaces/SpaceChrome';
import { ContentLine } from '@/components/student-home/SpaceBits';
import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { progressModule, type ProgressModuleSummary } from '@/lib/progress';
import type { UserSpace } from '@/lib/spacesServer';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

const SUBJECTS: { moduleId: string; href: string; moduleKey: string; desc: string; icon: React.ReactNode }[] = [
  {
    moduleId: 'standard-practices',
    href: ROUTES.mStandardPractices,
    moduleKey: 'm.standard-practices',
    desc: 'Hardware, tools, processes, measurements and best practices.',
    icon: <Cog className="h-4 w-4 text-[#0d213f]" />,
  },
  {
    moduleId: 'airframe',
    href: ROUTES.mAirframe,
    moduleKey: 'm.airframe',
    desc: 'Structures, flight controls, systems, and airframe maintenance topics.',
    icon: <Plane className="h-4 w-4 text-[#0d213f]" />,
  },
  {
    moduleId: 'powerplant',
    href: ROUTES.mPowerplant,
    moduleKey: 'm.powerplant',
    desc: 'Engines, fuel & lubrication systems, ignition, starting and performance.',
    icon: <Wrench className="h-4 w-4 text-[#0d213f]" />,
  },
];

const SUBJECT_HREF: Record<string, string> = Object.fromEntries(SUBJECTS.map((s) => [s.moduleId, s.href]));

export default function MSpaceHome({ space, modules }: { space: UserSpace; modules: ProgressModuleSummary[] }) {
  const { t } = useLang();
  const byModule = new Map(modules.map((m) => [m.moduleId, m]));
  const next = space.subject;
  const nextHref = next ? (SUBJECT_HREF[next.moduleId] ?? ROUTES.mStandardPractices) : ROUTES.mStandardPractices;
  const nextNameKey = next ? progressModule('m', next.moduleId)?.nameKey ?? null : null;
  const starterNameKey = progressModule('m', 'standard-practices')?.nameKey ?? null;

  return (
    <div className="space-y-6">
      <SpaceBreadcrumb
        crumbs={[
          { label: t('sbStudentHome'), href: ROUTES.appHome },
          { label: t('sbMyHangar'), href: ROUTES.myHangar },
          { label: 'AME One', href: ROUTES.appHub },
          { label: 'Licence M' },
        ]}
      />

      <SpaceHeader emblem={space.def.emblem} name={space.def.name} meta={space.def.meta} state={space.state} />

      <SpaceTabs
        label={space.def.name}
        tabs={[
          { labelKey: 'spOverview', href: '#next-step', active: true },
          { labelKey: 'spSubjects', href: '#subjects' },
          { labelKey: 'spPractice', href: '#subjects' },
          { labelKey: 'spTests', href: '#progress' },
          { labelKey: 'spProgress', href: '#progress' },
        ]}
      />

      {/* PRÓXIMO PASSO — primeiro conteúdo do espaço: a matéria mais
          recentemente tocada (read-model), ou o arranque honesto em
          Standard Practices quando ainda não há actividade M. */}
      <section id="next-step" data-space-next-step className="rounded-[26px] border-2 border-[#f59e0b] bg-[#fff8e6] p-6 shadow-sm">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#92400e]">{t('spNextStep')}</div>
        {next ? (
          <>
            <div className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0d213f]">
              {fill(t('spContinue'), { subject: nextNameKey ? t(nextNameKey) : next.moduleId })}
            </div>
            <div className="mt-2">
              <ContentLine space={space} />
            </div>
            <p className="mt-1 text-sm text-[#475569]">{t('spPickUpD')}</p>
          </>
        ) : (
          <>
            <div className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0d213f]">
              {fill(t('spStartSubject'), { subject: starterNameKey ? t(starterNameKey) : 'Standard Practices' })}
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">{t('spStartFirstD')}</p>
          </>
        )}
        <Link
          href={nextHref}
          className="mt-4 inline-flex h-11 items-center rounded-xl bg-[#f59e0b] px-5 text-sm font-bold text-[#0d213f] transition hover:bg-[#fbbf24]"
        >
          {t('stResume')} →
        </Link>
      </section>

      {/* MATÉRIAS — linhas com seen/mastered separados + chip do
          último exame qualificante; os atalhos directos de hoje
          (com o estado de bloqueio) ficam logo abaixo, e o REGS
          transversal mantém a sua porta com ?from=m. */}
      <section id="subjects" data-space-subjects className="space-y-3">
        <div>
          <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('spSubjectsT')}</h2>
          <p className="mt-1 text-sm text-[#64748b]">{t('spSubjectsD')}</p>
        </div>
        <div className="rounded-[26px] border border-[#d7dee8] bg-white px-5 shadow-sm">
          <ul className="divide-y divide-[#eef1f5]">
            {SUBJECTS.map((s) => {
              const mod = byModule.get(s.moduleId);
              const nameKey = progressModule('m', s.moduleId)?.nameKey;
              const lastExam = mod?.examSeries && mod.examSeries.length > 0 ? mod.examSeries[mod.examSeries.length - 1] : null;
              return (
                <li key={s.moduleId} className="flex flex-wrap items-center gap-3 py-4">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#0d213f]">{nameKey ? t(nameKey) : s.moduleId}</div>
                    <div className="text-xs text-[#64748b]">
                      {mod?.total != null ? fill(t('spDeckLine'), { total: mod.total }) : ''}
                    </div>
                    {mod && mod.seen > 0 && (
                      <div className="mt-1 text-xs text-[#64748b]">
                        {mod.total !== null && (
                          <>
                            {fill(t('stSeenOf'), { seen: mod.seen, total: mod.total })}{' '}
                          </>
                        )}
                        {mod.pctMastered !== null && fill(t('stMastered'), { pct: mod.pctMastered })}
                      </div>
                    )}
                  </div>
                  <span className="ml-auto flex items-center gap-2">
                    {lastExam && (
                      <span className="rounded-full bg-[#fef3c7] px-2.5 py-1 text-[11px] font-bold text-[#92400e]">
                        {fill(t('spExamChip'), { pct: lastExam.pct })}
                      </span>
                    )}
                    <Link
                      href={s.href}
                      className="inline-flex h-9 items-center rounded-xl border border-[#d7dee8] bg-white px-3 text-sm font-bold text-[#0d213f] transition hover:bg-[#f7f8fa]"
                    >
                      {t('spOpenSubject')}
                    </Link>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {SUBJECTS.map((s) => {
            const nameKey = progressModule('m', s.moduleId)?.nameKey;
            return (
              <ModuleShortcutCard
                key={s.moduleKey}
                title={nameKey ? t(nameKey) : s.moduleId}
                description={s.desc}
                href={s.href}
                moduleKey={s.moduleKey}
                icon={s.icon}
              />
            );
          })}
          <ModuleShortcutCard
            title="Regulatory Requirements (CARs / REGS)"
            description="Regulations & standards relevant to AME licensing and maintenance."
            href={`${ROUTES.regs}?from=m`}
            moduleKey="regs.core"
            icon={<ShieldCheck className="h-4 w-4 text-[#0d213f]" />}
          />
        </div>
      </section>

      {/* PROGRESSO — dois blocos fisicamente separados (componente próprio). */}
      <section id="progress" data-space-progress-section className="space-y-3">
        <div>
          <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('spProgressT')}</h2>
          <p className="mt-1 text-sm text-[#64748b]">{t('spProgressD')}</p>
        </div>
        <MSpaceProgress modules={modules} />
      </section>

      {/* Bússola / Compass — entrada única deste mundo (paridade). */}
      <CompassEntryCard
        world="m"
        blurb="Start with Standard Practices — the Airframe and Powerplant guides are free for every account too."
      />

      {/* Acesso: o cartão de desbloqueio/estado de hoje + o cartão do
          espaço com o estado do passe e a porta das compras. */}
      <UnlockCard productId="m" />
      <SpaceAccessCard
        body={space.state === 'active' ? t('spAccessActive') : space.state === 'expired' ? t('spAccessExpired') : t('spAccessFree')}
      />

      {/* Cartão final — esqueleto comum (Alternativa A, 4/dez/2026). */}
      <LicenceStudyNote variant="mes" />
    </div>
  );
}
