'use client';

import React from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { useLang } from '@/lib/i18n';
import { ROUTES } from '@/lib/routes';

/**
 * Cartão final das homes AME — esqueleto comum às três famílias
 * (Alternativa A, decisão do dono 4/dez/2026):
 *   (i)   âmbito — suplemento, não substituto das referências oficiais;
 *   (ii)  o exame real, espelhado — factos TC verificados (TP 14038E;
 *         Standard 566 — dossiê 01 em auditoria/dossie-factos-tc-notas-ame);
 *   (iii) quem concede — a Transport Canada emite; passar aqui não
 *         concede nada + link para o guia /become-ame.
 * variant 'mes' = M/E/S (técnicos 90 + REGS 50); 'balloons' = BREGS 25.
 */
export default function LicenceStudyNote({
  variant,
}: {
  variant: 'mes' | 'balloons';
}) {
  const { t } = useLang();

  return (
    <section>
      <Card className="relative overflow-hidden rounded-[30px] border-[#d7dee8] bg-[#f7f8fa] backdrop-blur-md">
        <div className="relative">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2 text-[#0d213f]">
              <span className="h-8 w-8 rounded-2xl bg-[#f7f8fa] border border-[#d7dee8] flex items-center justify-center">
                <FileText className="h-4 w-4 text-[#0d213f]" />
              </span>
              {t('snTitle')}
            </CardTitle>
            <CardDescription className="text-xs text-[#334155]">
              {t('snScope')}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-[#334155] space-y-2">
            <p>{variant === 'balloons' ? t('snExamBal') : t('snExamMES')}</p>
            <p>{t('snGrants')}</p>
            <p>
              <Link
                href={ROUTES.becomeAme}
                className="font-semibold text-[#0d213f] underline decoration-[#d7dee8] underline-offset-2 hover:decoration-[#0d213f]"
              >
                {t('snGuide')}
              </Link>
            </p>
          </CardContent>
        </div>
      </Card>
    </section>
  );
}
