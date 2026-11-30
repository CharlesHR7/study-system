'use client';

import React from 'react';
import Link from 'next/link';
import { Compass } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';

// Cartão de entrada da Bússola nas homes dos mundos (UM por mundo — um
// controle por destino). As homes dos mundos são em inglês fixo, então o
// cartão segue a convenção da página; a página da Bússola em si é i18n.
export default function CompassEntryCard({
  world,
  blurb,
}: {
  world: string;
  blurb: string;
}) {
  return (
    <section className="space-y-2">
      <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
        Compass — illustrated subject guides
      </h2>
      <Link href={ROUTES.compassWorld(world)} className="block">
        <Card className="relative h-full overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md transition-all hover:bg-[#e6ebf1] hover:shadow-md cursor-pointer">
          <div className="relative">
            <CardHeader>
              <CardTitle className="text-base md:text-lg flex items-center gap-2 text-[#0d213f]">
                <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                  <Compass className="h-4 w-4 text-[#0d213f]" />
                </span>
                Compass
              </CardTitle>
              <CardDescription className="text-xs md:text-sm text-[#334155]">
                {blurb}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-[#334155]">
              <ul className="list-disc pl-4 space-y-1">
                <li>What it is, what it is for, and how it works — illustrated</li>
                <li>The key points that matter most, subject by subject</li>
                <li>Included in the licence pass — no separate charge</li>
              </ul>
            </CardContent>
            <CardFooter>
              {/* Visual label only — the whole card is the Link
                  (one control per destination). */}
              <div className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] text-sm py-2 text-center">
                Open the Compass
              </div>
            </CardFooter>
          </div>
        </Card>
      </Link>
    </section>
  );
}
