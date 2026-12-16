'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, ArrowLeft, FileText } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Bússola da CASA — LIMPEZA do proprietário (Charles, 16/dez/2026):
// "Faz o limpa dentro do Compass, lá dentro deixar só as sheets."
// A página da casa fica SÓ com as Fichas de Estudo (Study Sheets): saem
// os cartões de apresentação ("O que é a Bússola" / "Uma regra antes de
// começar") e os cartões-guia das quatro áreas universais. NADA do
// conteúdo dos guias foi apagado: eles continuam vivos dentro dos
// mundos de cada licença (cartão CompassEntryCard nas páginas das
// licenças → /app/compass/[world] → assunto), exactamente como já
// estavam — a casa é que deixa de os repetir. As fichas são a
// substância da Bússola (inversão de 1/dez/2026) e agora são também a
// página inteira.
// ACESSO (decisão final do Charles, 30/nov/2026 ~21:35): a Bússola
// inteira é GRÁTIS pra qualquer conta logada.
export default function CompassHouseClient() {
  const { t } = useLang();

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

      {/* O QUE SÃO AS FICHAS — explicação curta para quem aterra na
          página (aditamento do proprietário, 16/dez/2026: "para o user
          quando ele acessar a página"): o que são, como se usam e as
          duas notas honestas — não substituem o material oficial e,
          por agora, estão em inglês. A declaração da fase EN-only
          (AV-12) vive agora nesta nota; o cartão abaixo já não a
          repete. O índice das fichas mantém a sua própria. */}
      <Card className="rounded-[30px] border-[#d7dee8] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-[#0d213f]">{t('cpSheetsIntroTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-[#334155]">
          <p>{t('cpSheetsIntro')}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#64748b]">{t('cpSheetsIntroNote')}</p>
        </CardContent>
      </Card>

      {/* AS FICHAS DE ESTUDO — a página inteira da casa (limpeza de
          16/dez/2026). A experiência das fichas vive em
          /app/compass/sheets (índice e folha), sem alterações. */}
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
                {/* AV-12 (Missão 4): a declaração da fase EN-only vivia
                    aqui (cpSheetsNote); desde o aditamento de 16/dez/2026
                    ela está na nota do bloco de introdução acima, para
                    não sair duas vezes na mesma página. O índice das
                    fichas mantém a sua. */}
              </span>
            </CardContent>
          </Card>
        </Link>
      </div>

    </div>
  );
}
