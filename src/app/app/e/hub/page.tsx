'use client';

import React from 'react';
import Link from 'next/link';
import { Radio, ArrowRight, BookOpen } from 'lucide-react';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { ROUTES } from '@/lib/routes';

type HubItem = {
  id: string;
  name: string;
  desc: string;
  href: string;
  note?: string;
};

export default function EHubPage() {
  const items: HubItem[] = [
    {
      id: 'sp',
      name: 'Standard Practices – Avionics',
      desc: 'Science & math, wiring practices, hardware, tools, electricity/electronics, corrosion and NDT.',
      href: ROUTES.eStandardPractices,
    },
    {
      id: 'rating',
      name: 'E Rating – Avionics (Systems & Theory)',
      desc: 'Communication, navigation, surveillance, autopilot, instruments, power distribution and troubleshooting.',
      href: ROUTES.eRatingAvionics,
    },
    {
      id: 'logbook',
      name: 'Logbook – Maintenance Experience',
      desc: 'Record tasks by ATA, aircraft and signatories.',
      href: ROUTES.eLogbook,
      note: 'TC-style experience logbook — sample tasks, signatory management, print / export ready.',
    },
  ];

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
            E Hub (Module chooser)
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            Choose what you want to study first.
          </p>
        </div>
      </div>

      {/* Hub options */}
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((it) => (
          <Link key={it.id} href={it.href} className="block">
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
                    {it.name}
                  </CardTitle>
                  <CardDescription className="text-xs md:text-sm text-[#334155]">
                    {it.desc}
                  </CardDescription>
                </CardHeader>

                <CardContent className="text-xs text-[#334155]">
                  {it.note ??
                    'Practice, flashcards and test mode using the same AdvancedEngine workflow.'}
                </CardContent>

                <CardFooter>
                  <Button
                    variant="outline"
                    size="sm"
                    className={'w-full ' + outlineBtn}
                    type="button"
                    tabIndex={-1}
                  >
                    Open <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardFooter>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
