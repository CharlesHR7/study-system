'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

import { useLang, type DictKey } from '@/lib/i18n';
import type { CompassSheetMeta } from '@/lib/compassSheetsIndex';
import { ROUTES } from '@/lib/routes';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Índice das FICHAS DE ESTUDO da Bússola (integração em lote, 1/dez/2026;
// mini-lote EASA na mesma data; onda de aprofundamento de aviónica,
// 2/dez/2026): as 77 fichas produzidas (listagem v2 73/73 + extensão
// R-EASA02 + D-FAA05/06/07 de profundidade de aviónica), organizadas pela
// arquitetura da própria listagem — Camada 1 nas quatro áreas universais,
// Camada 2 extensões de profundidade, Camada 3 mapas de avaliação,
// Camada 4 regulação por agência. Os corpos das fichas são EN (língua de
// produção); o chrome da página segue o idioma da interface. As quatro
// fichas da EASA (D-EASA01, D-EASA02, R-EASA01, R-EASA02) entraram no
// mini-lote depois da importação do Appendix I do Part-66.
const LAYER_KEYS: Record<number, DictKey> = {
  1: 'cpSheetsLayer1',
  2: 'cpSheetsLayer2',
  3: 'cpSheetsLayer3',
  4: 'cpSheetsLayer4',
};

const GROUP_KEYS: Record<string, DictKey> = {
  general: 'cpSheetsGroupGeneral',
  airframe: 'cpSheetsGroupAirframe',
  powerplant: 'cpSheetsGroupPowerplant',
  avionics: 'cpSheetsGroupAvionics',
};

const LAYER1_GROUPS = ['general', 'airframe', 'powerplant', 'avionics'] as const;

export default function CompassSheetsIndexClient({
  sheets,
}: {
  sheets: CompassSheetMeta[];
}) {
  const { t } = useLang();

  const sheetRow = (s: CompassSheetMeta) => (
    <Link key={s.id} href={ROUTES.compassSheet(s.slug)} className="block">
      <Card className="rounded-[30px] border-[#d7dee8] bg-white transition-all hover:bg-[#f7f8fa] hover:shadow-md cursor-pointer">
        <CardContent className="flex items-center gap-3 py-4">
          <FileText className="h-5 w-5 shrink-0 text-[#d97706]" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-[#0d213f]">
              {s.id} — {s.title}
            </span>
          </span>
        </CardContent>
      </Card>
    </Link>
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.compass}>
            <ArrowLeft className="h-4 w-4" /> {t('cpBackToCompass')}
          </Link>
        </Button>
      </div>

      <div>
        <h1 className="flex items-center gap-2 text-2xl font-semibold text-[#0d213f]">
          <FileText className="h-6 w-6 text-[#d97706]" />
          {t('cpTitle')} — {t('cpSheetsTitle')}
        </h1>
        <p className="mt-1 text-sm text-[#64748b]">{t('cpSheetsCardText')}</p>
        <p className="mt-1 text-xs text-[#64748b]">{t('cpSheetsNote')}</p>
      </div>

      {[1, 2, 3, 4].map((layer) => {
        const inLayer = sheets.filter((s) => s.layer === layer);
        if (inLayer.length === 0) return null;
        return (
          <div key={layer}>
            <h2 className="mb-3 text-sm font-semibold tracking-tight text-[#0d213f]">
              {t(LAYER_KEYS[layer])}
            </h2>
            {layer === 1 ? (
              <div className="space-y-6">
                {LAYER1_GROUPS.map((g) => (
                  <div key={g}>
                    <h3 className="font-display text-base font-extrabold tracking-tight text-[#0d213f]">
                      {t(GROUP_KEYS[g])}
                    </h3>
                    <div className="mt-3 space-y-3">
                      {inLayer.filter((s) => s.group === g).map(sheetRow)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">{inLayer.map(sheetRow)}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
