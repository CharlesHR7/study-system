'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { ROUTES, type LicenseId } from '@/lib/routes';
import {
  getStudentState,
  canAccessModuleFromState,
} from '@/lib/entitlementsClient';
import { useLang } from '@/lib/i18n';

// Não existe UMA página de logbook — os logbooks moram dentro de cada
// licença AME (/app/m/logbook, /app/e/logbook, ...). Esta rota é a
// ENTRADA transversal (a porta do Logbook no saguão aponta pra cá):
// ela resolve o logbook do próprio usuário e o leva DIRETO pra ele —
// incluído no passe da licença ou avulso (a compra avulsa liga a flag
// em todas as licenças), a MESMA checagem do EntitlementGuard de cada
// página de logbook decide. Quem não tem logbook em licença nenhuma
// cai em Meus Planos, onde o acesso é listado e vendido (o destino
// antigo desta rota, mantido como fallback).
const LOGBOOK_LICENCES: Array<Exclude<LicenseId, 'regs'>> = [
  'm',
  'e',
  's',
  'balloons',
];

export default function LogbookEntryPage() {
  const router = useRouter();
  const { t } = useLang();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const state = await getStudentState();
      if (cancelled) return;
      const target = LOGBOOK_LICENCES.find((lic) =>
        canAccessModuleFromState(state, `${lic}.logbook`),
      );
      router.replace(target ? ROUTES.licenseLogbook(target) : ROUTES.plans);
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <div className="rounded-3xl border border-[#dbe3ee] bg-white p-6 text-sm text-[#334155] shadow-sm">
        {t('fbLoading')}
      </div>
    </main>
  );
}
