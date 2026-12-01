'use client';

import React from 'react';
import Link from 'next/link';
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

export default function AnacLicenceHomePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
          <span>ANAC One — Célula (CEL)</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
          Célula — Início
        </h1>

        <p className="text-sm text-[#334155] max-w-2xl">
          Prepare-se para a habilitação Célula do MMA (RBAC 65): estruturas e controle, entelagem, pintura, reparos estruturais, soldagem, materiais compostos, montagem e alinhamento, proteção, sistemas elétricos, instrumentos, comunicação e navegação, hidráulico e trem de pouso, pneumático e cabine — 500 questões em 14 matérias, cada uma explicada com a fonte oficial. O módulo Básico está incluído neste passe.
        </p>
      </div>

      {/* Cartão de desbloqueio (Esqueleto, estágio 2) */}
      <UnlockCard productId="anac-cel" />

      {/* O módulo de estudo */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
          Módulo de estudo
        </h2>

        <div className="grid gap-3 md:grid-cols-2">
          <ModuleShortcutCard
            title="Habilitação Célula — exame teórico"
            description="Flashcards, prática inteligente e simulados de 20 questões (o caderno da ANAC) nas 14 matérias do blueprint."
            href={ROUTES.anacCelModule}
            moduleKey="anac-cel.cel"
            icon={<Plane className="h-4 w-4 text-[#0d213f]" />}
          />
        </div>

        <p className="text-sm text-[#64748b]">
          O módulo Básico está incluído neste passe —{' '}
          <Link
            href={ROUTES.anacBasicoModule}
            className="font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
          >
            abrir o Módulo Básico
          </Link>
        </p>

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
