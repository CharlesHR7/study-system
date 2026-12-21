'use client';

import React from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';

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
 *
 * MODELO NOVO (dono, 21/dez/2026): o cartão deixa o cinzento antigo
 * (rounded-[30px] bg-[#f7f8fa]) e entra na anatomia dos cartões dos
 * espaços — branco, rounded-[26px], sombra suave, título display —
 * a mesma do SpaceAccessCard. Textos e link INTOCADOS.
 */
export default function LicenceStudyNote({
  variant,
}: {
  variant: 'mes' | 'balloons';
}) {
  const { t } = useLang();

  return (
    <section className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
      <h3 className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0d213f]">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border border-[#d7dee8] bg-[#f7f8fa]">
          <FileText className="h-4 w-4 text-[#0d213f]" />
        </span>
        {t('snTitle')}
      </h3>
      <p className="mt-1 text-xs text-[#64748b]">{t('snScope')}</p>
      <div className="mt-3 space-y-2 text-xs leading-relaxed text-[#334155]">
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
      </div>
    </section>
  );
}
