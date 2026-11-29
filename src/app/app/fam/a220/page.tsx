'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  Lock,
  Unlock,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

import { FAM_COURSE, FAM_MODULES } from '@/lib/fam/a220';
import { ROUTES } from '@/lib/routes';
import { useFamAccess } from '@/components/fam/FamGate';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function FamA220CoursePage() {
  const { ready, premium, canAccessModule } = useFamAccess();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <BookOpen className="h-3 w-3" />
            <span>FAM One · {FAM_COURSE.aircraft}</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            {FAM_COURSE.title}
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">{FAM_COURSE.subtitle}</p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#334155]">
            <span className="rounded-full border border-[#d7dee8] bg-white px-3 py-1">
              {FAM_COURSE.moduleCount} modules
            </span>
            <span className="rounded-full border border-[#d7dee8] bg-white px-3 py-1">
              {FAM_COURSE.lessonCount} lessons
            </span>
            <span className="rounded-full border border-[#d7dee8] bg-white px-3 py-1">
              {FAM_COURSE.questionCount} questions
            </span>
            {ready ? (
              premium ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#bbf7d0] bg-[#dcfce7] px-3 py-1 text-[#15803d]">
                  <Unlock className="h-3 w-3" /> Full course unlocked
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-[#92400e]">
                  <Sparkles className="h-3 w-3" /> Free sample: Modules 0–1 · Full course{' '}
                  {FAM_COURSE.price} (founding {FAM_COURSE.foundingPrice})
                </span>
              )
            ) : null}
          </div>
        </div>

        <Button
          asChild
          variant="outline"
          size="sm"
          className="border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
        >
          <Link href={ROUTES.fam} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </Button>
      </div>

      {/* Modules */}
      <div className="space-y-4">
        {FAM_MODULES.map((m) => {
          const open = !ready || canAccessModule(m.num);
          const locked = ready && !open;

          return (
            <Card
              key={m.id}
              className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm overflow-hidden"
            >
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between gap-2 text-base text-[#0d213f]">
                  <span className="leading-tight">
                    <span className="text-[#64748b] font-mono text-sm mr-2">
                      {m.id}
                    </span>
                    {m.title}
                  </span>

                  {!ready ? (
                    <Badge className="border-[#d7dee8] bg-white text-[#0d213f]" variant="outline">
                      …
                    </Badge>
                  ) : m.free ? (
                    <Badge
                      className="gap-1 border-[#f59e0b] bg-[#fef3c7] text-[#92400e]"
                      variant="outline"
                    >
                      <Sparkles className="h-3 w-3" /> Free sample
                    </Badge>
                  ) : locked ? (
                    <Badge className="gap-1 border-[#d7dee8] bg-white text-[#0d213f]" variant="outline">
                      <Lock className="h-3 w-3" /> Locked
                    </Badge>
                  ) : (
                    <Badge
                      className="gap-1 bg-[#e6ebf1] text-[#0d213f] border border-[#d7dee8]"
                      variant="secondary"
                    >
                      <Unlock className="h-3 w-3" /> Unlocked
                    </Badge>
                  )}
                </CardTitle>

                <CardDescription className="text-xs text-[#334155]">
                  {m.lessonCount} lessons · {m.questionCount} questions
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <details className="group">
                  <summary className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#1d4ed8] hover:underline list-none">
                    <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                    Lessons in this module
                  </summary>
                  <ul className="mt-2 space-y-1 text-[13px] text-[#334155] list-disc pl-5">
                    {m.lessons.map((l) => (
                      <li key={l}>{l.replace(/^Lesson\s+[\d.]+\s+—\s+/, '')}</li>
                    ))}
                  </ul>
                </details>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    asChild
                    className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
                  >
                    <Link href={`/app/fam/a220/${m.id}/lessons`}>
                      <BookOpen className="h-4 w-4 mr-2" />
                      Read the lessons
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="border-[#d7dee8] bg-white text-[#0d213f] hover:bg-[#f7f8fa]"
                  >
                    <Link href={`/app/fam/a220/${m.id}/test`}>
                      <ClipboardCheck className="h-4 w-4 mr-2" />
                      Take the test ({m.questionCount} Q)
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
