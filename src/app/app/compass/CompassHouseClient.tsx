'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, BookOpen, ArrowLeft, FileText } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import {
  COMPASS_HOUSE_AREAS,
  compassSubject,
  compassWorld,
  type CompassSubject,
} from '@/lib/compass';
import { ROUTES } from '@/lib/routes';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Bússola da CASA (Charles, 30/nov/2026): o resumão por cima dos mundos.
// O conhecimento técnico é comum a todas as agências — só o nome muda —
// então a casa apresenta as QUATRO ÁREAS UNIVERSAIS e aponta pro
// conteúdo canônico que já existe nos mundos (nada duplicado, nada
// removido; os cartões por licença seguem onde estão). Regulamentação
// NÃO entra nas áreas universais: cada agência tem suas regras, e os
// guias de REGS ficam dentro da licença AME.
// ACESSO (decisão final do Charles, 30/nov/2026 ~21:35): a Bússola
// inteira é GRÁTIS pra qualquer conta logada — as linhas NÃO carregam
// selo de acesso nenhum (nem "amostra", nem "disponível"). O único
// selo possível é o de CONTEÚDO: "em produção" quando o guia ainda
// não existe, e "Deep dive" no aprofundamento de estruturas (descreve
// profundidade, não acesso).
export default function CompassHouseClient() {
  const { t } = useLang();

  const chip = (s: CompassSubject) => {
    if (!s.content) {
      return (
        <span className="rounded-full bg-[#f7f8fa] border border-[#d7dee8] px-2.5 py-0.5 text-[11px] font-semibold text-[#64748b]">
          {t('cpInProduction')}
        </span>
      );
    }
    return null;
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Voltar para o Lobby — o MESMO padrão das páginas editoriais
          (News/History/Library): um link só, acima do título. */}
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> {t('libBack')}
          </Link>
        </Button>
      </div>

      <div>
        <h1 className="flex items-center gap-2 text-2xl font-semibold text-[#0d213f]">
          <Compass className="h-6 w-6 text-[#d97706]" />
          {t('cpTitle')} — {t('cpHouseName')}
        </h1>
        <p className="mt-1 text-sm text-[#64748b]">{t('cpHouseSubtitle')}</p>
      </div>

      {/* 1) A PROPOSTA DA CAMADA DA CASA */}
      <Card className="rounded-[30px] border-[#d7dee8] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">{t('cpProposalTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-[#334155]">
          <p>{t('cpHouseIntro')}</p>
        </CardContent>
      </Card>

      <Card className="rounded-[30px] border-amber-300 bg-amber-50">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base text-[#92400e]">
            <BookOpen className="h-4 w-4" />
            {t('cpPrincipleTitle')}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-[#78350f]">
          <p>{t('cpPrinciple')}</p>
        </CardContent>
      </Card>

      {/* 2) AS FICHAS DE ESTUDO — A ENTRADA PRINCIPAL da casa
          (inversão decidida pelo Charles, 1/dez/2026 ~23:29: "Inverter:
          Study Sheets em destaque, guias embaixo" — depois da integração
          em lote, as 70 fichas viraram a substância da Bússola; os guias
          das quatro áreas descem pra camada de apoio, sem nada
          removido). */}
      <div>
        <h2 className="mb-3 text-sm font-semibold tracking-tight text-[#0d213f]">
          {t('cpSheetsTitle')}
        </h2>
        <Link href={ROUTES.compassSheets} className="block">
          <Card className="rounded-[30px] border-amber-300 bg-white shadow-md transition-all hover:bg-[#f7f8fa] hover:shadow-lg cursor-pointer">
            <CardContent className="flex items-center gap-3 py-5">
              <FileText className="h-7 w-7 shrink-0 text-[#d97706]" />
              <span className="min-w-0 flex-1">
                <span className="block text-base font-semibold text-[#0d213f]">
                  {t('cpTitle')} — {t('cpSheetsTitle')}
                </span>
                <span className="block text-xs leading-relaxed text-[#64748b]">
                  {t('cpSheetsCardText')}
                </span>
                {/* AV-12 (Missão 4): a fase EN-only das fichas declara-se
                    também aqui, na porta principal — o mesmo texto exacto
                    (cpSheetsNote) que o índice das fichas já mostra. */}
                <span className="block text-xs leading-relaxed text-[#64748b]">
                  {t('cpSheetsNote')}
                </span>
              </span>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* 3) AS QUATRO ÁREAS UNIVERSAIS — camada de apoio (guias): cada
          uma aponta pro guia canônico que já existe no mundo dono do
          assunto. */}
      <div>
        <h2 className="mb-3 text-sm font-semibold tracking-tight text-[#0d213f]">
          {t('cpHouseAreasTitle')}
        </h2>
        <div className="space-y-6">
          {COMPASS_HOUSE_AREAS.map((area) => (
            <div key={area.key}>
              <h3 className="font-display text-base font-extrabold tracking-tight text-[#0d213f]">
                {area.aliases}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#64748b]">{t(area.introKey)}</p>
              <div className="mt-3 space-y-3">
                {area.links.map((link) => {
                  const world = compassWorld(link.world);
                  const subject = compassSubject(link.world, link.subject);
                  if (!world || !subject) return null;
                  return (
                    <Link
                      key={`${link.world}/${link.subject}`}
                      href={ROUTES.compassSubject(world.key, subject.key)}
                      className="block"
                    >
                      <Card className="rounded-[30px] border-[#d7dee8] bg-white transition-all hover:bg-[#f7f8fa] hover:shadow-md cursor-pointer">
                        <CardContent className="flex items-center gap-3 py-4">
                          <img
                            src={world.emblem}
                            alt=""
                            className="h-8 w-8 shrink-0 rounded-full object-contain"
                          />
                          <span className="min-w-0 flex-1">
                            {/* Sem sub-rótulo de licença aqui (Charles, 30/nov/2026):
                                na página universal da casa a licença é só a
                                prateleira do guia, não a identidade dele. */}
                            <span className="block truncate text-sm font-semibold text-[#0d213f]">
                              {t('cpTitle')} — {t(subject.nameKey)}
                            </span>
                          </span>
                          {link.deepDive ? (
                            <span className="rounded-full bg-[#eef1f5] px-2.5 py-0.5 text-[11px] font-bold text-[#0d213f]">
                              {t('cpDeepDive')}
                            </span>
                          ) : null}
                          {chip(subject)}
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-[#64748b]">{t('cpHouseRegsNote')}</p>
      </div>

    </div>
  );
}
