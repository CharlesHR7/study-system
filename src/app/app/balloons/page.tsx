'use client';

import React from 'react';
import Link from 'next/link';
import { Wind, BookOpen, ClipboardList, GraduationCap } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import UnlockCard from '@/components/student/UnlockCard';
import LicenceStudyNote from '@/components/LicenceStudyNote';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';

// Página da casa Balloons — chrome 100% localizado (QA logado,
// 21/dez/2026: a página aparecia inteira em inglês na interface PT).
// Nome uniforme da casa: "Balloons (BREGS)" (chave blnTitle), o mesmo
// do cartão da home e da sidebar.
export default function BalloonsMenuPage() {
  const { t } = useLang();
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <Wind className="h-3 w-3 text-[#0d213f]" />
            <span>
              {t('blnChip')} – {t('shlBalloons')}
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            {t('blnTitle')}
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">{t('blnIntro')}</p>
        </div>
      </div>

      {/* Cartão de desbloqueio (Esqueleto, estágio 2) */}
      <UnlockCard productId="balloons" />

      {/* Primary actions */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Study Hub */}
        <Link href={ROUTES.module('balloons', 'hub')} className="block">
          <Card
            className="
              relative h-full overflow-hidden rounded-[30px]
              border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md
              transition-all hover:bg-[#e6ebf1] hover:shadow-md cursor-pointer
            "
          >

            <div className="relative">
              <CardHeader>
                <CardTitle className="text-base md:text-lg flex items-center gap-2 text-[#0d213f]">
                  <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                    <BookOpen className="h-4 w-4 text-[#0d213f]" />
                  </span>
                  {t('blnHubT')}
                </CardTitle>
                <CardDescription className="text-xs md:text-sm text-[#334155]">
                  {t('blnHubD')}
                </CardDescription>
              </CardHeader>

              <CardContent className="text-xs text-[#334155]">
                <ul className="list-disc pl-4 space-y-1">
                  <li>{t('blnHubL1')}</li>
                  <li>{t('blnHubL2')}</li>
                  <li>{t('blnHubL3')}</li>
                </ul>
              </CardContent>

              <CardFooter>
                {/* Visual label only — the whole card is the Link
                    (one control per destination). */}
                <div className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] text-sm py-2 text-center">
                  {t('blnHubOpen')}
                </div>
              </CardFooter>
            </div>
          </Card>
        </Link>

        {/* Logbook */}
        <Link href={ROUTES.balloonsLogbook} className="block">
          <Card
            className="
              relative h-full overflow-hidden rounded-[30px]
              border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md
              transition-all hover:bg-[#e6ebf1] hover:shadow-md cursor-pointer
            "
          >

            <div className="relative">
              <CardHeader>
                <CardTitle className="text-base md:text-lg flex items-center gap-2 text-[#0d213f]">
                  <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                    <ClipboardList className="h-4 w-4 text-[#0d213f]" />
                  </span>
                  {t('blnLogT')}
                </CardTitle>
                <CardDescription className="text-xs md:text-sm text-[#334155]">
                  {t('blnLogD')}
                </CardDescription>
              </CardHeader>

              <CardContent className="text-xs text-[#334155]">
                <ul className="list-disc pl-4 space-y-1">
                  <li>{t('blnLogL1')}</li>
                  <li>{t('blnLogL2')}</li>
                  <li>{t('blnLogL3')}</li>
                </ul>
              </CardContent>

              <CardFooter>
                {/* Visual label only — the whole card is the Link
                    (one control per destination). */}
                <div className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] text-sm py-2 text-center">
                  {t('blnLogOpen')}
                </div>
              </CardFooter>
            </div>
          </Card>
        </Link>

        {/* The Balloon Course (21/dez/2026): o curso desenhado no
            molde do HF1, dentro do passe Balloons — o cartão leva à
            página do curso (motor FAM, rota /app/fam/bal1). */}
        <Link href={ROUTES.famCourse('bal1')} className="block">
          <Card
            className="
              relative h-full overflow-hidden rounded-[30px]
              border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md
              transition-all hover:bg-[#e6ebf1] hover:shadow-md cursor-pointer
            "
          >
            <div className="relative">
              <CardHeader>
                <CardTitle className="text-base md:text-lg flex items-center gap-2 text-[#0d213f]">
                  <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                    <GraduationCap className="h-4 w-4 text-[#0d213f]" />
                  </span>
                  {t('blnCourseT')}
                </CardTitle>
                <CardDescription className="text-xs md:text-sm text-[#334155]">
                  {t('blnCourseD')}
                </CardDescription>
              </CardHeader>

              <CardContent className="text-xs text-[#334155]">
                <ul className="list-disc pl-4 space-y-1">
                  <li>{t('blnCourseL1')}</li>
                  <li>{t('blnCourseL2')}</li>
                  <li>{t('blnCourseL3')}</li>
                </ul>
              </CardContent>

              <CardFooter>
                <div className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] text-sm py-2 text-center">
                  {t('blnCourseOpen')}
                </div>
              </CardFooter>
            </div>
          </Card>
        </Link>
      </div>

      {/* Cartão final — esqueleto comum (Alternativa A, 4/dez/2026) */}
      <LicenceStudyNote variant="balloons" />
    </div>
  );
}
