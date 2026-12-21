'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, ClipboardCheck, Sparkles } from 'lucide-react';

import { isFoundingFreeCourse, type FamCourse } from '@/lib/fam/courses';
import { hubAircraftShortLabel } from '@/lib/hub/constants';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';
import { LevelPin } from '@/components/hub/LevelPin';

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

/**
 * Cartão de curso de TREINAMENTO (decisão do proprietário, 6/dez/2026):
 * o Human Factors One NÃO é familiarização de aeronave — é um curso de
 * treinamento com estatuto próprio, apresentado na área de Treinamento
 * (/app/training), com o seu próprio nome (course.title, nunca
 * "<aeronave> Familiarization") e o seu próprio aviso (trNotCertFull,
 * não o aviso de familiarização). Nasceu no catálogo /app/fam e saiu
 * de lá por ordem expressa do dono ("tira ele de dentro do FAM One",
 * 6/dez/2026 ~22:03) — a casa dele é a área de Treinamento.
 */
export function TrainingCourseCard({ course, wings }: { course: FamCourse; wings: boolean }) {
  const { t } = useLang();
  const foundingFree = isFoundingFreeCourse(course);
  return (
    <Link href={ROUTES.famCourse(course.slug)} className="block">
      <Card className="relative h-full cursor-pointer overflow-hidden rounded-[20px] border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] transition-all hover:shadow-md">
        <CardHeader className="px-5 pt-5 pb-1">
          <CardTitle className="flex items-center justify-between gap-2 font-display text-base font-extrabold tracking-tight text-[#0b1e3a]">
            <span className="flex items-center gap-2">
              {/* Moeda própria da área de Treinamento (arte aprovada
                  pelo proprietário, 6/dez/2026 ~23:19) — substitui o
                  selo provisório do boné de graduação. */}
              <Image
                src="/emblems/training.png"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 shrink-0"
                aria-hidden
              />
              <span className="leading-tight">
                {course.title}
              </span>
            </span>
            <Badge className="gap-1 bg-[#dcfce7] text-[#15803d] border border-[#bbf7d0]" variant="secondary">
              {t('fmLive')}
            </Badge>
          </CardTitle>
          <CardDescription className="text-xs text-[#334155]">
            {course.subtitle}
          </CardDescription>
        </CardHeader>

        <CardContent className="px-5 pt-0 pb-2 text-[13px] text-[#334155] space-y-2">
          <div className="flex flex-wrap gap-2">
            {wings && (
              <span className="inline-flex items-center gap-1.5">
                <LevelPin pin={{ kind: 'fam', aircraft: hubAircraftShortLabel(course.slug) }} />
                <span className="text-xs font-medium text-emerald-700">
                  {t('fmCourseCompleted')}
                </span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
              <BookOpen className="h-3 w-3" /> {course.moduleCount} {t('fmModules')} ·{' '}
              {course.lessonCount} {t('fmLessons')}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs">
              <ClipboardCheck className="h-3 w-3" /> {course.questionCount} {t('fmQuestions')}
            </span>
            {!foundingFree && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs text-[#92400e]">
                <Sparkles className="h-3 w-3" /> {t('fmFreeSampleChip')}
              </span>
            )}
            {foundingFree && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#92400e]">
                <Sparkles className="h-3 w-3" /> {t('fmDemoCourse')}
              </span>
            )}
          </div>
        </CardContent>

        <CardFooter className="px-5 pt-0 pb-5 flex items-center justify-between gap-3">
          {foundingFree ? (
            <div className="text-sm text-[#15803d]">
              <strong>{t('fmFoundingFreeChip')}</strong>
              <div className="text-xs text-[#64748b]">
                {t('fmFoundingFreeNote')}
              </div>
            </div>
          ) : (
            <div className="text-sm text-[#0b1e3a]">
              <strong>{course.foundingPrice}</strong> {t('fmFoundingWord')}{' '}
              <s className="text-[#94a3b8]">{course.price}</s>{' '}
              <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-[#0b1e3a]">
                {t('prSaveSmall')}
              </span>
              <div className="text-xs text-[#64748b]">
                {t('fmOneTime')} · {t('fmSixMonths')}
              </div>
            </div>
          )}
          <div className="rounded-full bg-[#0b1e3a] text-white text-sm font-bold px-4 py-2 inline-flex items-center gap-2 shrink-0">
            {t('fmOpenCourse')} <ArrowRight className="h-4 w-4" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
