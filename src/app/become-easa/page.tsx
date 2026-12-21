'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Mail,
  ListChecks,
  BookOpen,
  Layers,
  FileText,
  Clock,
  Wrench,
  Send,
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
  return <span className={dark ? 'inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white' : 'inline-flex items-center rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#b45309]'}>{children}</span>;
}

// Guia público da rota EASA Part-66 (16/dez/2026, nota do dono): a
// fileira de Recursos da Student Home tinha os guias AME, A&P e MMA
// — faltava o quarto, o da licença europeia. Escrita original da
// casa; cada afirmação regulamentar foi verificada nas fontes
// primárias: Regulamento (UE) n.º 1321/2014, Anexo III (Part-66) —
// pontos 66.1, 66.A.3, 66.A.10, 66.A.15, 66.A.20, 66.A.25, 66.A.30,
// 66.A.40 e 66.A.45, Apêndices I e II (este último na redacção do
// Regulamento de Execução (UE) 2023/989, aplicável desde 12/jun/2024:
// redações só no Módulo 7, máximo de 3 tentativas por exame em 12
// meses). Os números dependentes de categoria aparecem sempre por
// categoria — nunca achatados num número único.
export default function BecomeEasaPage() {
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

          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('beTag')}</div>
        </div>

        {/* Header */}
        <div className="rounded-[24px] bg-[#0b1e3a] p-5 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-[#0b1e3a]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">{t('beEyebrow')}</div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">{t('beTitle')}</h1>
              <p className="text-[15px] leading-relaxed text-slate-200">{t('beIntro')}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge dark>{t('baBadgeFree')}</Badge>
                <Badge dark>{t('baBadgeInfo')}</Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* What the licence is */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                {t('beWhatT')}
              </CardTitle>
              <CardDescription className="text-slate-300">{t('beWhatD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('beWhatP')}</p>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                {t('beDiscT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('beDiscD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-[20px] border border-amber-200 bg-amber-50 p-4">
                <p className="text-sm text-[#0b1e3a]">
                  <b>{t('beDiscBold')}</b> {t('beDiscP')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* The categories */}
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
              <Layers className="h-5 w-5" />
              {t('beCatT')}
            </CardTitle>
            <CardDescription className="text-[#64748b]">{t('beCatD')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="text-sm text-[#334155] space-y-2">
              <li>{t('beCatA')}</li>
              <li>{t('beCatB1')}</li>
              <li>{t('beCatB2')}</li>
              <li>{t('beCatB3')}</li>
              <li>{t('beCatC')}</li>
            </ul>
            <p className="text-sm text-[#334155]">{t('beCatNote')}</p>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* Basic knowledge — the modules and the two routes */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                {t('beKnowT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('beKnowD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('beKnowP1')}</p>
              <p className="text-sm text-[#334155]">{t('beKnowP2')}</p>
              <p className="text-sm text-[#334155]">{t('beKnowP3')}</p>
            </CardContent>
          </Card>

          {/* The examination standard */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t('beExamT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('beExamD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('beExam1')}</li>
                <li>{t('beExam2')}</li>
                <li>{t('beExam3')}</li>
                <li>{t('beExam4')}</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Basic experience */}
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
              <Clock className="h-5 w-5" />
              {t('beExpT')}
            </CardTitle>
            <CardDescription className="text-[#64748b]">{t('beExpD')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="text-sm text-[#334155] space-y-2">
              <li>{t('beExp1')}</li>
              <li>{t('beExp2')}</li>
              <li>{t('beExp3')}</li>
              <li>{t('beExp4')}</li>
              <li>{t('beExp5')}</li>
            </ul>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* Type ratings */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                {t('beTypeT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('beTypeD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('beTypeP')}</p>
            </CardContent>
          </Card>

          {/* Application and validity */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <Send className="h-5 w-5" />
                {t('beAppT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('beAppD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('beApp1')}</li>
                <li>{t('beApp2')}</li>
                <li>{t('beApp3')}</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Sources */}
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {t('beSrcT')}
            </CardTitle>
            <CardDescription className="text-[#64748b]">{t('beSrcD')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-[#334155]">{t('beSrcP')}</p>
          </CardContent>
        </Card>

        {/* Next steps inside the house */}
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
              <ListChecks className="h-5 w-5" />
              {t('beNextT')}
            </CardTitle>
            <CardDescription className="text-[#64748b]">{t('beNextD')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="text-sm text-[#334155] space-y-2">
              <li>• {t('beNext1')}</li>
              <li>• {t('beNext2')}</li>
              <li>• {t('beNext3')}</li>
              <li>• {t('beNext4')}</li>
            </ul>

            <div className="flex flex-wrap gap-2 pt-1">
              <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
                <Link href={ROUTES.handbook} className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {t('beCtaHandbook')}
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
                <Link href={ROUTES.easa} className="flex items-center gap-2">
                  {t('beCtaEasa')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <SiteFooter />
    </div>
  );
}
