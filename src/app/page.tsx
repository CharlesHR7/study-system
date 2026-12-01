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
  Users,
  Newspaper,
  Landmark,
  Wrench,
  GraduationCap,
  Plane,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, LanguageSwitcher } from '@/lib/i18n';
import { ONE_TIME_PRICE, REGULAR_PRICE } from '@/lib/checkoutClient';
import { getFamily } from '@/lib/families';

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

export default function HomePage() {
  const { t } = useLang();
  // Preços da vitrine saem do registro único (lib/families via
  // checkoutClient) — estágio 0 do Esqueleto da Vitrine: corrigir um
  // preço é corrigir num lugar só, a landing acompanha sozinha.
  const famSample = getFamily('fam').products[0];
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
                {t('hmBadgeHouse')}
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
                {t('hmH1a')}
                <span className="block text-[#fbbf24]">{t('hmH1b')}</span>
              </h1>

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
              </div>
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

          {/* The house — every door, live and coming */}
          <div className="mt-12 space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#fbbf24]">
              {t('hmDoorsLabel')}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: GraduationCap, name: 'AME One', sub: t('hmDoorAmeSub') },
                { icon: Plane, name: 'FAA One', sub: t('hmDoorFaaSub') },
                { icon: Wrench, name: 'FAM One', sub: t('hmDoorFamSub') },
                { icon: Users, name: 'Hub One', sub: t('hmDoorHubSub') },
                { icon: Newspaper, name: 'Aviation News', sub: t('hmDoorNewsSub') },
                { icon: Landmark, name: 'History of Aviation', sub: t('hmDoorHistSub') },
                { icon: BookOpen, name: 'Reference Library', sub: t('hmDoorLibSub') },
              ].map((d) => (
                <div
                  key={d.name}
                  className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/5 p-4"
                >
                  <div className="h-10 w-10 rounded-2xl border border-white/12 bg-white/10 flex items-center justify-center shrink-0">
                    <d.icon className="h-5 w-5 text-[#fbbf24]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{d.name}</div>
                    <div className="text-sm text-white/70">{d.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What's coming — future doors, shown but not open */}
          <div className="mt-10 space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
              {t('hmComingLabel')}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { emblem: '/emblems/anac.png', name: 'ANAC One', sub: t('hmDoorAnacSub') },
                { emblem: '/emblems/easa.png', name: 'EASA One', sub: t('hmDoorEasaSub') },
              ].map((d) => (
                <div
                  key={d.name}
                  className="flex items-start gap-3 rounded-2xl border border-dashed border-white/25 bg-white/[0.03] p-4"
                >
                  <Image
                    src={d.emblem}
                    alt={d.name}
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 opacity-75 saturate-[.55]"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-white/85">{d.name}</span>
                      <span className="rounded-full border border-dashed border-white/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/55">
                        {t('hmComingSoon')}
                      </span>
                    </div>
                    <div className="mt-1 text-sm text-white/55">{d.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 md:grid-cols-4">
            {[
              ['2,941', t('hmStatQuestions')],
              ['8', t('hmStatLicences')],
              ['1,166', t('hmStatFam')],
              ['100%', t('hmStatLogbook')],
            ].map(([num, label]) => (
              <div key={label} className="text-center md:text-left">
                <div className="font-mono text-xl font-bold text-[#fbbf24] md:text-2xl">{num}</div>
                <div className="text-xs text-white/65">{label}</div>
              </div>
            ))}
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

        {/* Pricing */}
        <section className="space-y-6">
          <SectionTitle
            eyebrow={t('hmPlanExamples')}
            title={
              <>
                {t('hmPlansTitleA')} <span className="text-[#d97706]">{t('hmPlansTitleB')}</span>
              </>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start">
            <PlanCard
              title={t('hmPlanLicence')}
              price={ONE_TIME_PRICE.m}
              regularPrice={REGULAR_PRICE.m}
              save={t('prSaveLicence')}
              subtitle={t('prSub99')}
              monthly={t('prOrMonthly1199')}
              features={[t('prF1'), t('prF2'), t('prF3'), t('prF4')]}
            />
            <PlanCard
              title={t('hmPlanBundle')}
              price={ONE_TIME_PRICE.bundle}
              regularPrice={REGULAR_PRICE.bundle}
              save={t('prSaveBundle')}
              subtitle={t('prSub199')}
              monthly={t('prOrMonthly2199')}
              highlight
              features={[t('prF5'), t('prF6'), t('prF7'), t('prF8')]}
            />
            <PlanCard
              title={t('hmPlanRegs')}
              price={ONE_TIME_PRICE.regs}
              regularPrice={REGULAR_PRICE.regs}
              save={t('prSaveSmall')}
              subtitle={t('prSub39')}
              monthly={t('prOrMonthly499')}
              features={[t('prF9'), t('prF10'), t('prF11')]}
            />
            <PlanCard
              title={t('hmPlanBalloons')}
              price={ONE_TIME_PRICE.balloons}
              regularPrice={REGULAR_PRICE.balloons}
              save={t('prSaveSmall')}
              subtitle={t('prSub39')}
              monthly={t('prOrMonthly499')}
              features={[t('prF12'), t('prF2'), t('prF11')]}
            />
            <PlanCard
              title={t('hmPlanLogbook')}
              price={`${ONE_TIME_PRICE.logbook} ${t('prPerYear')}`}
              subtitle={t('prSubLogbook')}
              features={[t('prF13'), t('prF14'), t('prF15')]}
            />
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
