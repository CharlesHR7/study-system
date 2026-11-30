'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import { getStudentState, type StudentState } from '@/lib/entitlementsClient';
import { FAM_COURSES } from '@/lib/fam/courses';
import type { HubPinDescriptor } from '@/lib/hub/constants';
import { LevelPins } from '@/components/hub/LevelPin';
/**
 * Medalhões das portas (Charles, 2026-11-29): moedas em cores
 * nacionais com aro dourado, extraídas da arte de referência dele —
 * substituem os emblemas de linha SVG, que ele reprovou como
 * amadores. Um medalhão por mundo, no slot de 48px do cartão.
 */
function Medallion({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={48}
      height={48}
      className="h-12 w-12 shrink-0"
      aria-hidden
    />
  );
}

const LICENCE_LABEL: Record<string, string> = {
  m: 'M',
  e: 'E',
  s: 'S',
  balloons: 'Balloons',
  regs: 'REGS',
};

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

function DoorShell({
  children,
  muted,
}: {
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <div
      className={`h-full rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm ${
        muted ? 'opacity-75' : ''
      }`}
    >
      {children}
    </div>
  );
}

function DoorHead({
  emblem,
  name,
  badge,
}: {
  emblem: React.ReactNode;
  name: string;
  badge?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-center gap-3">
        {emblem}
        <div className="font-display text-lg font-extrabold tracking-tight text-[#0d213f]">
          {name}
        </div>
      </div>
      {badge ? (
        <span className="rounded-full bg-[#eef1f5] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#64748b]">
          {badge}
        </span>
      ) : (
        <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-[#94a3b8]" />
      )}
    </div>
  );
}

export default function ChooserDoors({
  hubPins,
  hubPoints,
  hubValidated,
  hubPendingCount = 0,
}: {
  hubPins: HubPinDescriptor[];
  hubPoints: number;
  hubValidated: number;
  hubPendingCount?: number;
}) {
  const { t } = useLang();
  const [state, setState] = useState<StudentState | null>(null);

  useEffect(() => {
    let alive = true;
    getStudentState().then((s) => {
      if (alive) setState(s);
    });
    return () => {
      alive = false;
    };
  }, []);

  // Estado real da porta AME: licenças com plano pago (premium/standard
  // gravado no entitlement) — a MESMA fonte que /api/me/student serve.
  const premiumLicences = state
    ? Object.keys(LICENCE_LABEL).filter((id) => {
        const plan = state.licenseEntitlements?.[id]?.plan;
        return plan && plan !== 'basic';
      })
    : [];
  const ameState = !state
    ? ' '
    : premiumLicences.length > 0
      ? fill(t('chAmeActive'), { list: premiumLicences.map((id) => LICENCE_LABEL[id]).join(', ') })
      : t('chAmeFree');

  // Estado real da porta FAM: cursos com premium no mapa de produtos.
  const famOwned = state
    ? FAM_COURSES.filter((c) => state.products?.[c.product] === 'premium').length
    : 0;
  const famState = !state
    ? ' '
    : famOwned === 1
      ? t('chFamOne')
      : famOwned > 1
        ? fill(t('chFamMany'), { count: famOwned })
        : t('chFamFree');

  const hubStats = fill(t(hubValidated === 1 ? 'chHubStats1' : 'chHubStatsN'), {
    points: hubPoints,
    validated: hubValidated,
  });

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* AME One — no ar */}
      <Link href={ROUTES.appHub} className="block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src="/emblems/ame.png" alt="AME One" />} name="AME One" />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chAmeDesc')}</p>
          <p className="mt-3 text-sm font-semibold text-[#0d213f]">{ameState}</p>
        </DoorShell>
      </Link>

      {/* FAM One — no ar */}
      <Link href={ROUTES.fam} className="block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src="/emblems/fam.png" alt="FAM One" />} name="FAM One" />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chFamDesc')}</p>
          <p className="mt-3 text-sm font-semibold text-[#0d213f]">{famState}</p>
        </DoorShell>
      </Link>

      {/* Hub One — porta própria, direto pra comunidade. Pro
          especialista/moderador com trabalho esperando, a porta mostra
          a contagem e entra DIRETO na fila de validação (a fila tem o
          caminho de volta pra home do Hub). */}
      <Link
        href={hubPendingCount > 0 ? ROUTES.hubQueue : ROUTES.hubOne}
        className="block transition hover:-translate-y-0.5"
      >
        <DoorShell>
          <DoorHead emblem={<Medallion src="/emblems/hub.png" alt="Hub One" />} name="Hub One" />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chHubDesc')}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <LevelPins pins={hubPins} />
            <span className="text-sm font-semibold text-[#0d213f]">{hubStats}</span>
          </div>
          {hubPendingCount > 0 && (
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b] bg-[#fef3c7] px-2.5 py-1 text-xs font-bold text-[#92400e]">
              {hubPendingCount} {t(hubPendingCount === 1 ? 'chHubWaiting1' : 'chHubWaitingN')}
            </p>
          )}
        </DoorShell>
      </Link>

      {/* Biblioteca de Referências — porta própria, no ar. Documentos
          públicos hospedados pra download (ver /app/library). */}
      <Link href={ROUTES.library} className="block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src="/emblems/library.png" alt="Library & Support" />} name={t('chLibName')} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chLibDesc')}</p>
          <p className="mt-3 text-sm font-semibold text-[#0d213f]">{t('chLibState')}</p>
        </DoorShell>
      </Link>

      {/* FAA One — em breve (porta visível, sem clique) */}
      <div aria-disabled="true">
        <DoorShell muted>
          <DoorHead emblem={<Medallion src="/emblems/faa.png" alt="FAA One" />} name="FAA One" badge={t('fmComingSoon')} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chFaaDesc')}</p>
        </DoorShell>
      </div>

      {/* ANAC One — em breve */}
      <div aria-disabled="true">
        <DoorShell muted>
          <DoorHead emblem={<Medallion src="/emblems/anac.png" alt="ANAC One" />} name="ANAC One" badge={t('fmComingSoon')} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chAnacDesc')}</p>
        </DoorShell>
      </div>

      {/* EASA One — em breve, o último da fila */}
      <div aria-disabled="true">
        <DoorShell muted>
          <DoorHead emblem={<Medallion src="/emblems/easa.png" alt="EASA One" />} name="EASA One" badge={t('fmComingSoon')} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chEasaDesc')}</p>
        </DoorShell>
      </div>
    </div>
  );
}
