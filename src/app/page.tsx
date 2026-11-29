'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ShieldCheck,
  Layers,
  Plane,
  Radio,
  ClipboardList,
  Check,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang, LanguageSwitcher } from '@/lib/i18n';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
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
  subtitle,
  features,
  highlight,
}: {
  title: string;
  price: string;
  subtitle: string;
  features: string[];
  highlight?: boolean;
}) {
  return (
    <GlassCard className={highlight ? 'ring-2 ring-[#f59e0b]' : ''}>
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-[#0d213f]">{title}</CardTitle>
          <Badge className="border-[#d7dee8] bg-[#fef3c7] text-[#92400e]" variant="outline">
            {price}
          </Badge>
        </div>
        <CardDescription className="text-[#64748b]">{subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {features.map((f) => (
          <Feature key={f}>{f}</Feature>
        ))}
      </CardContent>
    </GlassCard>
  );
}

export default function HomePage() {
  const { t } = useLang();
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1e3a]">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link href={ROUTES.landing} className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl border border-white/14 bg-white/10 flex items-center justify-center overflow-hidden">
              <Image src="/home/logo.svg" alt="AME ONE" width={26} height={26} priority />
            </div>

            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">AME ONE</div>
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

      {/* Hero — navy blueprint band (Vitrine model) */}
      <section className="blueprint-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] items-start">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                <ShieldCheck className="h-4 w-4" />
                {t('hmBadge')}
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
                  className="rounded-full border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href={ROUTES.appHub} className="flex items-center gap-2">
                    {t('hmHub')} <Layers className="h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="rounded-full text-white/80 hover:text-white hover:bg-white/10"
                >
                  <Link href={ROUTES.pricing}>{t('hmSeePricing')}</Link>
                </Button>
              </div>

              <Separator className="bg-white/10" />

              <div className="grid gap-3 md:grid-cols-3">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-2xl border border-white/12 bg-white/10 flex items-center justify-center">
                    <Plane className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t('hmLicProd')}</div>
                    <div className="text-sm text-white/70">{t('hmLicProdSub')}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-2xl border border-white/12 bg-white/10 flex items-center justify-center">
                    <Radio className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t('hmRegsGlobal')}</div>
                    <div className="text-sm text-white/70">{t('hmRegsGlobalSub')}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-2xl border border-white/12 bg-white/10 flex items-center justify-center">
                    <ClipboardList className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t('hmLogPro')}</div>
                    <div className="text-sm text-white/70">{t('hmLogProSub')}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-xs text-white/70">{t('hmPlanExamples')}</div>
              <PlanCard
                title="Licence Pass — M, E or S"
                price="C$129"
                subtitle={t('prSub99')}
                features={[
                  t('prF1'),
                  t('prF2'),
                  t('prF3'),
                  t('prF4'),
                ]}
              />
              <PlanCard
                title="All Licences Bundle"
                price="C$249"
                subtitle={t('prSub199')}
                highlight
                features={[t('prF5'), t('prF6'), t('prF7'), t('prF8')]}
              />
              <PlanCard
                title="Logbook (standalone)"
                price={`C$49 ${t('prPerYear')}`}
                subtitle={t('prSubLogbook')}
                features={[t('prF13'), t('prF14'), t('prF15')]}
              />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-10 md:py-14 space-y-10">
        {/* Secondary section */}
        <div className="grid gap-4 md:grid-cols-3">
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
        </div>

        {/* FAM One — separate product line (aircraft familiarization) */}
        <section className="blueprint-navy overflow-hidden rounded-[30px] text-white">
          <div className="grid gap-8 p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8 items-start">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                <Plane className="h-4 w-4" />
                FAM One — a separate line from the licence passes
              </div>

              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                Aircraft Familiarization,
                <span className="block text-[#fbbf24]">one aircraft at a time.</span>
              </h2>

              <p className="text-white/75 max-w-xl">
                Licence passes prepare you for the exam. FAM One teaches you the aircraft
                itself — familiarization, ramp &amp; transit, line &amp; base. Short lessons
                first, then a test on the same study engine, with a free sample before you
                pay anything.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full bg-[#f59e0b] text-[#111827] hover:bg-[#fbbf24]">
                  <Link href={ROUTES.fam} className="flex items-center gap-2">
                    Explore FAM One <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href={ROUTES.register}>Start the free sample</Link>
                </Button>
              </div>
            </div>

            <PlanCard
              title="FAM One — Airbus A220 Familiarization"
              price="C$39"
              subtitle="One-time purchase · Founding price C$29 · No subscription"
              highlight
              features={[
                '13 modules · 82 lessons · 244 questions',
                'Modules 0–1 fully free — lessons and test',
                'Built for AMEs and students heading for their licence',
                'More aircraft in production: A320, 767, A330, 727',
              ]}
            />
          </div>
        </section>

      </main>

      {/* Footer — navy band */}
      <footer className="bg-[#0b1e3a]">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-[#cbd5e1]">
          <div>
            © {new Date().getFullYear()} AME ONE — {t('hmFooter')}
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
