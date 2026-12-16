'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ShieldCheck,
  Layers,
  ClipboardList,
  Check,
  BookOpen,
  PenLine,
  FileCheck2,
  Gift,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, LanguageSwitcher, type DictKey } from '@/lib/i18n';
import { ONE_TIME_PRICE } from '@/lib/checkoutClient';
import {
  FAMILIES,
  getFamily,
  licenceProducts,
  familyUniqueQuestions,
  famFamiliarizationQuestions,
  parsePrice,
  fmtPrice,
  type Family,
  type FamilyId,
} from '@/lib/families';
import { DoorCard } from '@/components/chooser/DoorCard';
import CommunityStats from '@/components/community/CommunityStats';

import { Button } from '@/components/ui/button';
import { CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GlassCard } from '@/components/ui/glass';

function Feature({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-2 text-sm text-[#334155]">
      <Check className="h-4 w-4 text-[#d97706] shrink-0 mt-0.5" />
      <span>{children}</span>
    </div>
  );
}

function PlanCard({
  title,
  price,
  regularPrice,
  save,
  subtitle,
  monthly,
  features,
  highlight,
}: {
  title: string;
  price: string;
  regularPrice?: string;
  save?: string;
  subtitle: string;
  monthly?: string;
  features: string[];
  highlight?: boolean;
}) {
  return (
    <GlassCard className={highlight ? 'ring-2 ring-[#f59e0b]' : ''}>
      <CardHeader className="space-y-2 px-7 pt-7">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-[#0d213f]">{title}</CardTitle>
          {save ? (
            <span className="shrink-0 rounded-full bg-[#f59e0b] px-2.5 py-1 text-xs font-bold text-[#111827]">
              {save}
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-mono text-3xl font-bold text-[#0d213f]">{price}</span>
          {regularPrice ? (
            <s className="text-base font-medium text-[#94a3b8]">{regularPrice}</s>
          ) : null}
        </div>
        <CardDescription className="text-[#64748b]">{subtitle}</CardDescription>
        {monthly ? (
          <div className="text-sm font-semibold text-[#b45309]">{monthly}</div>
        ) : null}
      </CardHeader>
      <CardContent className="space-y-2.5 px-7 pb-7">
        {features.map((f) => (
          <Feature key={f}>{f}</Feature>
        ))}
      </CardContent>
    </GlassCard>
  );
}

function SectionTitle({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="space-y-2 max-w-2xl">
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#d97706]">
        {eyebrow}
      </div>
      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#0d213f]">
        {title}
      </h2>
      {sub && <p className="text-[#64748b]">{sub}</p>}
    </div>
  );
}

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** Fim do período fundador (31/mai/2027): até lá a vitrine lê os
 *  preços `founding` do registro; depois, os `regular` — a
 *  linha-âncora e as faixas de família se corrigem sozinhas na
 *  virada (design 3.5), sem ninguém editar a landing. */
const FOUNDING_END = new Date('2027-05-31T23:59:59');

function foundingActive(): boolean {
  return new Date() <= FOUNDING_END;
}

/** Menor passe avulso da família (só produtos-licença: sem bundle,
 *  sem logbook), ao preço vigente (fundador ou regular). */
function familyFromPrice(family: Family, lang: 'en' | 'pt' | 'es' | 'fr'): string {
  const active = foundingActive();
  const values = licenceProducts(family)
    .filter((p) => p.oneTime)
    .map((p) =>
      parsePrice(active ? p.oneTime!.founding : (p.oneTime!.regular ?? p.oneTime!.founding)),
    );
  return fmtPrice(Math.min(...values), lang);
}

const REG_KEY: Partial<Record<FamilyId, DictKey>> = {
  ame: 'pvRegAme',
  faa: 'pvRegFaa',
  anac: 'pvRegAnac',
  easa: 'pvRegEasa',
};

const DOOR_SUB_KEY: Partial<Record<FamilyId, DictKey>> = {
  ame: 'hmDoorAmeSub',
  faa: 'hmDoorFaaSub',
  anac: 'hmDoorAnacSub',
  easa: 'hmDoorEasaSub',
};

/**
 * Faixa de família da landing (design 3.4): a mesma verdade do
 * cartão-família do Overview do /pricing, em densidade menor —
 * medalhão, linha da agência, contagens reais do registro, "a
 * partir de" computado e UM link pro painel da família no
 * /pricing. Família 'coming' NÃO ganha faixa de venda.
 */
function FamilyStrip({ family }: { family: Family }) {
  const { t, lang } = useLang();
  const fmtNum = (n: number) =>
    new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA').format(n);
  const licences = licenceProducts(family);
  const counts = `${licences.length} ${t(family.id === 'faa' ? 'pvExams' : 'pvLicences')} · ${fmtNum(familyUniqueQuestions(family))} ${t('pvQuestions')}`;
  const regKey = REG_KEY[family.id];
  return (
    <div className="flex flex-col gap-4 rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <Image
          src={family.emblem}
          alt={family.name}
          width={48}
          height={48}
          className="h-12 w-12 shrink-0"
        />
        <div>
          <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
            {family.name}
          </div>
          {regKey ? <div className="text-sm text-[#64748b]">{t(regKey)}</div> : null}
        </div>
      </div>
      <div className="text-sm font-medium text-[#334155] sm:ml-auto sm:text-right">
        {counts}
        <span className="mt-0.5 block font-mono text-base font-bold text-[#0d213f]">
          {fill(t('pvPassesFrom'), { price: familyFromPrice(family, lang) })}
        </span>
      </div>
      <Button asChild className="shrink-0 rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
        <Link href={`${ROUTES.pricing}#${family.id}`} className="flex items-center gap-2">
          {fill(t('pvSeePlans'), { family: family.name })} <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}

export default function HomePage() {
  const { t, lang } = useLang();
  // Preços da vitrine saem do registro único (lib/families via
  // checkoutClient) — estágio 0 do Esqueleto da Vitrine: corrigir um
  // preço é corrigir num lugar só, a landing acompanha sozinha.
  const famSample = getFamily('fam').products[0];

  // Estágio 4: a landing inteira lê o registro. Famílias de licença
  // (o FAM é linha de cursos, não de licença) e os números que a
  // página mostra são COMPUTADOS — nenhum número digitado à mão.
  const licenceFamilies = FAMILIES.filter((f) => f.status === 'live' && f.id !== 'fam');
  const licenceDoors = FAMILIES.filter((f) => f.id !== 'fam');
  // Agregados honestos (D14-01/D14-02, 14/dez/2026): o total de exame
  // soma questões ÚNICAS por família (o EASA não conta os módulos
  // partilhados uma vez por trilho) e a faixa FAM conta só
  // familiarização — os cursos Training não são FAM.
  const examQuestions = licenceFamilies.reduce((s, f) => s + familyUniqueQuestions(f), 0);
  const licenceCount = licenceFamilies.reduce((s, f) => s + licenceProducts(f).length, 0);
  const famQuestions = famFamiliarizationQuestions();
  const fmtNum = (n: number) =>
    new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA').format(n);

  // Linha-âncora de preço (design 3.5): o menor passe avulso das
  // famílias no ar, computado do registro ao preço vigente. Mora
  // sob os CTAs, em mono âmbar — e NÃO é clicável (um controle por
  // destino: quem clica é o CTA).
  const anchorValues = licenceFamilies.flatMap((f) =>
    licenceProducts(f)
      .filter((p) => p.oneTime)
      .map((p) =>
        parsePrice(foundingActive() ? p.oneTime!.founding : (p.oneTime!.regular ?? p.oneTime!.founding)),
      ),
  );
  const anchorLine = [
    fill(t('hmAnchorFrom'), { price: fmtPrice(Math.min(...anchorValues), lang) }),
    ...(foundingActive() ? [t('hmAnchorFounding')] : []),
  ].join(' · ');
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1e3a]">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link href={ROUTES.landing} className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl border border-white/14 bg-white/10 flex items-center justify-center overflow-hidden">
              <Image src="/home/logo.svg" alt="HANGAR 101" width={26} height={26} priority />
            </div>

            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">HANGAR 101</div>
              <div className="text-[11px] text-white/70">
                {t('hmTagline')}
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <Link className="hover:text-white" href={ROUTES.pricing}>
              {t('hmPricing')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.instructions}>
              {t('hmInstructions')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.about}>
              {t('hmAbout')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.help}>
              {t('hmHelp')}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              asChild
              variant="outline"
              className="rounded-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href={ROUTES.login}>{t('prSignIn')}</Link>
            </Button>
            <Button asChild className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
              <Link href={ROUTES.register} className="flex items-center gap-2">
                {t('prCreate')} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero — navy blueprint band */}
      <section className="blueprint-navy text-white">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 md:pt-16 md:pb-10">
          <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                <ShieldCheck className="h-4 w-4" />
                {t('hmBadgeFree')}
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
                {t('hmH1a')}
                <span className="block text-[#fbbf24]">{t('hmH1b')}</span>
              </h1>

              {/* Frase-padrão da casa (dono, 4/dez/2026) — promessa
                  pública de qualidade, logo abaixo do H1. */}
              <p className="max-w-2xl border-l-2 border-[#f59e0b] pl-3 text-sm italic leading-relaxed text-white/85 md:text-base">
                {t('hmPromise')}
              </p>

              <p className="text-white/75 md:text-lg max-w-2xl">
                {t('hmHero')}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
                  <Link href={ROUTES.register} className="flex items-center gap-2">
                    {t('hmStart')} <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-2 border-white/60 bg-white/5 font-semibold text-white shadow-none hover:border-white hover:bg-white/15 hover:text-white"
                >
                  <Link href={ROUTES.pricing}>{t('hmSeePricing')}</Link>
                </Button>

                {/* Amostra pública sem registo (16/dez/2026): a porta
                    de entrada gratuita — 10 questões reais AME com
                    feedback imediato, antes de qualquer conta. */}
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-2 border-[#f59e0b]/70 bg-[#f59e0b]/10 font-semibold text-[#fde68a] shadow-none hover:border-[#f59e0b] hover:bg-[#f59e0b]/20 hover:text-[#fef3c7]"
                >
                  <Link href={ROUTES.sampleQuiz}>{t('sqHeroCta')}</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-2 border-white/40 bg-white/5 font-semibold text-white shadow-none hover:border-white/70 hover:bg-white/10 hover:text-white"
                >
                  <Link href={ROUTES.handbook}>{t('pbBandTitle')}</Link>
                </Button>
              </div>

              {/* Linha-âncora de preço — computada do registro
                  (design 3.5); texto, nunca botão. */}
              <p className="font-mono text-xs font-semibold leading-relaxed text-[#fbbf24] md:text-sm">
                {anchorLine}
              </p>

              {/* Garantias junto aos CTAs (ordem do dono, 14/dez/2026
                  — «deixar isso claro já na landing»): o nível
                  gratuito que se liga no registo e a garantia de
                  reembolso de 7 dias. São factos já vigentes
                  (insMayP · Termos tmS4P3 · FAQ hpFaq4/5); aqui só
                  ganham visibilidade na entrada — fecha a lacuna de
                  comunicação nº 1 (a entrada não dizia que o
                  gratuito começa no registo). */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex gap-3 rounded-2xl border border-white/15 bg-white/5 p-4">
                  <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#fbbf24]" />
                  <div>
                    <div className="text-sm font-bold text-white">{t('hmGuarFreeT')}</div>
                    <p className="mt-1 text-sm leading-relaxed text-white/70">
                      {t('hmGuarFreeP')}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 rounded-2xl border border-white/15 bg-white/5 p-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#fbbf24]" />
                  <div>
                    <div className="text-sm font-bold text-white">{t('hmGuarRefundT')}</div>
                    <p className="mt-1 text-sm leading-relaxed text-white/70">
                      {t('hmGuarRefundP')}
                    </p>
                  </div>
                </div>
              </div>

              {/* NF-02 (dono, 3/dez): contadores públicos da comunidade
                  — números reais de /api/community/stats; o componente
                  esconde-se em caso de erro. */}
              <CommunityStats variant="dark" />
            </div>

            {/* Mascot */}
            <div className="relative mx-auto w-full max-w-sm md:max-w-none">
              <div className="overflow-hidden rounded-[28px] border border-white/15 bg-white/5 shadow-2xl">
                <Image
                  src="/mascot.webp"
                  alt={t('hmMascotAlt')}
                  width={880}
                  height={880}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#f59e0b] px-4 py-1.5 text-xs font-bold text-[#111827] shadow-lg">
                HANGAR 101
              </div>
            </div>
          </div>

          {/* The doors — the SAME DoorCard as the lobby (design
              3.2): licence doors in registry order, with the
              live/coming state read from the registry. Flipping a
              family's status in lib/families lights its door here —
              no redesign, no second "coming" row. */}
          <div className="mt-12 space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#fbbf24]">
              {t('hmDoorsLabel')}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {licenceDoors.map((f) => (
                <DoorCard
                  key={f.id}
                  emblem={f.emblem}
                  name={f.name}
                  line={t(DOOR_SUB_KEY[f.id] ?? 'hmDoorAmeSub')}
                  status={f.status}
                />
              ))}
            </div>
          </div>

          {/* Beyond the licence — the house lines (FAM, Hub) */}
          <div className="mt-8 space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#fbbf24]">
              {t('hmBeyondLabel')}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <DoorCard
                emblem={getFamily('fam').emblem}
                name={getFamily('fam').name}
                line={t('hmDoorFamSub')}
                status="live"
              />
              <DoorCard
                emblem="/emblems/hub.png"
                name="Hub One"
                line={t('hmDoorHubSub')}
                status="live"
              />
            </div>
          </div>

          {/* Editorial row — News, History, Library & Support, in
              the lobby's own layout (they are not licence doors and
              do not compete with the grid above). */}
          <div className="mt-8 space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
              {t('hmEditorialLabel')}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <DoorCard
                emblem="/emblems/news.png"
                name="Aviation News"
                line={t('hmDoorNewsSub')}
                status="none"
              />
              <DoorCard
                emblem="/emblems/history.png"
                name="History of Aviation"
                line={t('hmDoorHistSub')}
                status="none"
              />
              <DoorCard
                emblem="/emblems/library.png"
                name="Reference Library"
                line={t('hmDoorLibSub')}
                status="none"
              />
            </div>
          </div>

          {/* Stats strip — COMPUTED from the registry + banks
              (design 3.3): the numbers correct themselves as banks
              grow and families launch. The 4th cell is not a
              number: the logbook becomes the seal "included in
              every pass" instead of the old fake "100%" metric. */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 md:grid-cols-4">
            {[
              [fmtNum(examQuestions), t('hmStatQuestions')],
              [String(licenceCount), t('hmStatLicences')],
              [fmtNum(famQuestions), t('hmStatFam')],
            ].map(([num, label]) => (
              <div key={label} className="text-center md:text-left">
                <div className="font-mono text-xl font-bold text-[#fbbf24] md:text-2xl">{num}</div>
                <div className="text-xs text-white/65">{label}</div>
              </div>
            ))}
            <div className="text-center md:text-left">
              <div className="flex justify-center md:justify-start">
                <Check className="h-6 w-6 text-[#fbbf24] md:h-7 md:w-7" />
              </div>
              <div className="mt-0.5 text-xs font-semibold text-white/85">
                {t('hmStatLogbookSeal')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-10 md:py-14 space-y-14">
        {/* How it works */}
        <section className="space-y-6">
          <SectionTitle
            eyebrow={t('hmHowEyebrow')}
            title={
              <>
                {t('hmHowTitleA')} <span className="text-[#d97706]">{t('hmHowTitleB')}</span>
              </>
            }
            sub={t('hmHowSub')}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                step: t('hmStep1'),
                text: t('hmStep1Text'),
              },
              {
                icon: PenLine,
                step: t('hmStep2'),
                text: t('hmStep2Text'),
              },
              {
                icon: FileCheck2,
                step: t('hmStep3'),
                text: t('hmStep3Text'),
              },
            ].map((s) => (
              <GlassCard key={s.step} className="p-6 space-y-3">
                <div className="h-11 w-11 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
                  <s.icon className="h-5 w-5 text-[#fbbf24]" />
                </div>
                <div className="font-bold text-[#0d213f]">{s.step}</div>
                <p className="text-sm text-[#64748b]">{s.text}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Families — one strip per LIVE licence family, generated
            from the registry (design 3.4). This replaces the
            hand-written AME plan cards that used to live here (and
            ignored the FAA): each strip carries the family's real
            counts and "from" price, and ONE link into its /pricing
            panel. Coming families get no sales strip — they are
            already in the hero's door row as "coming soon". */}
        <section className="space-y-6">
          <SectionTitle
            eyebrow={t('hmPlanExamples')}
            title={
              <>
                {t('hmPlansTitleA')} <span className="text-[#d97706]">{t('hmPlansTitleB')}</span>
              </>
            }
          />
          <div className="space-y-4">
            {licenceFamilies.map((f) => (
              <FamilyStrip key={f.id} family={f} />
            ))}
          </div>
          <p className="text-sm font-medium text-[#b45309]">
            {t('foundingEndsNote')}
          </p>
        </section>

        {/* Why it works */}
        <section className="grid gap-4 md:grid-cols-3">
          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-[#0b1e3a]" />
              </div>
              <div>
                <div className="text-[#0d213f] font-semibold">{t('hmExamStruct')}</div>
                <div className="text-sm text-[#64748b]">{t('hmExamStructSub')}</div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] flex items-center justify-center">
                <Layers className="h-5 w-5 text-[#0b1e3a]" />
              </div>
              <div>
                <div className="text-[#0d213f] font-semibold">{t('hmGating')}</div>
                <div className="text-sm text-[#64748b]">{t('hmGatingSub')}</div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] flex items-center justify-center">
                <ClipboardList className="h-5 w-5 text-[#0b1e3a]" />
              </div>
              <div>
                <div className="text-[#0d213f] font-semibold">{t('hmProfLog')}</div>
                <div className="text-sm text-[#64748b]">{t('hmProfLogSub')}</div>
              </div>
            </div>
          </GlassCard>
        </section>

        {/* Logbook spotlight */}
        <section className="grid gap-6 md:grid-cols-[1fr_auto] items-center rounded-[28px] border border-[#d7dee8] bg-white p-6 md:p-8">
          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#d97706]">
              {t('hmLogEyebrow')}
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0d213f]">
              {t('hmLogTitleA')}{' '}
              <span className="text-[#d97706]">{t('hmLogTitleB')}</span>
            </h2>
            <p className="text-[#64748b] max-w-2xl">
              {t('hmLogBody')}
            </p>
          </div>
          <div className="text-center md:text-right space-y-2">
            <div className="font-mono text-3xl font-bold text-[#0d213f]">
              {ONE_TIME_PRICE.logbook}<span className="text-base text-[#64748b]">{t('prPerYear')}</span>
            </div>
            <div className="text-xs text-[#64748b]">{t('hmLogIncluded')}</div>
            <Button asChild className="rounded-full bg-[#0b1e3a] text-white hover:bg-[#122e56]">
              <Link href={ROUTES.pricing}>{t('hmLogCta')}</Link>
            </Button>
          </div>
        </section>

        {/* FAM One — separate product line */}
        <section className="space-y-6">
          <SectionTitle
            eyebrow={t('hmFamEyebrow')}
            title={
              <>
                {t('hmFamTitleA')}{' '}
                <span className="text-[#d97706]">{t('hmFamTitleB')}</span>
              </>
            }
            sub={t('hmFamSub')}
          />
          <p className="text-xs font-medium text-[#92400e]">
            {t('fmNotCertShort')}
          </p>
          <div className="grid gap-6 md:grid-cols-[1fr_auto] items-start">
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  [t('hmFamAmeTitle'), t('hmFamAmeText')],
                  [t('hmFamStudentTitle'), t('hmFamStudentText')],
                ].map(([h, p]) => (
                  <div key={h} className="rounded-2xl border border-[#d7dee8] bg-white p-5 space-y-1">
                    <div className="font-bold text-[#0d213f]">{h}</div>
                    <p className="text-sm text-[#64748b]">{p}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
                  <Link href={ROUTES.fam} className="flex items-center gap-2">
                    {t('hmFamExplore')} <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-[#0b1e3a] text-[#0b1e3a] hover:bg-[#0b1e3a] hover:text-white"
                >
                  <Link href={ROUTES.register}>{t('hmFamSample')}</Link>
                </Button>
              </div>
            </div>
            <div className="w-full md:w-[380px]">
              <PlanCard
                title={t('hmFamCardTitle')}
                price={famSample.oneTime!.founding}
                regularPrice={famSample.oneTime!.regular}
                save={t('prSaveSmall')}
                subtitle={t('hmFamCardSub')}
                highlight
                features={[
                  t('hmFamF1'),
                  t('hmFamF2'),
                  t('hmFamF3'),
                  t('hmFamF4'),
                ]}
              />
              <p className="mt-3 text-sm font-medium text-[#b45309]">
                {t('foundingEndsNote')}
              </p>
            </div>
          </div>
        </section>

        {/* Hub One teaser */}
        <section className="flex flex-wrap items-center gap-4 rounded-[28px] border-2 border-dashed border-[#d7dee8] bg-[#f7f8fa] p-6 md:p-8">
          <div className="flex items-center gap-4">
            <Image
              src="/emblems/hub.png"
              alt="Hub One"
              width={48}
              height={48}
              className="h-12 w-12 shrink-0"
              aria-hidden
            />
            <div>
              <div className="font-extrabold text-[#0d213f]">
                Hub One <span className="ml-1 rounded-full bg-[#fef3c7] px-2 py-0.5 text-[11px] font-bold text-[#92400e]">{t('hmHubSoon')}</span>
              </div>
              <p className="text-sm text-[#64748b] max-w-xl">
                {t('hmHubTeaser')}
              </p>
              <p className="mt-1 font-bold text-[#0d213f] max-w-xl">
                {t('hmHubInvite')}
              </p>
            </div>
          </div>
          <Button asChild className="rounded-full bg-[#0b1e3a] text-white hover:bg-[#132c52] md:ml-auto">
            <Link href={ROUTES.register} className="flex items-center gap-2">
              {t('hmHubJoin')} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </section>

        {/* Final CTA */}
        <section className="text-center space-y-4 py-4">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#0d213f]">
            {t('hmCtaTitleA')} <span className="text-[#d97706]">{t('hmCtaTitleB')}</span>
          </h2>
          <p className="text-[#64748b]">
            {t('hmCtaBody')}
          </p>
          <Button asChild size="lg" className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
            <Link href={ROUTES.register} className="flex items-center gap-2">
              {t('hmStart')} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </section>
      </main>

      {/* Footer — navy band */}
      <footer className="bg-[#0b1e3a]">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-[#cbd5e1]">
          <div>
            © {new Date().getFullYear()} HANGAR 101 — {t('hmFooter')}
          </div>
          <div className="flex items-center gap-4">
            <Link className="hover:text-white" href={ROUTES.terms}>
              {t('prTerms')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.privacy}>
              {t('prPrivacy')}
            </Link>
            <Link className="hover:text-white" href={ROUTES.feedback}>
              {t('hmFeedback')}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
