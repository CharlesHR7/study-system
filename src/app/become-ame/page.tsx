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
  Mail,
  ListChecks,
  Wallet,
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

export default function BecomeAMEPage() {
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

          <div className="section-tag">{t('baTag')}</div>
        </div>

        {/* Header */}
        <div className="page-header">
          <div className="flex items-start gap-3">
            <div className="page-header-icon">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="eyebrow">{t('baEyebrow')}</div>
              <h1 className="page-title">
                {t('baTitle')}
              </h1>
              <p className="page-intro">
                {t('baIntro')}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge>{t('baBadgeFree')}</Badge>
                <Badge>{t('baBadgeInfo')}</Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* What is AME */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                {t('baWhatT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('baWhatD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">
                {t('baWhatP')}
              </p>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  {t('baCats')}
                </div>
                <ul className="mt-2 text-sm text-[#334155] space-y-1">
                  <li>
                    <b>M1</b> {t('baCatM1')}
                  </li>
                  <li>
                    <b>M2</b> {t('baCatM2')}
                  </li>
                  <li>
                    <b>E</b> {t('baCatE')}
                  </li>
                  <li>
                    <b>S</b> {t('baCatS')}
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
                  <b>{t('baDiscBold')}</b> {t('baDiscP')}
                </p>
              </div>
              <p className="text-sm text-[#334155]">
                {t('baDiscTip')}
              </p>
            </CardContent>
          </Card>

          {/* Path for Canadians */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <ListChecks className="h-5 w-5" />
                {t('baCanT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('baCanD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('baCan1')}</li>
                <li>{t('baCan2')}</li>
                <li>{t('baCan3')}</li>
                <li>{t('baCan4')}</li>
              </ul>

              <div className="inset-panel">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0d213f]">
                  <Clock className="h-4 w-4" />
                  {t('baTimeT')}
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  {t('baTimeP')}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Path for foreigners */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t('baForT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('baForD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('baFor1')}</li>
                <li>{t('baFor2')}</li>
                <li>{t('baFor3')}</li>
                <li>{t('baFor4')}</li>
              </ul>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  {t('baTransT')}
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  {t('baTransP')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Documents + Form */}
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
                <li>• {t('baDocs1')}</li>
                <li>• {t('baDocs2')}</li>
                <li>• {t('baDocs3')}</li>
                <li>• {t('baDocs4')}</li>
                <li>• {t('baDocs5')}</li>
              </ul>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  Form 26-0638E
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  {t('baFormP')}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <Mail className="h-5 w-5" />
                {t('baMailT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('baMailD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="inset-panel">
                <p className="text-sm text-[#334155]">
                  <b>{t('baMailSubjectL')}</b> {t('baMailSubject')}
                </p>
                <p className="mt-3 text-sm text-[#334155]">
                  {t('baMailHello')}
                  <br />
                  <br />
                  {t('baMailP1')}
                  <br />
                  <br />
                  {t('baMailP2')}
                  <br />
                  <br />
                  {t('baMailThanks')}
                  <br />
                  {t('baMailName')}
                  <br />
                  {t('baMailPhone')}
                  <br />
                  {t('baMailCity')}
                </p>
              </div>

              <div className="callout-amber">
                <div className="text-sm font-semibold text-[#0d213f]">
                  {t('baNotesT')}
                </div>
                <p className="mt-2 text-sm text-[#0d213f]">
                  {t('baNotesA')} <b>{t('baNotesPilot')}</b>
                  {t('baNotesB')} <b>{t('baNotesSchools')}</b>
                  {t('baNotesC')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Brazil section */}
        <div className="space-y-1 pt-2">
          <div className="section-tag">{t('bzTag')}</div>
          <h2 className="text-xl md:text-2xl font-bold text-[#0d213f]">
            {t('bzTitle')}
          </h2>
          <p className="page-intro">{t('bzIntro')}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* Block 1 — the hard truth + minimum requirements */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                {t('bzHardT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bzHardD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('bzHardP')}</p>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  {t('bzReqT')}
                </div>
                <ul className="mt-2 text-sm text-[#334155] space-y-1">
                  <li>• {t('bzReq1')}</li>
                  <li>• {t('bzReq2')}</li>
                  <li>• {t('bzReq3')}</li>
                  <li>• {t('bzReq4')}</li>
                  <li>• {t('bzReq5')}</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Block 2 — categories and the Brazilian base */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <ListChecks className="h-5 w-5" />
                {t('bzCatT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bzCatD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-1">
                <li>
                  <b>M1</b> {t('bzCatM1')}
                </li>
                <li>
                  <b>M2</b> {t('bzCatM2')}
                </li>
                <li>
                  <b>E</b> {t('bzCatE')}
                </li>
                <li>
                  <b>S</b> {t('bzCatS')}
                </li>
              </ul>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  {t('bzEqT')}
                </div>
                <p className="mt-2 text-sm text-[#334155]">{t('bzEqP')}</p>
              </div>
            </CardContent>
          </Card>

          {/* Block 3 — the Brazilian dossier */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t('bzDossT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bzDossD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>• {t('bzDoss1')}</li>
                <li>• {t('bzDoss2')}</li>
                <li>• {t('bzDoss3')}</li>
                <li>• {t('bzDoss4')}</li>
                <li>• {t('bzDoss5')}</li>
                <li>• {t('bzDoss6')}</li>
                <li>• {t('bzDoss7')}</li>
                <li>• {t('bzDoss8')}</li>
              </ul>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  {t('bzTransT')}
                </div>
                <p className="mt-2 text-sm text-[#334155]">{t('bzTransP')}</p>
              </div>
            </CardContent>
          </Card>

          {/* Block 4 — the authorization step */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t('bzAuthT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bzAuthD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('bzAuth1')}</li>
                <li>{t('bzAuth2')}</li>
                <li>{t('bzAuth3')}</li>
                <li>{t('bzAuth4')}</li>
                <li>{t('bzAuth5')}</li>
                <li>{t('bzAuth6')}</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* Block 4b — the application email model */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <Mail className="h-5 w-5" />
                {t('bzMailT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bzMailD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="inset-panel">
                <p className="text-sm text-[#334155]">
                  <b>{t('baMailSubjectL')}</b> {t('bzMailSubject')}
                </p>
                <p className="mt-3 text-sm text-[#334155]">
                  {t('baMailHello')}
                  <br />
                  <br />
                  {t('bzMailP1')}
                  <br />
                  <br />
                  {t('bzMailP2')}
                  <br />
                  <br />
                  {t('bzMailP3')}
                  <br />
                  <br />
                  {t('baMailThanks')}
                  <br />
                  {t('baMailName')}
                  <br />
                  {t('baMailPhone')}
                  <br />
                  {t('baMailCity')}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Block 5 — gaps and the school pathway */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                {t('bzGapT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bzGapD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('bzGapP1')}</p>
              <p className="text-sm text-[#334155]">{t('bzGapP2')}</p>
            </CardContent>
          </Card>

          {/* Block 6 — after the authorization */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <Clock className="h-5 w-5" />
                {t('bzNextT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bzNextD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>• {t('bzNext1')}</li>
                <li>• {t('bzNext2')}</li>
                <li>• {t('bzNext3')}</li>
                <li>• {t('bzNext4')}</li>
              </ul>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  {t('bzLangT')}
                </div>
                <p className="mt-2 text-sm text-[#334155]">{t('bzLangP')}</p>
              </div>
            </CardContent>
          </Card>

          {/* Block 7 — costs in CAD */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                {t('bzCostT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                {t('bzCostD')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>• {t('bzCost1')}</li>
                <li>• {t('bzCost2')}</li>
                <li>• {t('bzCost3')}</li>
                <li>• {t('bzCost4')}</li>
              </ul>

              <div className="callout-amber">
                <p className="text-sm text-[#0d213f]">{t('bzCostP')}</p>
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
