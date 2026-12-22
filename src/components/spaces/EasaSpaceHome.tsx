'use client';

// src/components/spaces/EasaSpaceHome.tsx
//
// LEARNING SPACE EASA — estado honesto sem progresso (Etapa 3 do
// redesign, 16/dez/2026; mock auditoria/mock-limpeza-2026-12-16/
// espaco-easa.html; veredicto §8.4; checklist (iv)): a mesma concha
// do espaço AME M aplicada às quatro trilhas, MAS sem registo de
// progresso no servidor: próximo passo = primeiro módulo ABERTO
// (moduleFlags), módulos abertos com as suas rotas reais, módulos
// por abrir mostrados como incluídos no passe, e a secção de
// progresso é o cartão honesto — SEM gráfico, SEM percentagens,
// SEM placeholders zerados. O registo de progresso EASA no servidor
// NÃO faz parte deste programa (follow-on nomeado).
// SEPARADORES REAIS (dono, 21/dez/2026): como no espaço M, cada
// separador é uma vista isolada endereçável pelo hash (os hashes
// antigos #next-step/#modules/#progress abrem o separador certo);
// Prática e Testes mostram os módulos, que é onde a prática e os
// testes vivem — nenhum número inventado.
// Paridade de destinos com as antigas homes de trilha: cartão de
// desbloqueio/em-construção, todos os módulos com as suas rotas e
// a nota EASA — guarda scripts/test-redesign-stage3.mjs.

import React from 'react';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';

import ModuleShortcutCard from '@/components/ModuleShortcutCard';
import UnlockCard from '@/components/student/UnlockCard';
import { SpaceAccessCard, SpaceBreadcrumb, SpaceHeader, SpaceTabs, useSpaceTab } from '@/components/spaces/SpaceChrome';
import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { easaModuleStatus, getEasaTrack, trackAvailability, type EasaLicenceId } from '@/lib/easa';
import { getFamily } from '@/lib/families';
import type { UserSpace } from '@/lib/spacesServer';

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

const NAME_KEY: Record<EasaLicenceId, DictKey> = {
  'easa-a': 'apEasaAName',
  'easa-b1': 'apEasaB1Name',
  'easa-b2': 'apEasaB2Name',
  'easa-b3': 'apEasaB3Name',
};
const DESC_KEY: Record<EasaLicenceId, DictKey> = {
  'easa-a': 'apEasaADesc',
  'easa-b1': 'apEasaB1Desc',
  'easa-b2': 'apEasaB2Desc',
  'easa-b3': 'apEasaB3Desc',
};

type EasaTab = 'overview' | 'modules' | 'practice' | 'tests' | 'progress';
const HASH_TO_TAB: Record<string, EasaTab> = {
  'next-step': 'overview',
  overview: 'overview',
  modules: 'modules',
  practice: 'practice',
  tests: 'tests',
  progress: 'progress',
};
const TAB_TO_HASH: Record<EasaTab, string> = {
  overview: 'next-step',
  modules: 'modules',
  practice: 'practice',
  tests: 'tests',
  progress: 'progress',
};

export default function EasaSpaceHome({ space, licenceId }: { space: UserSpace; licenceId: EasaLicenceId }) {
  const { t } = useLang();
  const [tab, select] = useSpaceTab(HASH_TO_TAB, TAB_TO_HASH, 'overview');
  const track = getEasaTrack(licenceId)!;
  const familyLive = getFamily('easa').status === 'live';
  const avail = trackAvailability(licenceId);
  const firstOpen = avail.available[0] ?? null;
  const nameKey = NAME_KEY[licenceId];

  const statusBadge = (moduleId: string) =>
    easaModuleStatus(licenceId, moduleId as never) === 'active' ? t('pvLive') : t('spEasaComingIncluded');

  // Grelha de módulos gerada do registo da trilha (lib/easa):
  // abertos com rota real; por abrir com o estado real das flags e
  // a etiqueta de incluídos no passe. É o conteúdo dos separadores
  // Módulos, Prática e Testes — a prática e os testes vivem dentro
  // de cada módulo.
  const modulesGrid = () => (
    <div className="grid gap-3 md:grid-cols-2">
      {track.modules.map((m) => (
        <ModuleShortcutCard
          key={m.id}
          title={t(('easaM' + m.number + 'Name') as DictKey)}
          description={fill(t('easaModuleLine'), { q: m.examQuestions, min: m.examMinutes }) + (m.examNote ? ` ${m.examNote}` : '')}
          href={ROUTES.module(licenceId, m.id)}
          moduleKey={`${licenceId}.${m.id}`}
          badgeText={statusBadge(m.id)}
          icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
        />
      ))}
      {/* Logbook de experiência prática Part-66 (22/dez/2026): a
          página e os registos são gratuitos, como nos logbooks AME;
          imprimir/signatários/pedidos destravam com a flag `logbook`
          do passe desta trilha ou com o plano avulso. Texto em
          inglês, como a própria página do logbook. */}
      <ModuleShortcutCard
        title="Part-66 Experience Logbook"
        description="Record your practical experience against the Appendix II to AMC to Part-66 task list. Recording is free; printing and signatories unlock with the track pass or the standalone Logbook plan."
        href={ROUTES.licenseLogbook(licenceId)}
        moduleKey={`${licenceId}.logbook`}
        badgeText={t('pvLive')}
        icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
      />
    </div>
  );

  return (
    <div className="space-y-6">
      <SpaceBreadcrumb
        crumbs={[
          { label: t('sbStudentHome'), href: ROUTES.appHome },
          { label: t('sbMyHangar'), href: ROUTES.myHangar },
          { label: 'EASA One', href: ROUTES.easa },
          { label: t(nameKey) },
        ]}
      />

      <SpaceHeader
        emblem={space.def.emblem}
        name={space.def.name}
        meta={
          <>
            {t(DESC_KEY[licenceId])} {track.subcategories}
          </>
        }
        state={space.state}
        extraChips={
          <span className="rounded-full bg-[#e2e8f0] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#475569]">
            {t('spNotTrackedChip')}
          </span>
        }
      />

      <SpaceTabs
        label={track.name}
        tabs={[
          { labelKey: 'spOverview', href: '#next-step', active: tab === 'overview', onSelect: () => select('overview') },
          { labelKey: 'spModules', href: '#modules', active: tab === 'modules', onSelect: () => select('modules') },
          { labelKey: 'spPractice', href: '#practice', active: tab === 'practice', onSelect: () => select('practice') },
          { labelKey: 'spTests', href: '#tests', active: tab === 'tests', onSelect: () => select('tests') },
          { labelKey: 'spProgress', href: '#progress', active: tab === 'progress', onSelect: () => select('progress') },
        ]}
      />

      {tab === 'overview' && (
        <>
          {/* PRÓXIMO PASSO — primeiro módulo ABERTO da trilha (flags
              reais). Sem dados de actividade: nenhuma retoma inventada. */}
          <section id="next-step" data-space-next-step className="rounded-[26px] border-2 border-[#f59e0b] bg-[#fff8e6] p-6 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#92400e]">{t('spNextStep')}</div>
            {firstOpen ? (
              <>
                <div className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0d213f]">
                  {fill(t('spEasaStart'), { n: firstOpen.number, title: firstOpen.title })}
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">{t('spEasaNextD')}</p>
                <Link
                  href={ROUTES.module(licenceId, firstOpen.id)}
                  className="mt-4 inline-flex h-11 items-center rounded-xl bg-[#f59e0b] px-5 text-sm font-bold text-[#0d213f] transition hover:bg-[#fbbf24]"
                >
                  {fill(t('spEasaOpenModule'), { n: firstOpen.number })} →
                </Link>
              </>
            ) : (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">{t('spEasaNextD')}</p>
            )}
          </section>

          {/* Desbloqueio (família 'live') ou Em construção ('coming') — paridade. */}
          {familyLive ? (
            <UnlockCard productId={licenceId} />
          ) : (
            <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <h3 className="font-display text-base font-extrabold tracking-tight text-[#0d213f]">
                {t('easaBuildingTitle')}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">{t('easaBuildingBody')}</p>
            </section>
          )}

          <SpaceAccessCard
            body={
              space.state === 'active'
                ? fill(t('spEasaAccessActive'), { track: t(nameKey) })
                : fill(t('spEasaAccessFree'), { track: t(nameKey) })
            }
          />

          {/* Nota obrigatória: preparação; quem licencia é a autoridade.
              Cartão no MODELO NOVO (21/dez/2026); textos verbatim. */}
          <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-extrabold tracking-tight text-[#0d213f]">
              {t('easaNoteTitle')}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#334155]">{t('easaNoteBody')}</p>
          </section>
        </>
      )}

      {tab === 'modules' && (
        <>
          {/* MÓDULOS — gerados do registo da trilha (lib/easa): abertos
              com rota real; por abrir com o estado real das flags e a
              etiqueta de incluídos no passe. */}
          <section id="modules" data-space-modules className="space-y-2">
            <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('hsYourModules')}</h2>
            <p className="text-sm text-[#64748b]">{t('spEasaModulesD')}</p>
            <p className="text-sm text-[#334155]">
              {fill(t('easaAvailSummary'), { available: avail.available.length, total: avail.total })}
            </p>
            {modulesGrid()}
          </section>
        </>
      )}

      {tab === 'practice' && (
        <section id="practice" className="space-y-2">
          <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('spPractice')}</h2>
          <p className="text-sm text-[#64748b]">{t('spEasaPracticeD')}</p>
          {modulesGrid()}
        </section>
      )}

      {tab === 'tests' && (
        <section id="tests" className="space-y-2">
          <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('spTests')}</h2>
          <p className="text-sm text-[#64748b]">{t('spEasaTestsD')}</p>
          {modulesGrid()}
        </section>
      )}

      {tab === 'progress' && (
        <>
          {/* PROGRESSO — o cartão honesto: sem gráfico, sem percentagens. */}
          <section id="progress" data-space-progress-honest className="space-y-3">
            <div>
              <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">{t('spEasaProgressT')}</h2>
              <p className="mt-1 text-sm text-[#64748b]">{t('spEasaProgressD')}</p>
            </div>
            <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">{t('spEasaProgressT')}</div>
              <h3 className="mt-1 font-display text-base font-extrabold text-[#0d213f]">{t('spEasaNotTrackedT')}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#64748b]">{t('spEasaNotTrackedD')}</p>
              <p className="mt-3">
                <span className="rounded-full bg-[#e2e8f0] px-2.5 py-1 text-[11px] font-bold text-[#475569]">{t('spEasaNotTrackedChip')}</span>
              </p>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
