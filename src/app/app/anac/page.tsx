'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, BookOpen, FileText, Plane, Radio, Wrench } from 'lucide-react';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import ModuleShortcutCard from '@/components/ModuleShortcutCard';
import ForcePtBr from '@/components/anac/ForcePtBr';
import { ROUTES } from '@/lib/routes';

/**
 * ANAC One — home (a "portaria" da família ANAC, irmã do FAA One).
 * Preparação pro exame teórico do MMA (Mecânico de Manutenção
 * Aeronáutica, RBAC 65): o módulo comum Básico + as três habilitações
 * Célula (CEL), Grupo Motopropulsor (GMP) e Aviônicos (AVI). Área TODA
 * em PT-BR (a prova da ANAC é em português). Lançamento 30/nov/2026.
 */
export default function AnacHomePage() {
  return (
    <div className="space-y-6">
      <ForcePtBr />

      {/* Voltar para o Lobby — o MESMO padrão das páginas editoriais
          (News/History/Library): um link só, acima do cabeçalho.
          Rótulo PT = o valor de libBack (a área ANAC é PT-BR fixa). */}
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Voltar para o Lobby
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-sm">
          <Image src="/emblems/anac.png" alt="ANAC One" width={64} height={64} priority />
        </div>
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs font-medium text-[#0d213f]">
            <span>ANAC One — Brasil (ANAC)</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d213f]">
            ANAC One — Início
          </h1>

          <p className="text-sm text-[#334155] max-w-2xl">
            Preparação para o exame teórico do MMA (Mecânico de Manutenção
            Aeronáutica, RBAC 65), estruturada pelas matérias do blueprint
            da ANAC: quatro módulos — Básico, Célula, GMP e Aviônicos —
            1.800 questões, cada uma explicada com a fonte oficial.
          </p>
        </div>
      </div>

      {/* Os quatro módulos */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
          Os quatro módulos
        </h2>
        <p className="text-xs text-[#64748b]">
          Cada módulo é um passe próprio — ou os quatro juntos no Pacote MMA.
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          <ModuleShortcutCard
            title="Básico (Módulo Comum)"
            description="Matemática, ciências, desenho técnico, materiais, eletricidade, peso e balanceamento, regulamentação e mais — 400 questões. Pré-requisito das habilitações, incluído em cada uma delas."
            href={ROUTES.anacBasico}
            moduleKey="anac-basico.basico"
            icon={<BookOpen className="h-4 w-4 text-[#0d213f]" />}
          />

          <ModuleShortcutCard
            title="Célula (CEL)"
            description="Estruturas, entelagem, reparos, soldagem, hidráulico, trem de pouso, pneumático e cabine — 500 questões da habilitação Célula."
            href={ROUTES.anacCel}
            moduleKey="anac-cel.cel"
            icon={<Plane className="h-4 w-4 text-[#0d213f]" />}
          />

          <ModuleShortcutCard
            title="Grupo Motopropulsor (GMP)"
            description="Teoria e construção de motores, combustível, ignição, partida, lubrificação, hélices, instalação e inspeção — 500 questões da habilitação GMP."
            href={ROUTES.anacGmp}
            moduleKey="anac-gmp.gmp"
            icon={<Wrench className="h-4 w-4 text-[#0d213f]" />}
          />

          <ModuleShortcutCard
            title="Aviônicos (AVI)"
            description="Eletrônica básica e digital, instrumentos, sistemas elétricos, comunicação e navegação, inspeção e proteção — 400 questões da habilitação Aviônicos."
            href={ROUTES.anacAvi}
            moduleKey="anac-avi.avi"
            icon={<Radio className="h-4 w-4 text-[#0d213f]" />}
          />
        </div>
      </section>

      {/* Como funcionam as habilitações (DESIGN do ANAC One): o Básico
          é o módulo comum, incluído em cada habilitação; CCT → CHT é a
          jornada real do MMA, contada com honestidade. */}
      <section>
        <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
          <div className="relative">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2 text-[#0d213f]">
                <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                  <FileText className="h-4 w-4 text-[#0d213f]" />
                </span>
                Como funcionam as habilitações
              </CardTitle>
              <CardDescription className="text-xs text-[#334155]">
                O caminho do MMA, do jeito que a ANAC desenha.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-[#334155] space-y-2">
              <p>
                O <strong>Básico</strong> é o módulo comum do RBAC 65,
                pré-requisito das três habilitações — por isso ele está{' '}
                <strong>incluído em cada passe de habilitação</strong>{' '}
                (CEL, GMP e AVI) e também pode ser estudado sozinho.
              </p>
              <p>
                Este app é um suplemento — não substitui as referências
                oficiais da ANAC. Estude sempre o material oficial para
                aprofundar.
              </p>
              <p>
                Aprovado no exame teórico da habilitação, o aluno recebe o{' '}
                <strong>CCT</strong> e trabalha sob supervisão. A{' '}
                <strong>CHT</strong> (habilitação plena) vem depois, com a
                experiência prática comprovada e o exame prático. Este app
                prepara para o exame teórico e ajuda a organizar o estudo
                — <strong>CCT e CHT são emitidos pela ANAC</strong>, nunca
                pelo app.
              </p>
              <p>
                O exame teórico é por módulo, em cadernos de 20 questões
                por matéria, com aprovação a partir de nota 7 (70%). Os
                simulados aqui espelham o caderno: 20 questões, 70% para
                passar, 1 minuto por questão.
              </p>
              <p>
                <Link
                  href={ROUTES.becomeMma}
                  className="font-semibold text-[#0d213f] underline decoration-[#d7dee8] underline-offset-2 hover:decoration-[#0d213f]"
                >
                  Como se tornar um MMA — o guia completo →
                </Link>
              </p>
            </CardContent>
          </div>
        </Card>
      </section>
    </div>
  );
}
