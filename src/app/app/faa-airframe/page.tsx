'use client';

import React from 'react';
import { FileText, Plane } from 'lucide-react';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';

import ModuleShortcutCard from '@/components/ModuleShortcutCard';
import UnlockCard from '@/components/student/UnlockCard';
import { ROUTES } from '@/lib/routes';

export default function FaaLicenceHomePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
          <span>FAA One — Airframe (AMA)</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          Airframe — Home
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          Prepare for the FAA Mechanic Airframe written exam: metallic and non-metallic structures and repairs, flight controls, inspection, landing gear, hydraulic and pneumatic systems, environmental systems, instruments, communication and navigation, fuel, electrical, ice and rain protection, fire protection, rotorcraft fundamentals and water & waste — 600 questions across the 15 ACS areas, each explained with its official source.
        </p>
      </div>

      {/* Cartão de desbloqueio (Esqueleto, estágio 2) */}
      <UnlockCard productId="faa-airframe" />

      {/* O módulo da prova */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
          Study module
        </h2>

        <div className="grid gap-3 md:grid-cols-2">
          <ModuleShortcutCard
            title="Airframe Written Exam (AMA)"
            description="Flashcards, smart practice and full 100-question mock exams across the 15 ACS areas."
            href={ROUTES.faaAirframeExam}
            moduleKey="faa-airframe.airframe"
            icon={<Plane className="h-4 w-4 text-[#0d213f]" />}
          />
        </div>
      </section>

      {/* Nota obrigatória (DESIGN): preparação pras escritas; a FAA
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
                This app prepares you for the written exam — nothing more, nothing less.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-[#334155] space-y-2">
              <p>
                The real FAA written exam has 100 questions and a 70% pass
                mark, with 2 hours to complete it. The mock exams here use
                the house training format: 100 questions, 70% to pass,
                1 minute per question.
              </p>
              <p>
                Eligibility, the experience requirements of 14 CFR Part 65 and
                the oral &amp; practical test with a Designated Mechanic
                Examiner are handled by the FAA. Passing these mock exams does
                not grant any certificate.
              </p>
            </CardContent>
          </div>
        </Card>
      </section>
    </div>
  );
}
