'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  ShieldCheck,
  FileText,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Mail,
  ListChecks,
  BookOpen,
  PenLine,
  HelpCircle,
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

// Guia público da rota brasileira MMA → AME (16/dez/2026, pedido do
// dono): quem chega do carrossel do Instagram (Post 19) precisa do
// processo completo no site — e, no centro, de COMO montar o logbook
// de tarefas (Apêndice B do Capítulo 566) com o trabalho já feito no
// Brasil. Escrita original da casa; cada afirmação regulamentar foi
// verificada nas fontes primárias (CAR 403, Capítulo 566 do
// Airworthiness Manual, página oficial TC de licenciamento AME) —
// o mapa afirmação→fonte vive no ficheiro da campanha do Instagram.
// O dossiê de documentos e os modelos de e-mail NÃO se duplicam aqui:
// vivem na secção Brasil do guia /become-ame, para onde esta página
// aponta. Público primário: mecânicos licenciados no Brasil — o texto
// nasce em PT-BR e a interface segue a regra da casa (i18n ×4).
export default function BecomeAmeBrazilPage() {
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

          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('bbTag')}</div>
        </div>

        {/* Header */}
        <div className="rounded-[24px] bg-[#0b1e3a] p-5 text-white shadow-[0_8px_28px_rgba(13,33,63,0.12)] md:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-[#0b1e3a]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">{t('bbEyebrow')}</div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">{t('bbTitle')}</h1>
              <p className="text-[15px] leading-relaxed text-slate-200">{t('bbIntro')}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge dark>{t('baBadgeFree')}</Badge>
                <Badge dark>{t('baBadgeInfo')}</Badge>
              </div>
              <div className="pt-3">
                <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
                  <a href="/guides/Guia-AME-Canada-Hangar101.pdf" download className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    {t('bbCtaPdf')}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* The starting point — no conversion */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                {t('bbStartT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('bbStartD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('bbStartP')}</p>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                {t('baDiscT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('baDiscD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-[20px] border border-amber-200 bg-amber-50 p-4">
                <p className="text-sm text-[#0b1e3a]">
                  <b>{t('baDiscBold')}</b> {t('baDiscP')}
                </p>
              </div>
              <p className="text-sm text-[#334155]">{t('bbWorkLine')}</p>
            </CardContent>
          </Card>
        </div>

        {/* The five ratings — M1, M2, E, S and Balloons */}
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {t('bbRatingsT')}
            </CardTitle>
            <CardDescription className="text-[#64748b]">{t('bbRatingsD')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="text-sm text-[#334155] space-y-2">
              <li>{t('bbRatingM1')}</li>
              <li>{t('bbRatingM2')}</li>
              <li>{t('bbRatingE')}</li>
              <li>{t('bbRatingS')}</li>
              <li>{t('bbRatingB')}</li>
            </ul>
            <div className="rounded-[20px] border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm text-[#0b1e3a]">{t('bbRatingsNote')}</p>
            </div>
          </CardContent>
        </Card>

        {/* The pathway, step by step */}
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
              <ListChecks className="h-5 w-5" />
              {t('bbStepsT')}
            </CardTitle>
            <CardDescription className="text-[#64748b]">{t('bbStepsD')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="text-sm text-[#334155] space-y-2">
              <li>{t('bbStep1')}</li>
              <li>{t('bbStep2')}</li>
              <li>{t('bbStep3')}</li>
              <li>{t('bbStep4')}</li>
              <li>{t('bbStep5')}</li>
            </ul>
          </CardContent>
        </Card>

        {/* The logbook — section header */}
        <div className="space-y-1 pt-2">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{t('bbLogTag')}</div>
          <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0b1e3a] md:text-2xl">{t('bbLogTitle')}</h2>
          <p className="text-[15px] leading-relaxed text-slate-600">{t('bbLogIntro')}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* What Transport Canada actually requires */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {t('bbReqT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('bbReqD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('bbReqP1')}</p>
              <p className="text-sm text-[#334155]">{t('bbReqP2')}</p>
              <p className="text-sm text-[#334155]">{t('bbReqP3')}</p>
            </CardContent>
          </Card>

          {/* Build it, task by task */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <ListChecks className="h-5 w-5" />
                {t('bbBuildT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('bbBuildD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>{t('bbBuild1')}</li>
                <li>{t('bbBuild2')}</li>
                <li>{t('bbBuild3')}</li>
                <li>{t('bbBuild4')}</li>
                <li>{t('bbBuild5')}</li>
                <li>{t('bbBuild6')}</li>
              </ul>
            </CardContent>
          </Card>

          {/* The certification — who signs, what it says */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <PenLine className="h-5 w-5" />
                {t('bbCertT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('bbCertD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('bbCertP1')}</p>
              <p className="text-sm text-[#334155]">{t('bbCertP2')}</p>
              <p className="text-sm text-[#334155]">{t('bbCertP3')}</p>
            </CardContent>
          </Card>

          {/* The dead ends — employer gone, supervisor unreachable */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                {t('bbStuckT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('bbStuckD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('bbStuckP1')}</p>
              <div className="rounded-[20px] border border-amber-200 bg-amber-50 p-4">
                <p className="text-sm text-[#0b1e3a]">{t('bbStuckP2')}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* While you prepare */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                {t('bbWhileT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('bbWhileD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('bbWhileP')}</p>
            </CardContent>
          </Card>

          {/* Sources */}
          <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <CardHeader>
              <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                {t('bbSrcT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('bbSrcD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('bbSourcesP')}</p>
            </CardContent>
          </Card>
        </div>

        {/* Next steps inside the house */}
        <Card className="rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <CardHeader>
            <CardTitle className="text-[#0b1e3a] flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {t('bbNextT')}
            </CardTitle>
            <CardDescription className="text-[#64748b]">{t('bbNextD')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="text-sm text-[#334155] space-y-2">
              <li>• {t('bbNext1')}</li>
              <li>• {t('bbNext2')}</li>
              <li>• {t('bbNext3')}</li>
              <li>• {t('bbNext4')}</li>
            </ul>

            <div className="flex flex-wrap gap-2 pt-1">
              <Button asChild className="rounded-full bg-amber-500 font-bold text-[#0b1e3a] hover:bg-amber-400">
                <Link href={ROUTES.handbook} className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {t('bbCtaHandbook')}
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
                <a href="/guides/Guia-AME-Canada-Hangar101.pdf" download className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  {t('bbCtaPdf')}
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-[#d7dee8] bg-white font-semibold text-[#0b1e3a] hover:bg-[#f7f8fa]">
                <Link href={ROUTES.becomeAme} className="flex items-center gap-2">
                  {t('bbCtaGuide')}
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
