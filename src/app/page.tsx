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
  BookOpen,
  PenLine,
  FileCheck2,
  Users,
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

      {/* Hero — navy blueprint band */}
      <section className="blueprint-navy text-white">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 md:pt-16 md:pb-10">
          <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] items-center">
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

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-2xl border border-white/12 bg-white/10 flex items-center justify-center shrink-0">
                    <Plane className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t('hmLicProd')}</div>
                    <div className="text-sm text-white/70">{t('hmLicProdSub')}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-2xl border border-white/12 bg-white/10 flex items-center justify-center shrink-0">
                    <Radio className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t('hmRegsGlobal')}</div>
                    <div className="text-sm text-white/70">{t('hmRegsGlobalSub')}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-2xl border border-white/12 bg-white/10 flex items-center justify-center shrink-0">
                    <ClipboardList className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t('hmLogPro')}</div>
                    <div className="text-sm text-white/70">{t('hmLogProSub')}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mascot */}
            <div className="relative mx-auto w-full max-w-sm md:max-w-none">
              <div className="overflow-hidden rounded-[28px] border border-white/15 bg-white/5 shadow-2xl">
                <Image
                  src="/mascot.webp"
                  alt="Hangar 101 mascot — your mechanic study partner"
                  width={880}
                  height={880}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#f59e0b] px-4 py-1.5 text-xs font-bold text-[#111827] shadow-lg">
                HANGAR 101 · AME ONE
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 md:grid-cols-4">
            {[
              ['1,441+', 'exam questions, all explained'],
              ['5 + REGS', 'licences: M · E · S · Balloons'],
              ['244', 'A220 familiarization questions'],
              ['100%', 'logbook records kept forever'],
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
            eyebrow="How it works"
            title={
              <>
                Learn it. Drill it. <span className="text-[#d97706]">Pass it.</span>
              </>
            }
            sub="Every licence runs the same ladder — the way real exam prep works."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                step: '01 · Flashcards',
                text: 'Meet each fact the fast way, topic by topic, in Transport Canada syllabus order.',
              },
              {
                icon: PenLine,
                step: '02 · Practice',
                text: 'Answer with full explanations — why the right answer is right, and why each other one is wrong.',
              },
              {
                icon: FileCheck2,
                step: '03 · Test',
                text: 'Exam conditions with a 70% pass mark, per-topic results, and a review of only what you missed.',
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
                One pass per licence. <span className="text-[#d97706]">No surprises.</span>
              </>
            }
          />
          <div className="grid gap-4 md:grid-cols-3 items-start">
            <PlanCard
              title="Licence Pass — M, E or S"
              price="C$129"
              subtitle={t('prSub99')}
              features={[t('prF1'), t('prF2'), t('prF3'), t('prF4')]}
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
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#d7dee8] bg-white px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-[#fef3c7] flex items-center justify-center">
                <Radio className="h-5 w-5 text-[#92400e]" />
              </div>
              <div className="text-sm">
                <span className="font-bold text-[#0d213f]">REGS — the CARs module.</span>{' '}
                <span className="text-[#64748b]">
                  Unlock once for C$49 (founding C$39) and it is shared across every licence you own.
                </span>
              </div>
            </div>
            <Button asChild variant="outline" className="ml-auto rounded-full border-[#d7dee8] text-[#0d213f]">
              <Link href={ROUTES.pricing}>{t('hmSeePricing')}</Link>
            </Button>
          </div>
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
              Digital logbook
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0d213f]">
              Your experience record, signed and sealed —{' '}
              <span className="text-[#d97706]">and never deleted.</span>
            </h2>
            <p className="text-[#64748b] max-w-2xl">
              Supervisors sign your tasks electronically, wherever they are — even from
              another country, by phone. Cancel a study plan and your logbook stays:
              viewable and exportable forever. It is your record, not ours.
            </p>
          </div>
          <div className="text-center md:text-right space-y-2">
            <div className="font-mono text-3xl font-bold text-[#0d213f]">
              C$49<span className="text-base text-[#64748b]"> /year</span>
            </div>
            <div className="text-xs text-[#64748b]">Included free in every licence pass</div>
            <Button asChild className="rounded-full bg-[#0b1e3a] text-white hover:bg-[#122e56]">
              <Link href={ROUTES.pricing}>See the logbook</Link>
            </Button>
          </div>
        </section>

        {/* FAM One — separate product line */}
        <section className="space-y-6">
          <SectionTitle
            eyebrow="FAM One — a separate line from the licence passes"
            title={
              <>
                Aircraft Familiarization,{' '}
                <span className="text-[#d97706]">one aircraft at a time.</span>
              </>
            }
            sub="Licence passes prepare you for the exam. FAM One teaches you the aircraft itself — familiarization, ramp & transit, line & base. Short lessons first, then a test on the same study engine, with a free sample before you pay anything."
          />
          <div className="grid gap-6 md:grid-cols-[1fr_auto] items-start">
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['For working AMEs', 'Know the aircraft you are signing for — systems, servicing, hazards, walkaround.'],
                  ['For students', 'Start from zero: orientation, glossary and the basics, connected to your licence studies.'],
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
                    Explore FAM One <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-[#0b1e3a] text-[#0b1e3a] hover:bg-[#0b1e3a] hover:text-white"
                >
                  <Link href={ROUTES.register}>Start the free sample</Link>
                </Button>
              </div>
            </div>
            <div className="w-full md:w-[380px]">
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
          </div>
        </section>

        {/* Hub One teaser */}
        <section className="flex flex-wrap items-center gap-4 rounded-[28px] border-2 border-dashed border-[#d7dee8] bg-[#f7f8fa] p-6 md:p-8">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
              <Users className="h-6 w-6 text-[#fbbf24]" />
            </div>
            <div>
              <div className="font-extrabold text-[#0d213f]">
                Hub One <span className="ml-1 rounded-full bg-[#fef3c7] px-2 py-0.5 text-[11px] font-bold text-[#92400e]">COMING SOON</span>
              </div>
              <p className="text-sm text-[#64748b] max-w-xl">
                The community by aircraft: real faults, real fixes, validated by specialists
                of each aircraft. Experience that no manual teaches.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center space-y-4 py-4">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#0d213f]">
            Start free. <span className="text-[#d97706]">Upgrade when it counts.</span>
          </h2>
          <p className="text-[#64748b]">
            Create your account and study the free tier today — no card required.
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
