'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, BookOpen, FileText, Plane, Wrench } from 'lucide-react';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import ModuleShortcutCard from '@/components/ModuleShortcutCard';
import { ROUTES } from '@/lib/routes';

/**
 * FAA One — home (a "portaria" da família FAA, irmã do AME One).
 * Três provas escritas da FAA (14 CFR Part 65, molde ACS FAA-S-ACS-1),
 * cada uma um produto-licença de um módulo só: General (AMG), Airframe
 * (AMA) e Powerplant (AMP). Lançamento 30/nov/2026.
 */
export default function FaaHomePage() {
  return (
    <div className="space-y-6">
      {/* Voltar para o Lobby — o MESMO padrão das páginas editoriais
          (News/History/Library): um link só, acima do cabeçalho. */}
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Back to the Lobby
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-sm">
          <Image src="/emblems/faa.png" alt="FAA One" width={64} height={64} priority />
        </div>
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <span>FAA One — United States (FAA)</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            FAA One — Home
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            Preparation for the FAA Mechanic (A&amp;P) written exams, structured
            by the Mechanic ACS (FAA-S-ACS-1): three exams — General, Airframe
            and Powerplant — 1,500 questions, each explained with its official
            source.
          </p>
        </div>
      </div>

      {/* As três provas */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
          The three written exams
        </h2>
        <p className="text-xs text-[#64748b]">
          Each exam is its own pass — or take all three in the A&amp;P Bundle.
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          <ModuleShortcutCard
            title="General (AMG)"
            description="Regulations, physics & math, drawings, weight & balance, materials, fluid lines, corrosion, ground ops, inspection, electricity — 400 questions."
            href={ROUTES.faaGeneral}
            moduleKey="faa-general.general"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />

          <ModuleShortcutCard
            title="Airframe (AMA)"
            description="Structures and repairs, and every airframe system — 600 questions across the 15 ACS areas."
            href={ROUTES.faaAirframe}
            moduleKey="faa-airframe.airframe"
            icon={<Plane className="h-4 w-4 text-[#0d213f]" />}
          />

          <ModuleShortcutCard
            title="Powerplant (AMP)"
            description="Reciprocating and turbine engines, their systems, propellers and APU — 500 questions."
            href={ROUTES.faaPowerplant}
            moduleKey="faa-powerplant.powerplant"
            icon={<Wrench className="h-4 w-4 text-[#0d213f]" />}
          />
        </div>
      </section>

      {/* Nota obrigatória (DESIGN): o app prepara pras escritas; a FAA
          concede o certificado. */}
      <section>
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
                This app prepares you for the written exams — nothing more, nothing less.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-[#334155] space-y-2">
              <p>
                Each real FAA written exam has 100 questions and a 70% pass
                mark. The mock exams here mirror it exactly: 100 questions,
                70% to pass, 1 minute per question.
              </p>
              <p>
                Eligibility, the experience requirements of 14 CFR Part 65 and
                the oral &amp; practical test with a Designated Mechanic
                Examiner are handled by the FAA. Passing these mock exams does
                not grant any certificate.
              </p>
              <p>
                <Link
                  href={ROUTES.becomeAp}
                  className="font-semibold text-[#0d213f] underline decoration-[#d7dee8] underline-offset-2 hover:decoration-[#0d213f]"
                >
                  How to become an A&amp;P mechanic — the full guide →
                </Link>
              </p>
            </CardContent>
          </div>
        </Card>
      </section>
    </div>
  );
}
