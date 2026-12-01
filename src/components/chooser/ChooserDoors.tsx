'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { useLang } from '@/lib/i18n';
import { getStudentState, type StudentState } from '@/lib/entitlementsClient';
import { FAM_COURSES } from '@/lib/fam/courses';
import { getFamily, licenceProducts } from '@/lib/families';

// Famílias do registro único (lib/families) — estágio 0 do Esqueleto
// da Vitrine: nome, medalhão, rota e o estado live/coming das portas
// saem daqui. Lançar uma família é virar o `status` no registro; a
// porta acende na mesma posição.
const AME = getFamily('ame');
const FAA = getFamily('faa');
const ANAC = getFamily('anac');
const EASA = getFamily('easa');
const FAM = getFamily('fam');
const AME_PRODUCT_IDS = licenceProducts(AME).map((p) => p.id);
const FAA_PRODUCT_IDS = licenceProducts(FAA).map((p) => p.id);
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

// FAA One (LIVE 30/nov/2026): as três provas escritas — mapa próprio pra
// a linha de estado da porta não se misturar com a do AME.
const FAA_LICENCE_LABEL: Record<string, string> = {
  'faa-general': 'General',
  'faa-airframe': 'Airframe',
  'faa-powerplant': 'Powerplant',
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
    ? AME_PRODUCT_IDS.filter((id) => {
        const plan = state.licenseEntitlements?.[id]?.plan;
        return plan && plan !== 'basic';
      })
    : [];
  const ameState = !state
    ? ' '
    : premiumLicences.length > 0
      ? fill(t('chAmeActive'), { list: premiumLicences.map((id) => LICENCE_LABEL[id]).join(', ') })
      : t('chAmeFree');

  // Estado real da porta FAA: provas com plano pago, mesma fonte.
  const faaPremium = state
    ? FAA_PRODUCT_IDS.filter((id) => {
        const plan = state.licenseEntitlements?.[id]?.plan;
        return plan && plan !== 'basic';
      })
    : [];
  const faaState = !state
    ? '\u00a0'
    : faaPremium.length > 0
      ? fill(t('chAmeActive'), { list: faaPremium.map((id) => FAA_LICENCE_LABEL[id]).join(', ') })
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
      <Link href={AME.homeRoute ?? ROUTES.appHub} className="block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src={AME.emblem} alt={AME.name} />} name={AME.name} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chAmeDesc')}</p>
          <p className="mt-3 text-sm font-semibold text-[#0d213f]">{ameState}</p>
        </DoorShell>
      </Link>

      {/* FAM One — no ar */}
      <Link href={FAM.homeRoute ?? ROUTES.fam} className="block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src={FAM.emblem} alt={FAM.name} />} name={FAM.name} />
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

      {/* FAA One — no ar (30/nov/2026) */}
      <Link href={FAA.homeRoute ?? ROUTES.faa} className="block transition hover:-translate-y-0.5">
        <DoorShell>
          <DoorHead emblem={<Medallion src={FAA.emblem} alt={FAA.name} />} name={FAA.name} />
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chFaaDesc')}</p>
          <p className="mt-3 text-sm font-semibold text-[#0d213f]">{faaState}</p>
        </DoorShell>
      </Link>

      {/* ANAC One — o estado vem do registro: 'coming' = cartão
          tracejado sem link; no lançamento (status 'live' + homeRoute
          no registro) a porta acende nesta mesma posição. */}
      {ANAC.status === 'coming' ? (
        <div aria-disabled="true">
          <DoorShell muted>
            <DoorHead emblem={<Medallion src={ANAC.emblem} alt={ANAC.name} />} name={ANAC.name} badge={t('fmComingSoon')} />
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chAnacDesc')}</p>
          </DoorShell>
        </div>
      ) : (
        <Link href={ANAC.homeRoute ?? ROUTES.appHub} className="block transition hover:-translate-y-0.5">
          <DoorShell>
            <DoorHead emblem={<Medallion src={ANAC.emblem} alt={ANAC.name} />} name={ANAC.name} />
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chAnacDesc')}</p>
          </DoorShell>
        </Link>
      )}

      {/* EASA One — idem, o último da fila */}
      {EASA.status === 'coming' ? (
        <div aria-disabled="true">
          <DoorShell muted>
            <DoorHead emblem={<Medallion src={EASA.emblem} alt={EASA.name} />} name={EASA.name} badge={t('fmComingSoon')} />
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chEasaDesc')}</p>
          </DoorShell>
        </div>
      ) : (
        <Link href={EASA.homeRoute ?? ROUTES.appHub} className="block transition hover:-translate-y-0.5">
          <DoorShell>
            <DoorHead emblem={<Medallion src={EASA.emblem} alt={EASA.name} />} name={EASA.name} />
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t('chEasaDesc')}</p>
          </DoorShell>
        </Link>
      )}
    </div>
  );
}
