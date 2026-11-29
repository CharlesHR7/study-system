'use client';

import Link from 'next/link';
import { Plane, Lock, ArrowRight, BookOpen, ClipboardCheck, Sparkles } from 'lucide-react';

import { FAM_COURSE } from '@/lib/fam/a220';
import { useLang, type DictKey } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const COMING_SOON: { aircraft: string; noteKey: DictKey }[] = [
  { aircraft: 'Airbus A320 Family', noteKey: 'fmSoonA320' },
  { aircraft: 'Boeing 767', noteKey: 'fmSoonB767' },
  { aircraft: 'Airbus A330', noteKey: 'fmSoonA330' },
  { aircraft: 'Boeing 727', noteKey: 'fmSoonB727' },
];

export default function FamCatalogPage() {
  const { t } = useLang();
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
          <Plane className="h-3 w-3" />
          <span>{t('fmCatalogChip')}</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          {t('fmCatalogH1')}
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          {t('fmCatalogIntro')}
        </p>
      </div>

      {/* Familiarization ≠ certification notice */}
      <div className="callout-amber text-sm" role="note">
        {t('fmNotCertFull')}
      </div>

      {/* Live course */}
      <Link href={ROUTES.famA220} className="block">
        <Card className="relative h-full cursor-pointer overflow-hidden rounded-[30px] border-[#d7dee8] bg-white shadow-sm transition-all hover:bg-[#f7f8fa] hover:shadow-md">
          <CardHeader className="px-5 pt-5 pb-1">
            <CardTitle className="flex items-center justify-between gap-2 text-base text-[#0d213f]">
              <span className="flex items-center gap-2">
                <span className="h-9 w-9 rounded-2xl bg-[#0b1e3a] flex items-center justify-center">
                  <Plane className="h-4 w-4 text-white" />
                </span>
                <span className="leading-tight">
                  {FAM_COURSE.aircraft} Familiarization
                </span>
              </span>
              <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
                {t('fmLive')}
              </Badge>
            </CardTitle>
            <CardDescription className="text-xs text-[#334155]">
              {FAM_COURSE.subtitle}
            </CardDescription>
          </CardHeader>

          <CardContent className="px-5 pt-0 pb-2 text-[13px] text-[#334155] space-y-2">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
                <BookOpen className="h-3 w-3" /> {FAM_COURSE.moduleCount} {t('fmModules')} ·{' '}
                {FAM_COURSE.lessonCount} {t('fmLessons')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
                <ClipboardCheck className="h-3 w-3" /> {FAM_COURSE.questionCount} {t('fmQuestions')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs text-[#92400e]">
                <Sparkles className="h-3 w-3" /> {t('fmFreeSampleChip')}
              </span>
            </div>
            <p>
              {t('fmCatalogBody')}
            </p>
          </CardContent>

          <CardFooter className="px-5 pt-0 pb-5 flex items-center justify-between gap-3">
            <div className="text-sm text-[#0d213f]">
              <strong>{FAM_COURSE.price}</strong> {t('fmOneTime')}{' '}
              <span className="text-[#64748b]">
                · {t('fmFoundingWord')} {FAM_COURSE.foundingPrice}
              </span>
            </div>
            <div className="rounded-xl border border-[#0b1e3a] bg-[#0b1e3a] text-white text-sm px-4 py-2 inline-flex items-center gap-2">
              {t('fmOpenCourse')} <ArrowRight className="h-4 w-4" />
            </div>
          </CardFooter>
        </Card>
      </Link>

      {/* More aircraft coming */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold tracking-wide text-[#0d213f] uppercase">
          {t('fmMoreComing')}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {COMING_SOON.map((c) => (
            <Card
              key={c.aircraft}
              className="rounded-[30px] border-dashed border-[#d7dee8] bg-[#f7f8fa] shadow-none"
            >
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between gap-2 text-sm text-[#0d213f]">
                  <span className="flex items-center gap-2">
                    <span className="h-8 w-8 rounded-2xl bg-white border border-[#d7dee8] flex items-center justify-center">
                      <Plane className="h-4 w-4 text-[#64748b]" />
                    </span>
                    {c.aircraft}
                  </span>
                  <Badge className="gap-1 border-[#d7dee8] bg-white text-[#64748b]" variant="outline">
                    <Lock className="h-3 w-3" /> {t('fmComingSoon')}
                  </Badge>
                </CardTitle>
                <CardDescription className="text-xs text-[#64748b]">{t(c.noteKey)}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
