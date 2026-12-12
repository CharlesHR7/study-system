'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { ROUTES, licenceUnlockHref } from '@/lib/routes';
import {
  getStudentState,
  canAccessModuleFromState,
  normalizeModuleKey,
  type StudentState,
} from '@/lib/entitlementsClient';
import { getEffectiveFlag, type ModuleStatus } from '@/lib/moduleFlags';
import { useLang, type DictKey } from '@/lib/i18n';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type EntitlementGuardProps = {
  moduleKey?: string | string[];
  title: string;
  children: React.ReactNode;
  backHref?: string;
  backLabel?: string;
};

function uniq(arr: string[]) {
  return Array.from(new Set(arr.filter(Boolean)));
}

function normalizeKeys(input?: string | string[]) {
  const keys = Array.isArray(input) ? input : input ? [input] : [];
  // ✅ usa o normalizador do modelo novo
  return uniq(keys.map(normalizeModuleKey).filter(Boolean));
}

type ParsedKey = {
  raw: string;
  licenseId?: string;
  moduleId?: string;
};

function parseModuleKey(k: string): ParsedKey {
  const raw = normalizeModuleKey(k);
  if (!raw) return { raw };

  const parts = raw.split('.');
  if (parts.length < 2) return { raw };

  const licenseId = parts[0];
  const moduleId = parts.slice(1).join('.');

  // REGS: produto global — para flags, tratamos como licença apenas
  if (raw === 'regs.core') return { raw, licenseId, moduleId: undefined };

  return { raw, licenseId, moduleId };
}

function rankStatus(s: ModuleStatus) {
  if (s === 'maintenance') return 3;
  if (s === 'coming_soon') return 2;
  return 1; // active
}

function statusTitle(t: (k: DictKey) => string, s: ModuleStatus) {
  if (s === 'maintenance') return t('egMaintenance');
  if (s === 'coming_soon') return t('egComingSoon');
  return t('egActive');
}

function statusBody(t: (k: DictKey) => string, s: ModuleStatus) {
  if (s === 'maintenance') {
    return t('egMaintenanceBody');
  }
  if (s === 'coming_soon') {
    return t('egComingSoonBody');
  }
  return '';
}

export default function EntitlementGuard({
  moduleKey,
  title,
  children,
  backHref,
  backLabel,
}: EntitlementGuardProps) {
  const { t } = useLang();
  const [ready, setReady] = useState(false);
  const [student, setStudent] = useState<StudentState | null>(null);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const s = await getStudentState({ force: true });
        if (!alive) return;
        setStudent(s);
      } finally {
        if (!alive) return;
        setReady(true);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  const keys = useMemo(() => normalizeKeys(moduleKey), [moduleKey]);

  // 1) Flags (coming soon / maintenance) continuam tendo prioridade
  const flagInfo = useMemo(() => {
    if (!keys.length) return null;

    const parsed = keys.map(parseModuleKey).filter((p) => !!p.licenseId);
    if (!parsed.length) return null;

    let best: { status: ModuleStatus; message?: string; raw: string } | null = null;

    for (const p of parsed) {
      const lic = p.licenseId as any;
      const mod = (p.moduleId as any) ?? undefined;

      const f = getEffectiveFlag(lic, mod);
      const current = { status: f.status, message: f.message, raw: p.raw };

      if (!best) best = current;
      else if (rankStatus(current.status) > rankStatus(best.status)) best = current;
    }

    return best;
  }, [keys]);

  // 2) ✅ Acesso (MODELO NOVO APENAS): licenseEntitlements -> canAccessModuleFromState
  const unlocked = useMemo(() => {
    if (!ready) return false;
    if (!keys.length) return true; // sem chave = não bloqueia
    return keys.some((k) => canAccessModuleFromState(student, k));
  }, [ready, student, keys]);

  // 3) Preview do dono (12/dez/2026): módulo coming_soon abre para
  // admins do site (isAdmin vem do servidor, via /api/me/student) —
  // com faixa discreta a dizer que pros alunos continua fechado.
  // Maintenance NÃO tem preview: fecha para todos, como no servidor
  // (flagAllowsOpen). Para não-admins, nada muda.
  const adminPreview =
    !!flagInfo && flagInfo.status === 'coming_soon' && student?.isAdmin === true;

  if (!ready) {
    return (
      <div className="p-4 md:p-8">
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-[#0d213f]">{title}</CardTitle>
          </CardHeader>
          <CardContent className="text-[#334155] text-sm">{t('fbLoading')}</CardContent>
        </Card>
      </div>
    );
  }

  if (flagInfo && flagInfo.status !== 'active' && !adminPreview) {
    return (
      <div className="p-4 md:p-8">
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-[#0d213f]">{title}</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 text-sm text-[#334155]">
            <div className="inline-flex w-fit items-center rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-3 py-1 text-xs text-[#334155]">
              {statusTitle(t, flagInfo.status)}
            </div>

            <p>{flagInfo.message ?? statusBody(t, flagInfo.status)}</p>

            {!!keys.length && (
              <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-3">
                <div className="text-xs text-[#334155] font-medium mb-1">{t('egKeysChecked')}</div>
                <ul className="text-xs text-[#64748b] list-disc pl-4 space-y-1">
                  {keys.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                asChild
                className="border border-[#0b1e3a] bg-[#0b1e3a] text-white hover:bg-[#122e56]"
              >
                <Link href={ROUTES.plans}>{t('egOpenPlans')}</Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="btn-outline-light"
              >
                <Link href={backHref ?? ROUTES.appHome}>
                  <ArrowLeft className="h-4 w-4" />
                  {backLabel ?? t('libBack')}
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="p-4 md:p-8">
        <Card className="rounded-[30px] border-[#d7dee8] bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-[#0d213f]">{title}</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 text-sm text-[#334155]">
            <p>{t('egLocked')}</p>

            {!!keys.length && (
              <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-3">
                <div className="text-xs text-[#334155] font-medium mb-1">{t('egKeysChecked')}</div>
                <ul className="text-xs text-[#64748b] list-disc pl-4 space-y-1">
                  {keys.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Esqueleto, estágio 2 (design 6.3): módulo travado pelo
                plano aponta com LINK DE TEXTO pro cartão de
                desbloqueio da licença — esta tela não é tela de venda
                e não ganha botão de compra. */}
            <p>
              <Link
                href={licenceUnlockHref(
                  keys.length ? parseModuleKey(keys[0]).licenseId : undefined,
                )}
                className="font-semibold text-[#b45309] underline underline-offset-2 hover:text-[#92400e]"
              >
                {t('egSeePass')}
              </Link>
            </p>

            <div className="flex flex-col gap-2 sm:flex-row">

              <Button
                asChild
                variant="outline"
                className="btn-outline-light"
              >
                <Link href={backHref ?? ROUTES.appHome}>
                  <ArrowLeft className="h-4 w-4" />
                  {backLabel ?? t('libBack')}
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (adminPreview) {
    return (
      <>
        <div className="px-4 pt-4 md:px-8 md:pt-8">
          <div className="inline-flex w-fit items-center rounded-full border border-[#f59e0b] bg-[#fef3c7] px-3 py-1 text-xs font-medium text-[#92400e]">
            {t('egAdminPreview')}
          </div>
        </div>
        {children}
      </>
    );
  }

  return <>{children}</>;
}
