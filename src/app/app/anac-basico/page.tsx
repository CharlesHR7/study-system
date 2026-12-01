'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, BookOpen } from 'lucide-react';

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

export default function AnacLicenceHomePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
          <span>ANAC One — Básico (Módulo Comum)</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          Básico — Início
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          Prepare-se para o módulo comum do MMA (RBAC 65): matemática, ciências aplicadas, desenho técnico, inglês técnico, conhecimentos sobre aeronaves, materiais e processos, corrosão, tubulações e conexões, combustíveis e lubrificantes, eletricidade, geradores e motores elétricos, peso e balanceamento, metrologia e ferramentas, inspeção e documentação, manuseio no solo e regulamentação — 400 questões em 16 matérias, cada uma explicada com a fonte oficial.
        </p>
      </div>

      {/* Cartão de desbloqueio (Esqueleto, estágio 2) */}
      <UnlockCard productId="anac-basico" />

      {/* O módulo de estudo */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
          Módulo de estudo
        </h2>

        <div className="grid gap-3 md:grid-cols-2">
          <ModuleShortcutCard
            title="Módulo Básico — exame teórico"
            description="Flashcards, prática inteligente e simulados de 20 questões (o caderno da ANAC) nas 16 matérias do blueprint."
            href={ROUTES.anacBasicoModule}
            moduleKey="anac-basico.basico"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />
        </div>

      </section>

      {/* Nota obrigatória (DESIGN): preparação pro exame teórico; a
          ANAC concede o CCT e a CHT. */}
      <section>
        <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
          <div className="relative">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2 text-[#0d213f]">
                <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                  <FileText className="h-4 w-4 text-[#0d213f]" />
                </span>
                Nota de estudo
              </CardTitle>
              <CardDescription className="text-xs text-[#334155]">
                Este app prepara você para o exame teórico — nada mais, nada menos.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-[#334155] space-y-2">
              <p>
                O exame teórico da ANAC é por módulo, em cadernos de 20
                questões por matéria, com aprovação a partir de nota 7
                (70%). Os simulados aqui espelham o caderno: 20 questões,
                70% para passar, 1 minuto por questão.
              </p>
              <p>
                O CCT, a experiência prática e o exame prático da CHT são
                conduzidos pela ANAC. Passar nos simulados daqui não
                concede certificado nenhum.
              </p>
            </CardContent>
          </div>
        </Card>
      </section>
    </div>
  );
}
