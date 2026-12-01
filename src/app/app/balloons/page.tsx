'use client';

import React from 'react';
import Link from 'next/link';
import { Wind, FileText, BookOpen, ClipboardList } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import UnlockCard from '@/components/student/UnlockCard';
import CompassEntryCard from '@/components/compass/CompassEntryCard';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';

export default function BalloonsMenuPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <Wind className="h-3 w-3 text-[#0d213f]" />
            <span>Licence B – Balloons</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            Balloons – Licence Home
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            Study for BREGS and balloon operations/maintenance, plus a TC-style
            experience logbook for the B rating.
          </p>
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
                  Study Hub (Balloons)
                </CardTitle>
                <CardDescription className="text-xs md:text-sm text-[#334155]">
                  Central place to practice, run quizzes, and navigate balloon
                  study topics.
                </CardDescription>
              </CardHeader>

              <CardContent className="text-xs text-[#334155]">
                <ul className="list-disc pl-4 space-y-1">
                  <li>Choose what to study first</li>
                  <li>Flashcards, practice, and test mode</li>
                  <li>Review regulatory and operational requirements</li>
                </ul>
              </CardContent>

              <CardFooter>
                {/* Visual label only — the whole card is the Link
                    (one control per destination). */}
                <div className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] text-sm py-2 text-center">
                  Open Study Hub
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
                  Balloons Logbook (B)
                </CardTitle>
                <CardDescription className="text-xs md:text-sm text-[#334155]">
                  TC-style experience logbook for the B rating, aligned with
                  sample tasks.
                </CardDescription>
              </CardHeader>

              <CardContent className="text-xs text-[#334155]">
                <ul className="list-disc pl-4 space-y-1">
                  <li>Envelope inspections and load tape checks</li>
                  <li>Parachute, vent, burner and fuel system tasks</li>
                  <li>Basket, instruments and technical records inspections</li>
                </ul>
              </CardContent>

              <CardFooter>
                {/* Visual label only — the whole card is the Link
                    (one control per destination). */}
                <div className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] text-sm py-2 text-center">
                  Open Balloons Logbook
                </div>
              </CardFooter>
            </div>
          </Card>
        </Link>
      </div>

      {/* Bússola / Compass — entrada única deste mundo */}
      <CompassEntryCard
        world="balloons"
        blurb="The illustrated guide for BREGS — included in the Balloons pass."
      />

      {/* Study note */}
      <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
        <div className="relative">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2 text-[#0d213f]">
              <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                <FileText className="h-4 w-4 text-[#0d213f]" />
              </span>
              Study note
            </CardTitle>
            <CardDescription className="text-xs text-[#334155]">
              This platform is a supplement—not a replacement—for official
              references.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3 text-sm text-[#334155]">
            <p>
              This platform is a supplement—not a replacement—for official
              references. Many questions are inspired by real exam style, but
              you should always study the official Transport Canada materials
              for deeper understanding.
            </p>

            <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-4">
              <p className="font-semibold text-[#0d213f] mb-1">Exam strategy</p>
              <p className="text-[#334155]">
                Read the whole question, read all options, eliminate the most
                incorrect answers, then choose the best remaining option.
              </p>
            </div>
          </CardContent>
        </div>
      </Card>
    </div>
  );
}
