// src/app/app/m/hub/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Plane, Lock, Unlock } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import {
  getStudentState,
  hasModuleFromState,
  type StudentState,
} from '@/lib/entitlementsClient';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type ModuleItem = {
  id: string;
  name: string;
  desc: string;
  href: string;
  moduleKey: string; // modelo novo only
};

export default function MHubPage() {
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);

  useEffect(() => {
    let alive = true;

    (async () => {
      const s = await getStudentState();
      if (!alive) return;
      setStudent(s);
      setReady(true);
    })();

    return () => {
      alive = false;
    };
  }, []);

  const modules: ModuleItem[] = [
    {
      id: 'stdp',
      name: 'Standard Practices (STDP)',
      desc: 'Safety, tools, corrosion, hardware, inspections, math and physics.',
      href: ROUTES.mStandardPractices,
      moduleKey: 'm.standard-practices',
    },
    {
      id: 'af',
      name: 'Airframe (AF)',
      desc: 'Structures, systems, controls, composites and rigging.',
      href: ROUTES.mAirframe,
      moduleKey: 'm.airframe',
    },
    {
      id: 'pp',
      name: 'Powerplant (PP)',
      desc: 'Engines, fuel, ignition, lubrication and operation.',
      href: ROUTES.mPowerplant,
      moduleKey: 'm.powerplant',
    },
    {
      id: 'regs',
      name: 'REGS – Regulatory Requirements',
      desc: 'CARs & Standards for AME licensing.',
      href: ROUTES.regs,
      moduleKey: 'regs.core',
    },
    {
      id: 'logbook',
      name: 'Logbook – Maintenance Experience',
      desc: 'Record tasks by ATA, aircraft and signatories.',
      href: ROUTES.mLogbook,
      moduleKey: 'm.logbook',
    },
  ];

  const hasModule = (key: string) => {
    if (!ready || !student) return false;
    return hasModuleFromState(student, key);
  };

  return (
    <div className="space-y-6">
      {/* Header (dark/glass friendly) */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f] border border-[#d7dee8] backdrop-blur-md">
            <Plane className="h-3 w-3" />
            <span>M – Aircraft Maintenance Engineer</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            M – Study Modules
          </h1>
          <p className="text-sm text-[#64748b]">
            Unlock modules individually as you need them.
          </p>
        </div>

        <Button
          asChild
          size="sm"
          className="border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
          variant="outline"
        >
          <Link href={ROUTES.m} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </Button>
      </div>

      {/* Modules card (dark/glass) */}
      <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
        {/* overlays obrigatórios */}

        <CardHeader className="relative">
          <CardTitle className="text-[#0d213f]">Modules</CardTitle>
          <CardDescription className="text-[#64748b]">
            Choose a module below. Locked modules require unlock.
          </CardDescription>
        </CardHeader>

        <CardContent className="relative space-y-2">
          {modules.map((m) => {
            const unlocked = hasModule(m.moduleKey);

            return (
              <div
                key={m.id}
                className="flex flex-col gap-3 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="space-y-1">
                  <p className="font-medium text-sm text-[#0d213f]">{m.name}</p>
                  <p className="text-xs text-[#64748b]">{m.desc}</p>
                </div>

                <div className="flex items-center justify-between gap-3 md:justify-end">
                  {/* Status badge */}
                  {!ready ? null : unlocked ? (
                    <Badge className="gap-1 border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f]">
                      <Unlock className="h-3 w-3" />
                      Unlocked
                    </Badge>
                  ) : (
                    <Badge className="gap-1 border border-[#d7dee8] bg-transparent text-[#0d213f]">
                      <Lock className="h-3 w-3" />
                      Locked
                    </Badge>
                  )}

                  {/* Action button */}
                  {unlocked ? (
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
                    >
                      <Link href={m.href} className="flex items-center">
                        Open <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  ) : (
                    <Button
                      asChild
                      size="sm"
                      className="border border-[#d7dee8] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
                    >
                      <Link href={ROUTES.student} className="flex items-center">
                        Unlock <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
