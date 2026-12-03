// src/app/app/m/page.tsx
'use client';

import React from 'react';
import {
  Wrench,
  FileText,
  ClipboardList,
  ShieldCheck,
  Plane,
  Cog,
} from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

import ModuleShortcutCard from '@/components/ModuleShortcutCard';
import UnlockCard from '@/components/student/UnlockCard';
import CompassEntryCard from '@/components/compass/CompassEntryCard';
import { ROUTES } from '@/lib/routes';

export default function MMenuPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <Wrench className="h-3 w-3 text-[#0d213f]" />
            <span>Licence M — Airplane &amp; Helicopter</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            M — Home
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            Jump straight into your study modules (STDP, Airframe, Powerplant,
            REGS) and the TC-style logbook.
          </p>
        </div>
      </div>

      {/* Cartão de desbloqueio (Esqueleto, estágio 2): a venda mora
          aqui; quem já tem o passe vê só a linha de estado. */}
      <UnlockCard productId="m" />

      {/* NF-03 (Missão 4, decisão do dono 3/dez): o cartão "M Hub" foi
          REMOVIDO — era redundante com os atalhos directos abaixo. A
          página do hub (/app/m/hub) continua a existir; o logbook que
          ela listava continua alcançável pela porta Logbook do Lobby
          (/app/logbook resolve o logbook do próprio utilizador). */}

      {/* Direct module shortcuts */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
          Direct module shortcuts
        </h2>
        <p className="text-xs text-[#64748b]">
          If you already know what you want, jump straight in.
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          <ModuleShortcutCard
            title="Standard Practices (STDP)"
            description="Hardware, tools, processes, measurements and best practices."
            href={ROUTES.mStandardPractices}
            moduleKey="m.standard-practices"
            icon={<Cog className="h-4 w-4 text-[#0d213f]" />}
          />

          <ModuleShortcutCard
            title="Airframe (AF)"
            description="Structures, flight controls, systems, and airframe maintenance topics."
            href={ROUTES.mAirframe}
            moduleKey="m.airframe"
            icon={<Plane className="h-4 w-4 text-[#0d213f]" />}
          />

          <ModuleShortcutCard
            title="Powerplant (PP)"
            description="Engines, fuel & lubrication systems, ignition, starting and performance."
            href={ROUTES.mPowerplant}
            moduleKey="m.powerplant"
            icon={<Wrench className="h-4 w-4 text-[#0d213f]" />}
          />

          <ModuleShortcutCard
            title="Regulatory Requirements (CARs / REGS)"
            description="Regulations & standards relevant to AME licensing and maintenance."
            href={`${ROUTES.regs}?from=m`}
            moduleKey="regs.core"
            icon={<ShieldCheck className="h-4 w-4 text-[#0d213f]" />}
          />
        </div>
      </section>

      {/* Bússola / Compass — entrada única deste mundo */}
      <CompassEntryCard
        world="m"
        blurb="Start with Standard Practices — the Airframe and Powerplant guides are free for every account too."
      />

      {/* Small note */}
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
                This platform is a supplement—not a replacement—for official references.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-[#334155] space-y-2">
              <p>
                Many questions are inspired by real exam style, but you should
                always study the official Transport Canada materials for deeper
                understanding.
              </p>
              <p>
                Exam strategy: read the whole question, read all options,
                eliminate the most incorrect answers, then choose the best
                remaining option.
              </p>
            </CardContent>
          </div>
        </Card>
      </section>
    </div>
  );
}
