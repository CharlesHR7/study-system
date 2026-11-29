'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Radio, BookOpen, ClipboardList, FileText } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function EMenuPage() {
  const glassCard =
    'relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md';
  const outlineBtn =
    'border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]';
  const glassOverlays = (
    <>
    </>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <Radio className="h-3 w-3 text-[#0d213f]" />
            <span>Licence E – Avionics</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            E – Licence Home
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            Access your E-rating study modules or open the TC-style avionics
            logbook.
          </p>
        </div>

        <Button asChild variant="outline" size="sm" className={outlineBtn}>
          <Link href={ROUTES.appHome} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </Button>
      </div>

      {/* Top cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* E Hub */}
        <Link href={ROUTES.eHub} className="block">
          <Card
            className={[
              glassCard,
              'h-full transition-all hover:bg-[#e6ebf1] hover:shadow-md cursor-pointer',
            ].join(' ')}
          >
            {glassOverlays}
            <div className="relative">
              <CardHeader>
                <CardTitle className="text-base md:text-lg flex items-center gap-2 text-[#0d213f]">
                  <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                    <BookOpen className="h-4 w-4 text-[#0d213f]" />
                  </span>
                  E Hub (Module chooser)
                </CardTitle>
                <CardDescription className="text-xs md:text-sm text-[#334155]">
                  Choose between Standard Practices and Avionics Systems.
                </CardDescription>
              </CardHeader>

              <CardContent className="text-xs text-[#334155]">
                <ul className="list-disc pl-4 space-y-1">
                  <li>Standard Practices – Avionics</li>
                  <li>E Rating – Avionics Systems &amp; Theory</li>
                  <li>Flashcards, Practice, and Test mode</li>
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  variant="outline"
                  size="sm"
                  className={'w-full ' + outlineBtn}
                >
                  Open E Hub
                </Button>
              </CardFooter>
            </div>
          </Card>
        </Link>

        {/* Logbook */}
        <Link href={ROUTES.eLogbook} className="block">
          <Card
            className={[
              glassCard,
              'h-full transition-all hover:bg-[#e6ebf1] hover:shadow-md cursor-pointer',
            ].join(' ')}
          >
            {glassOverlays}
            <div className="relative">
              <CardHeader>
                <CardTitle className="text-base md:text-lg flex items-center gap-2 text-[#0d213f]">
                  <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                    <ClipboardList className="h-4 w-4 text-[#0d213f]" />
                  </span>
                  E Logbook
                </CardTitle>
                <CardDescription className="text-xs md:text-sm text-[#334155]">
                  TC-style experience logbook for the E rating.
                </CardDescription>
              </CardHeader>

              <CardContent className="text-xs text-[#334155]">
                <ul className="list-disc pl-4 space-y-1">
                  <li>Official TC sample tasks</li>
                  <li>Signatory management</li>
                  <li>Print / export ready</li>
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  variant="outline"
                  size="sm"
                  className={'w-full ' + outlineBtn}
                >
                  Open Logbook
                </Button>
              </CardFooter>
            </div>
          </Card>
        </Link>
      </div>

      {/* Study note */}
      <Card className={glassCard}>
        {glassOverlays}
        <div className="relative">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2 text-[#0d213f]">
              <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                <FileText className="h-4 w-4 text-[#0d213f]" />
              </span>
              Study note
            </CardTitle>
            <CardDescription className="text-xs text-[#334155]">
              Always rely on official Transport Canada references.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 text-sm text-[#334155]">
            <p>
              AME ONE is a supplement—not a replacement—for official material.
              Use it to reinforce concepts and exam technique.
            </p>

            <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-4">
              <p className="font-semibold text-[#0d213f] mb-1">Exam strategy</p>
              <p className="text-[#334155]">
                Read carefully, eliminate wrong answers, then select the best
                remaining option.
              </p>
            </div>
          </CardContent>
        </div>
      </Card>
    </div>
  );
}
