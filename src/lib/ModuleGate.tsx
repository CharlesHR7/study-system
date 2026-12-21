// src/lib/ModuleGate.tsx
import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import type { LicenseId } from '@/lib/routes';
import { getEffectiveFlag } from '@/lib/moduleFlags';
import { getAdminUser } from '@/lib/serverAuth';
import { Button } from '@/components/ui/button';

type Props = {
  licenseId: LicenseId;
  moduleId?: any; // opcional (home pode não ter)
  title: string;
  backHref?: string;
  backLabel?: string;
  children: React.ReactNode;
};

// Rótulo do retorno derivado do destino (padrão da casa, 2026-12-01):
// o dizer nomeia SEMPRE o destino real do href — nunca mente.
const BACK_LABEL_BY_HREF: Record<string, string> = {
  '/app': 'Back to Student Home',
  '/app/hub': 'Back to Study Hub',
  '/app/m': 'Back to M',
  '/app/e': 'Back to Avionics',
  '/app/s': 'Back to Structures',
  '/app/balloons': 'Back to Balloons',
  '/app/balloons/hub': 'Back to Balloons',
  '/app/faa': 'Back to FAA One',
  '/app/anac': 'Back to ANAC One',
};

export default async function ModuleGate({
  licenseId,
  moduleId,
  title,
  backHref,
  backLabel,
  children,
}: Props) {
  const flag = getEffectiveFlag(licenseId as any, moduleId as any);

  if (flag.status === 'active') return <>{children}</>;

  // Preview do dono (12/dez/2026): módulo coming_soon abre para
  // admins do site (dono ou admin concedido) — o proprietário fundiu
  // o conteúdo EASA atrás da flag e não conseguia vê-lo na própria
  // conta. Maintenance continua a fechar para TODOS. A sessão só é
  // resolvida quando a flag não é 'active' (o caminho comum não paga
  // nenhuma consulta nova). A faixa discreta de preview é renderizada
  // pelo EntitlementGuard dentro da página; aqui só se abre a porta.
  if (flag.status === 'coming_soon') {
    const admin = await getAdminUser();
    if (admin) return <>{children}</>;
  }

  return (
    <div className="mx-auto w-full max-w-3xl py-10">
      <div className="rounded-[26px] border border-[#d7dee8] bg-white p-6 shadow-sm">
        <div className="text-xs text-[#64748b]">Module status</div>
        <h1 className="mt-1 text-xl font-semibold text-[#0d213f]">{title}</h1>

        <div className="mt-3 inline-flex items-center rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs font-medium text-[#92400e]">
          {flag.status === 'coming_soon' ? 'Coming soon' : 'Under maintenance'}
        </div>

        <p className="mt-3 text-sm text-[#64748b]">
          {flag.message || 'This content is not available right now.'}
        </p>

        {backHref ? (
          <div className="mt-5">
            <Button asChild variant="outline" className="btn-outline-light">
              <Link href={backHref}>
                <ArrowLeft className="h-4 w-4" />
                {backLabel ?? BACK_LABEL_BY_HREF[backHref] ?? 'Back to Student Home'}
              </Link>
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
