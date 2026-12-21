'use client';

import Link from 'next/link';
import { Lock } from 'lucide-react';

import { ROUTES, licenceUnlockHref } from '@/lib/routes';
import { useLang } from '@/lib/i18n';

// Porta de Unlock das páginas de módulo (21/dez/2026 — decisão do
// dono: "o cara testa só pelo modo demo"). Sem passe ativo da
// licença, /api/study/deck responde 403 limit_reached (tetos do
// basic = 0/0/0) e a página mostra ESTA porta — nunca o erro
// genérico de carregamento: o estudo faz parte do passe, e a
// amostra gratuita da casa é o modo demo. Como a tela de módulo
// travado do EntitlementGuard, isto não é tela de venda: texto
// honesto + link de texto pro passe + a porta da demo.
export default function DeckLocked({
  licenseId,
  title,
}: {
  licenseId?: string;
  title: string;
}) {
  const { t } = useLang();
  return (
    <div className="p-4 md:p-8">
      <div className="rounded-[30px] border border-[#d7dee8] bg-white p-6 shadow-sm md:p-8">
        <div className="flex items-center gap-2 text-[#0d213f]">
          <Lock className="h-5 w-5 text-[#b45309]" />
          <h1 className="font-display text-xl font-extrabold tracking-tight">{title}</h1>
        </div>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#334155]">
          {t('dkLockedBody')}{' '}
          <Link
            href={licenceUnlockHref(licenseId)}
            className="font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
          >
            {t('dkUnlock')}
          </Link>
        </p>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#334155]">
          {t('dkDemoBody')}{' '}
          <Link
            href={ROUTES.sampleQuiz}
            className="font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
          >
            {t('dkDemoCta')}
          </Link>
        </p>
      </div>
    </div>
  );
}
