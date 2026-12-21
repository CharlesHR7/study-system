'use client';

import React from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';

// Cartão de entrada das Study Sheets nas homes dos espaços (UM por
// espaço — um controlo por destino). Substitui o antigo
// CompassEntryCard (família Compass legada /app/compass/[world],
// aposentada por ordem do dono, 21/dez/2026): o destino atual das
// folhas é a casa das Study Sheets da licença (casa/ame, no caso dos
// espaços AME que usam este cartão). A cópia segue o i18n da casa —
// nada de "grátis para todas as contas": as folhas vivem no passe da
// licença / pack, e a amostra é o modo demo (decisão do dono,
// 21/dez/2026).
export default function SheetsEntryCard({
  href,
  blurb,
}: {
  href: string;
  blurb: string;
}) {
  const { t } = useLang();
  return (
    <section className="space-y-2">
      <h2 className="text-sm font-semibold tracking-tight text-[#0d213f]">
        {t('sbSheets')}
      </h2>
      <Link href={href} className="block">
        <Card className="relative h-full overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md transition-all hover:bg-[#e6ebf1] hover:shadow-md cursor-pointer">
          <div className="relative">
            <CardHeader>
              <CardTitle className="text-base md:text-lg flex items-center gap-2 text-[#0d213f]">
                <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                  <FileText className="h-4 w-4 text-[#0d213f]" />
                </span>
                {t('stCompassT')}
              </CardTitle>
              <CardDescription className="text-xs md:text-sm text-[#334155]">
                {blurb}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-[#334155]">
              <p>{t('stCompassD')}</p>
            </CardContent>
            <CardFooter>
              {/* Visual label only — the whole card is the Link
                  (one control per destination). */}
              <div className="w-full rounded-xl border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] text-sm py-2 text-center">
                {t('shOpenSheets')}
              </div>
            </CardFooter>
          </div>
        </Card>
      </Link>
    </section>
  );
}
