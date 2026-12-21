'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  ShieldCheck,
  FileText,
  Clock,
  AlertTriangle,
  ArrowLeft,
  ListChecks,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import { useSessionBack } from '@/lib/useSessionBackHref';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';

function Badge({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={dark ? 'inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white' : 'inline-flex items-center rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#b45309]'}>
      {children}
    </span>
  );
}

export default function BecomeAPPage() {
  const { t } = useLang();
  const { href: backHref, toLobby } = useSessionBack();

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <SiteHeader />
      <div className="page-shell flex-1 w-full">
        {/* Top bar */}
        <div className="page-topbar">
          <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={backHref} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span>{toLobby ? t('libBack') : t('pgBackHome')}</span>
            </Link>
          </Button>

          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('bpTag')}</div>
        </div>

        {/* Header */}
        <div className="rounded-[24px] bg-[#0b1e3a] p-5 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-[#0b1e3a]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">{t('bpEyebrow')}</div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                {t('bpTitle')}
              </h1>
              <p className="text-[15px] leading-relaxed text-slate-200">
                {t('bpIntro')}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge dark>{t('baBadgeFree')}</Badge>
                <Badge dark>{t('baBadgeInfo')}</Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* What is A&P */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                {t('bpWhatT')}
              </CardTitle>
              <CardDescription className="text-slate-300">
                {t('bpWhatD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">
                {t('bpWhatP')}
              </p>

              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  {t('bpCats')}
                </div>
                <ul className="mt-2 text-sm text-[#334155] space-y-1">
                  <li>
                    <b>Airframe</b> {t('bpCatA')}
                  </li>
                  <li>
                    <b>Powerplant</b> {t('bpCatP')}
                  </li>
                </ul>
                <p className="mt-2 text-sm text-[#334155]">
                  {t('bpCatNote')}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                {t('baDiscT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('baDiscD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-[20px] border border-amber-200 bg-amber-50 p-4">
                <p className="text-sm text-[#0b1e3a]">
                  <b>{t('baDiscBold')}</b> {t('bpDiscP')}
                </p>
              </div>
              <p className="text-sm text-[#334155]">
                {t('bpDiscTip')}
              </p>
            </CardContent>
          </Card>

          {/* Path — practical experience */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <ListChecks className="h-5 w-5" />
                {t('bpExpT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bpExpD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('bpExp1')}</li>
                <li>{t('bpExp2')}</li>
                <li>{t('bpExp3')}</li>
                <li>{t('bpExp4')}</li>
              </ul>

              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0b1e3a]">
                  <Clock className="h-4 w-4" />
                  {t('baTimeT')}
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  {t('bpTimeP')}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Path — Part 147 school */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                {t('bpSchT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bpSchD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('bpSch1')}</li>
                <li>{t('bpSch2')}</li>
                <li>{t('bpSch3')}</li>
                <li>{t('bpSch4')}</li>
              </ul>

              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  {t('bpExamsT')}
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  {t('bpExamsP')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Documents + Foreign applicants */}
        <div className="grid gap-4 md:grid-cols-2 items-start">
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t('baDocsT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('baDocsD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>• {t('bpDocs1')}</li>
                <li>• {t('bpDocs2')}</li>
                <li>• {t('bpDocs3')}</li>
                <li>• {t('bpDocs4')}</li>
                <li>• {t('bpDocs5')}</li>
              </ul>

              <div className="rounded-[20px] border border-[#d7dee8] bg-[#f7f8fa] p-4">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  FAA Form 8610-2
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  {t('bpFormP')}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t('bpForT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bpForD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('bpFor1')}</li>
                <li>{t('bpFor2')}</li>
                <li>{t('bpFor3')}</li>
                <li>{t('bpFor4')}</li>
              </ul>

              <div className="rounded-[20px] border border-amber-200 bg-amber-50 p-4">
                <div className="text-sm font-semibold text-[#0b1e3a]">
                  {t('baNotesT')}
                </div>
                <p className="mt-2 text-sm text-[#0b1e3a]">
                  {t('bpNotesA')} <b>{t('bpNotesBold1')}</b>
                  {t('bpNotesB')} <b>{t('bpNotesBold2')}</b>
                  {t('bpNotesC')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap gap-2 justify-end">
          <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
            <Link href={ROUTES.instructions}>{t('pgAppInstructions')}</Link>
          </Button>

          <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
            <Link href={ROUTES.help}>{t('pgSupportHelp')}</Link>
          </Button>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
