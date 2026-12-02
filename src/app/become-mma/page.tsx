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

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="chip-std">
      {children}
    </span>
  );
}

export default function BecomeMMAPage() {
  const { t } = useLang();
  const { href: backHref, toLobby } = useSessionBack();

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <SiteHeader />
      <div className="page-shell flex-1 w-full">
        {/* Top bar */}
        <div className="page-topbar">
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={backHref} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span>{toLobby ? t('libBack') : t('pgBackHome')}</span>
            </Link>
          </Button>

          <div className="section-tag">{t('bmTag')}</div>
        </div>

        {/* Header */}
        <div className="page-header">
          <div className="flex items-start gap-3">
            <div className="page-header-icon">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="eyebrow">{t('bmEyebrow')}</div>
              <h1 className="page-title">
                {t('bmTitle')}
              </h1>
              <p className="page-intro">
                {t('bmIntro')}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge>{t('baBadgeFree')}</Badge>
                <Badge>{t('baBadgeInfo')}</Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* What is MMA */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                {t('bmWhatT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bmWhatD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">
                {t('bmWhatP')}
              </p>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  {t('bmCats')}
                </div>
                <ul className="mt-2 text-sm text-[#334155] space-y-1">
                  <li>
                    <b>Básico</b> {t('bmCatBas')}
                  </li>
                  <li>
                    <b>Célula</b> {t('bmCatCel')}
                  </li>
                  <li>
                    <b>GMP</b> {t('bmCatGmp')}
                  </li>
                  <li>
                    <b>Aviônico</b> {t('bmCatAvi')}
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                {t('baDiscT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('baDiscD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="callout-amber">
                <p className="text-sm text-[#0d213f]">
                  <b>{t('baDiscBold')}</b> {t('bmDiscP')}
                </p>
              </div>
              <p className="text-sm text-[#334155]">
                {t('bmDiscTip')}
              </p>
            </CardContent>
          </Card>

          {/* Path — approved training */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <ListChecks className="h-5 w-5" />
                {t('bmSchT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bmSchD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('bmSch1')}</li>
                <li>{t('bmSch2')}</li>
                <li>{t('bmSch3')}</li>
                <li>{t('bmSch4')}</li>
              </ul>

              <div className="inset-panel">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0d213f]">
                  <Clock className="h-4 w-4" />
                  {t('baTimeT')}
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  {t('bmTimeP')}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Path — proven experience */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <ListChecks className="h-5 w-5" />
                {t('bmExpT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bmExpD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('bmExp1')}</li>
                <li>{t('bmExp2')}</li>
                <li>{t('bmExp3')}</li>
                <li>{t('bmExp4')}</li>
              </ul>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  {t('bmExamsT')}
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  {t('bmExamsP')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Documents + Foreign applicants */}
        <div className="grid gap-4 md:grid-cols-2 items-start">
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t('baDocsT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('baDocsD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>• {t('bmDocs1')}</li>
                <li>• {t('bmDocs2')}</li>
                <li>• {t('bmDocs3')}</li>
                <li>• {t('bmDocs4')}</li>
                <li>• {t('bmDocs5')}</li>
              </ul>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  Certificado de Habilitação Técnica (CHT)
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  {t('bmFormP')}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t('bmForT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bmForD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('bmFor1')}</li>
                <li>{t('bmFor2')}</li>
                <li>{t('bmFor3')}</li>
                <li>{t('bmFor4')}</li>
              </ul>

              <div className="callout-amber">
                <div className="text-sm font-semibold text-[#0d213f]">
                  {t('baNotesT')}
                </div>
                <p className="mt-2 text-sm text-[#0d213f]">
                  {t('bmNotesA')} <b>{t('bmNotesBold1')}</b>
                  {t('bmNotesB')} <b>{t('bmNotesBold2')}</b>
                  {t('bmNotesC')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap gap-2 justify-end">
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={ROUTES.instructions}>{t('pgAppInstructions')}</Link>
          </Button>

          <Button asChild className="btn-amber">
            <Link href={ROUTES.help}>{t('pgSupportHelp')}</Link>
          </Button>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
