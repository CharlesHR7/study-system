'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Compass, ShieldCheck } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import { MONTHLY_PRICE, ONE_TIME_PRICE } from '@/lib/checkoutClient';
import {
  FAMILIES,
  getFamily,
  licenceProducts,
  bundleProduct,
  familyUniqueQuestions,
  minOneTimeFounding,
  type Family,
} from '@/lib/families';
import { FAM_COURSES, isFoundingFreeCourse, isTrainingCourse } from '@/lib/fam/courses';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';
import { Button } from '@/components/ui/button';
import { GlassCard, GlassPanel } from '@/components/ui/glass';

/**
 * /catalog — Catálogo por OBJETIVO (20/dez/2026, pedido do Charles a
 * partir do levantamento Lockwire): o visitante escolhe pela meta —
 * passar na licença, conhecer uma aeronave, ficar mais forte no
 * hangar, construir a carreira — e cada cartão grande diz O QUE É,
 * PRA QUEM, PREÇO e O QUE É GRÁTIS, com os bundles no topo.
 *
 * Página de APRESENTAÇÃO apenas: nenhum preço, entitlement ou
 * checkout novo — preços vêm dos mesmos mapas/registro da vitrine
 * (checkoutClient/families) e cada CTA liga pras páginas de produto
 * e pro /pricing que já existem. Quem já comprou não é afectado:
 * acessos, passes e assinaturas ficam exactamente como estão.
 */

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

const REG_KEY: Partial<Record<Family['id'], DictKey>> = {
  ame: 'pvRegAme',
  faa: 'pvRegFaa',
  anac: 'pvRegAnac',
  easa: 'pvRegEasa',
};

function BigCard({
  title,
  what,
  who,
  price,
  free,
  href,
  cta,
  highlight,
  emblem,
  note,
}: {
  title: string;
  what: string;
  who: string;
  price: string;
  free: string;
  href: string;
  cta: string;
  highlight?: boolean;
  emblem?: string;
  note?: string;
}) {
  return (
    <GlassCard className={highlight ? 'ring-2 ring-[#f59e0b]' : ''}>
      <div className="flex h-full flex-col space-y-3 p-7">
        <div className="flex items-center gap-3">
          {emblem ? (
            <Image src={emblem} alt="" width={44} height={44} className="h-11 w-11" aria-hidden />
          ) : null}
          <div className="text-xl font-bold text-[#0d213f]">{title}</div>
        </div>
        <p className="text-sm text-[#334155]">{what}</p>
        <p className="text-sm text-[#64748b]">{who}</p>
        {note ? (
          <p className="text-xs font-medium leading-relaxed text-[#92400e]">{note}</p>
        ) : null}
        <div className="mt-auto space-y-2 pt-2">
          <div className="font-mono text-2xl font-bold text-[#0d213f]">{price}</div>
          <div className="flex gap-2 text-sm font-medium text-emerald-700">
            <Check className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{free}</span>
          </div>
          <Button asChild className="btn-amber w-full">
            <Link href={href}>
              {cta} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}

function SectionTitle({ title, caption }: { title: string; caption?: string }) {
  return (
    <div className="space-y-1 pt-4">
      <h2 className="text-2xl font-extrabold tracking-tight text-[#0d213f]">{title}</h2>
      {caption ? <p className="max-w-3xl text-sm text-[#64748b]">{caption}</p> : null}
    </div>
  );
}

export default function CatalogPage() {
  const { t, lang } = useLang();
  const fmtNum = (n: number) =>
    new Intl.NumberFormat(
      lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA',
    ).format(n);

  const licenceFamilies = FAMILIES.filter((f) => f.id !== 'fam');
  const fam = getFamily('fam');
  const famCourses = FAM_COURSES.filter((c) => !isTrainingCourse(c));
  const trainingCourses = FAM_COURSES.filter((c) => isTrainingCourse(c));
  const famFrom = minOneTimeFounding(fam);

  const bundlePriceLine = (product: 'bundle' | 'faa-bundle' | 'anac-bundle' | 'easa-bundle') =>
    `${ONE_TIME_PRICE[product]} · ${MONTHLY_PRICE[product]}${t('stPerMonth')}`;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <div className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-10">
        <GlassPanel className="p-8">
          <div className="space-y-3">
            <div className="eyebrow flex items-center gap-2">
              <Compass className="h-4 w-4" />
              {t('ctBadge')}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0d213f] md:text-4xl">
              {t('ctH1')}
            </h1>
            <p className="max-w-2xl text-[#334155]">{t('ctHero')}</p>
            <p className="text-sm font-medium text-[#b45309]">{t('foundingEndsNote')}</p>
          </div>
        </GlassPanel>

        {/* ── Bundles no topo ─────────────────────────────────── */}
        <section className="space-y-4">
          <SectionTitle title={t('ctBundlesT')} caption={t('ctBundlesD')} />
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            <BigCard
              highlight
              title={t('pvBundleAllT')}
              what={t('pvBundleAllF1')}
              who={t('ctBundleWho')}
              price={`${MONTHLY_PRICE['math-bundle']}${t('stPerMonth')}`}
              free={t('pvMathFree')}
              href={ROUTES.pricing}
              cta={t('ctSeePlans')}
            />
            <BigCard
              title={t('hmPlanBundle')}
              what={t('prF5')}
              who={t('ctBundleWho')}
              price={bundlePriceLine('bundle')}
              free={t('ctFreeLicence')}
              href={`${ROUTES.pricing}#ame`}
              cta={t('ctSeePlans')}
            />
            <BigCard
              title={t('pvBundleEnglishT')}
              what={t('pvBundleEnglishF1')}
              who={t('ctBundleWho')}
              price={`${MONTHLY_PRICE['english-bundle']}${t('stPerMonth')}`}
              free={t('pvEnglishFree')}
              href={ROUTES.pricing}
              cta={t('ctSeePlans')}
            />
            <BigCard
              title={t('pvBundleMathT')}
              what={t('pvBundleMathF1')}
              who={t('ctBundleWho')}
              price={`${MONTHLY_PRICE['licence-math-bundle']}${t('stPerMonth')}`}
              free={t('pvMathFree')}
              href={ROUTES.pricing}
              cta={t('ctSeePlans')}
            />
            <BigCard
              title={t('hmPlanFaaBundle')}
              what={t('prFaaB1')}
              who={t('ctBundleWho')}
              price={bundlePriceLine('faa-bundle')}
              free={t('ctFreeLicence')}
              href={`${ROUTES.pricing}#faa`}
              cta={t('ctSeePlans')}
            />
            <BigCard
              title={t('hmPlanAnacBundle')}
              what={t('prAnacB1')}
              who={t('ctBundleWho')}
              price={bundlePriceLine('anac-bundle')}
              free={t('ctFreeLicence')}
              href={`${ROUTES.pricing}#anac`}
              cta={t('ctSeePlans')}
            />
            <BigCard
              title={t('hmPlanEasaBundle')}
              what={t('prEasaB1')}
              who={t('ctBundleWho')}
              price={bundlePriceLine('easa-bundle')}
              free={t('ctFreeLicence')}
              href={`${ROUTES.pricing}#easa`}
              cta={t('ctSeePlans')}
            />
          </div>
        </section>

        {/* ── Objetivo: licença ───────────────────────────────── */}
        <section className="space-y-4">
          <SectionTitle title={t('ctGoalLicencesT')} caption={t('ctGoalLicencesD')} />
          <div className="grid items-stretch gap-6 md:grid-cols-2">
            {licenceFamilies.map((f) => {
              const licences = licenceProducts(f);
              const from = minOneTimeFounding(f);
              const counts =
                f.id === 'faa'
                  ? `${licences.length} ${t('pvExams')} · ${fmtNum(familyUniqueQuestions(f))} ${t('pvQuestions')}`
                  : `${licences.length} ${t('pvLicences')} · ${fmtNum(familyUniqueQuestions(f))} ${t('pvQuestions')}`;
              return (
                <BigCard
                  key={f.id}
                  emblem={f.emblem}
                  title={f.name}
                  what={`${REG_KEY[f.id] ? `${t(REG_KEY[f.id]!)} · ` : ''}${counts}`}
                  who={t('ctGoalLicencesD')}
                  price={from ? fill(t('pvPassesFrom'), { price: from }) : '—'}
                  free={t('ctFreeLicence')}
                  href={`${ROUTES.pricing}#${f.id}`}
                  cta={fill(t('pvSeePlans'), { family: f.name })}
                  note={f.id === 'easa' ? t('hmEasaNote') : undefined}
                />
              );
            })}
            {/* Study Sheets (20/dez/2026): zona Licenças — o passo 1
                do método, incluído em todo o passe e avulso por
                licença. Cartão de apresentação apenas: preços dos
                mesmos mapas (ONE_TIME_PRICE) e CTA pra página do
                produto, como os restantes cartões. */}
            <BigCard
              title="Study Sheets"
              what={t('ctSheetsWhat')}
              who={t('ctSheetsWho')}
              price={ONE_TIME_PRICE['sheets-ame']}
              free={t('ctSheetsFree')}
              href="/study-sheets"
              cta={t('ctSeePlans')}
            />
          </div>
        </section>

        {/* ── Objetivo: aeronave + treinamento ────────────────── */}
        <section className="space-y-4">
          <SectionTitle title={t('ctGoalFamT')} />
          <div className="grid items-stretch gap-6 md:grid-cols-2">
            <BigCard
              emblem={fam.emblem}
              title={fam.name}
              what={t('ctFamWhat')}
              who={t('ctFamWho')}
              price={
                famFrom
                  ? `${famCourses.length} ${t('ctCoursesWord')} · ${fill(t('pvPassesFrom'), { price: famFrom })} · ${t('ctFamValidity')}`
                  : `${famCourses.length} ${t('ctCoursesWord')} · ${t('ctFamValidity')}`
              }
              free={t('ctFamFree')}
              href={`${ROUTES.pricing}#fam`}
              cta={t('pvSeeCourses')}
            />
            <BigCard
              title={t('shTraining')}
              what={t('ctTrainingWhat')}
              who={t('ctTrainingWho')}
              price={`${trainingCourses.length} ${t('ctCoursesWord')} · ${t('ctFreeTag')}`}
              free={t('ctTrainingFree')}
              href={`${ROUTES.pricing}#fam`}
              cta={t('pvSeeAllTrainingCourses')}
            />
          </div>
        </section>

        {/* ── Objetivo: habilidades do hangar ─────────────────── */}
        <section className="space-y-4">
          <SectionTitle title={t('ctGoalSkillsT')} caption={t('ctGoalSkillsD')} />
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
            <BigCard
              title={t('shEnglish')}
              what={t('pvEnglishF1')}
              who={t('ctEnglishWho')}
              price={ONE_TIME_PRICE.english}
              free={t('pvEnglishFree')}
              href="/english-for-mechanics"
              cta={t('hmEnglishCta')}
            />
            <BigCard
              title={t('shMath')}
              what={t('pvMathF1')}
              who={t('ctMathWho')}
              price={ONE_TIME_PRICE.math}
              free={t('pvMathFree')}
              href="/math-for-mechanics"
              cta={t('hmMathCta')}
            />
            <BigCard
              title={t('shMetrology')}
              what={t('pvMetrologyF1')}
              who={t('ctMetrologyWho')}
              price={ONE_TIME_PRICE.metrology}
              free={t('pvMetrologyFree')}
              href="/metrology-for-mechanics"
              cta={t('hmMetrologyCta')}
            />
            {/* Study Sheets com cartão PRÓPRIO também nas
                Habilidades (§8 do levantamento, 20/dez/2026):
                viviam só dentro do objetivo Licenças — quem
                procura habilidade não as encontrava. Mesmo
                cartão/preço da zona Licenças, sem duplicar
                produto nem checkout. */}
            <BigCard
              title="Study Sheets"
              what={t('ctSheetsWhat')}
              who={t('ctSheetsWho')}
              price={ONE_TIME_PRICE['sheets-ame']}
              free={t('ctSheetsFree')}
              href="/study-sheets"
              cta={t('ctSeePlans')}
            />
          </div>
        </section>

        {/* ── Objetivo: carreira ──────────────────────────────── */}
        <section className="space-y-4">
          <SectionTitle title={t('ctGoalCareerT')} />
          <div className="grid items-stretch gap-6 md:grid-cols-2">
            <BigCard
              title={t('hmProfLog')}
              what={t('ctLogbookWhat')}
              who={t('ctLogbookWho')}
              price={ONE_TIME_PRICE.logbook}
              free={fill(t('ctLogbookLine'), { price: ONE_TIME_PRICE.logbook })}
              href={ROUTES.pricing}
              cta={t('ctSeePlans')}
            />
            <BigCard
              title={t('ctCtaGuides')}
              what={t('ctGuidesWhat')}
              who={t('ctGuidesWho')}
              price={t('ctFreeTag')}
              free={t('ctGuidesWhat')}
              href={ROUTES.becomeAme}
              cta={t('ctCtaGuides')}
            />
            {/* Consultoria na zona Carreira do catálogo (§8 do
                levantamento, 20/dez/2026): aparecia na home e
                faltava aqui. Sem página própria hoje — o CTA
                aponta pro contacto da casa, como na home. */}
            <BigCard
              title={t('shConsultT')}
              what={t('shConsultP')}
              who={t('ctConsultWho')}
              price={t('ctConsultPrice')}
              free={t('ctConsultFree')}
              href={ROUTES.feedback}
              cta={t('shConsultCta')}
            />
          </div>
        </section>

        {/* ── Zona: A Casa ────────────────────────────────────── */}
        {/* §8 do levantamento (20/dez/2026): o catálogo dizia
            "everything in one place" mas a zona A Casa não
            existia — Hub One, Biblioteca, Ranking, Revista e
            Handbook tinham ficado de fora. Zona completa aqui,
            com os mesmos destinos da home e do menu House. */}
        <section className="space-y-4">
          <SectionTitle title={t('ctHouseT')} caption={t('ctHouseD')} />
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            <BigCard
              title="Hub One"
              what={t('hmHubTeaser')}
              who={t('ctHouseHubWho')}
              price={t('ctFreeTag')}
              free={t('ctFreeAccount')}
              href={ROUTES.hubOne}
              cta={t('hmHubJoin')}
            />
            <BigCard
              title="Reference Library"
              what={t('hmDoorLibSub')}
              who={t('ctHouseLibWho')}
              price={t('ctFreeTag')}
              free={t('ctFreeAccount')}
              href={ROUTES.library}
              cta={t('ctSeePlans')}
            />
            <BigCard
              title={t('shRankT')}
              what={t('shRankP')}
              who={t('ctHouseRankWho')}
              price={t('ctFreeTag')}
              free={t('ctFreeAccount')}
              href={ROUTES.ranking}
              cta={t('ctSeePlans')}
            />
            <BigCard
              title="Aviation Magazine"
              what={t('mgSub')}
              who={t('ctHouseMagWho')}
              price={t('ctFreeTag')}
              free={t('ctFreeRead')}
              href={ROUTES.aviationHome}
              cta={t('mgOpen')}
            />
            <BigCard
              title={t('pbBandTitle')}
              what={t('pbBandBody')}
              who={t('ctHouseHandWho')}
              price={t('ctFreeTag')}
              free={t('ctHandbookFree')}
              href={ROUTES.handbook}
              cta={t('shHandbookCta')}
            />
          </div>
        </section>

        {/* ── Começar grátis ──────────────────────────────────── */}
        <GlassPanel className="p-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-semibold text-[#0d213f]">
                <ShieldCheck className="h-4 w-4" />
                {t('prFreeTitle')}
              </div>
              <p className="text-sm text-[#334155]">{t('prSubFree')}</p>
            </div>
            <Button asChild className="btn-amber">
              <Link href={ROUTES.register}>
                {t('prCreate')} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </GlassPanel>
      </div>
      <SiteFooter />
    </div>
  );
}
