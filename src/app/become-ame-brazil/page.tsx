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

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="chip-std">{children}</span>;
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
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={backHref} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span>{toLobby ? t('libBack') : t('pgBackHome')}</span>
            </Link>
          </Button>

          <div className="section-tag">{t('bbTag')}</div>
        </div>

        {/* Header */}
        <div className="page-header">
          <div className="flex items-start gap-3">
            <div className="page-header-icon">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="eyebrow">{t('bbEyebrow')}</div>
              <h1 className="page-title">{t('bbTitle')}</h1>
              <p className="page-intro">{t('bbIntro')}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge>{t('baBadgeFree')}</Badge>
                <Badge>{t('baBadgeInfo')}</Badge>
              </div>
              <div className="pt-3">
                <Button asChild className="btn-amber">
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
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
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
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                {t('baDiscT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('baDiscD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="callout-amber">
                <p className="text-sm text-[#0d213f]">
                  <b>{t('baDiscBold')}</b> {t('baDiscP')}
                </p>
              </div>
              <p className="text-sm text-[#334155]">{t('bbWorkLine')}</p>
            </CardContent>
          </Card>
        </div>

        {/* The five ratings — M1, M2, E, S and Balloons */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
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
            <div className="callout-amber">
              <p className="text-sm text-[#0d213f]">{t('bbRatingsNote')}</p>
            </div>
          </CardContent>
        </Card>

        {/* The pathway, step by step */}
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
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
          <div className="section-tag">{t('bbLogTag')}</div>
          <h2 className="text-xl md:text-2xl font-bold text-[#0d213f]">{t('bbLogTitle')}</h2>
          <p className="page-intro">{t('bbLogIntro')}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* What Transport Canada actually requires */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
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
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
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
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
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
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                {t('bbStuckT')}
              </CardTitle>
              <CardDescription className="text-[#64748b]">{t('bbStuckD')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">{t('bbStuckP1')}</p>
              <div className="callout-amber">
                <p className="text-sm text-[#0d213f]">{t('bbStuckP2')}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* While you prepare */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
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
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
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
        <Card className="card-std">
          <CardHeader>
            <CardTitle className="text-[#0d213f] flex items-center gap-2">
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
              <Button asChild className="btn-amber">
                <Link href={ROUTES.handbook} className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {t('bbCtaHandbook')}
                </Link>
              </Button>
              <Button asChild variant="outline" className="btn-outline-light">
                <a href="/guides/Guia-AME-Canada-Hangar101.pdf" download className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  {t('bbCtaPdf')}
                </a>
              </Button>
              <Button asChild variant="outline" className="btn-outline-light">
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
