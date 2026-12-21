'use client';

// src/components/spaces/SpaceChrome.tsx
//
// Cromagem partilhada dos Learning Spaces (Etapa 3 do redesign,
// 16/dez/2026; mocks auditoria/mock-limpeza-2026-12-16/espaco.html e
// espaco-easa.html; veredicto §8.5/§9; checklist (i) breadcrumb,
// (viii) anatomia): breadcrumb Student Home / My Hangar / Família /
// Espaço, cabeçalho do espaço (emblema + nome + linha do regulador +
// chips de acesso), navegação contextual por âncoras (só funções que
// existem para o produto) e o cartão de acesso no fundo da página.
// Peças de apresentação apenas — os dados vêm da read-model
// lib/spacesServer (a mesma da Student Home e do My Hangar).

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { ROUTES } from '@/lib/routes';
import { useLang, type DictKey } from '@/lib/i18n';
import type { SpaceState } from '@/lib/spaces';

export type Crumb = { label: React.ReactNode; href?: string };
export type SpaceTab = { labelKey: DictKey; href: string; active?: boolean; onSelect?: () => void };

/**
 * Estado dos separadores REAIS do espaço (dono, 21/dez/2026): cada
 * separador é uma vista isolada, endereçável pelo hash do URL —
 * os hashes antigos (#next-step, #subjects, #progress) continuam a
 * abrir o separador certo, e escolher um separador actualiza o hash
 * sem recarregar a página (replaceState, sem saltos de scroll).
 */
export function useSpaceTab<T extends string>(
  hashToTab: Record<string, T>,
  tabToHash: Record<T, string>,
  fallback: T,
): [T, (next: T) => void] {
  const [tab, setTab] = useState<T>(fallback);
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.replace(/^#/, '');
      if (h && hashToTab[h]) setTab(hashToTab[h]);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
    // hashToTab é um literal estável por página — lido na montagem.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const select = (next: T) => {
    setTab(next);
    const h = tabToHash[next];
    if (h && window.location.hash !== `#${h}`) {
      window.history.replaceState(null, '', `#${h}`);
    }
  };
  return [tab, select];
}

export function SpaceBreadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" data-space-breadcrumb className="text-xs text-[#64748b]">
      {crumbs.map((c, i) => (
        <span key={i}>
          {i > 0 && <span aria-hidden> / </span>}
          {c.href ? (
            <Link href={c.href} className="font-bold text-[#0d213f] hover:underline">
              {c.label}
            </Link>
          ) : (
            <b className="text-[#0d213f]">{c.label}</b>
          )}
        </span>
      ))}
    </nav>
  );
}

export function AccessChip({ state }: { state: SpaceState }) {
  const { t } = useLang();
  if (state === 'active')
    return (
      <span className="rounded-full bg-[#dcfce7] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#166534]">
        {t('spSpaceActive')}
      </span>
    );
  if (state === 'expired')
    return (
      <span className="rounded-full bg-[#fee2e2] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#991b1b]">
        {t('stExpired')}
      </span>
    );
  return (
    <span className="rounded-full bg-[#e2e8f0] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#475569]">
      {t('spFreeTier')}
    </span>
  );
}

export function SpaceHeader({
  emblem,
  name,
  meta,
  state,
  extraChips,
}: {
  emblem: string;
  name: string;
  meta: React.ReactNode;
  state: SpaceState;
  extraChips?: React.ReactNode;
}) {
  return (
    <div className="mt-3 flex items-center gap-4" data-space-header>
      <Image src={emblem} alt="" width={58} height={58} className="h-[58px] w-[58px] shrink-0 rounded-full" aria-hidden />
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0d213f] md:text-[28px]">{name}</h1>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#64748b]">
          <span>{meta}</span>
          <AccessChip state={state} />
          {extraChips}
        </p>
      </div>
    </div>
  );
}

export function SpaceTabs({ tabs, label }: { tabs: SpaceTab[]; label: string }) {
  const { t } = useLang();
  return (
    <nav aria-label={label} data-space-tabs className="flex flex-wrap gap-1 border-b border-[#d7dee8]">
      {tabs.map((tab) =>
        tab.onSelect ? (
          <button
            key={tab.labelKey}
            type="button"
            onClick={tab.onSelect}
            aria-current={tab.active ? 'page' : undefined}
            className={
              tab.active
                ? 'border-b-2 border-[#f59e0b] px-3 py-2 text-sm font-bold text-[#0d213f]'
                : 'px-3 py-2 text-sm font-medium text-[#64748b] hover:text-[#0d213f]'
            }
          >
            {t(tab.labelKey)}
          </button>
        ) : (
          <a
            key={tab.labelKey}
            href={tab.href}
            className={
              tab.active
                ? 'border-b-2 border-[#f59e0b] px-3 py-2 text-sm font-bold text-[#0d213f]'
                : 'px-3 py-2 text-sm font-medium text-[#64748b] hover:text-[#0d213f]'
            }
          >
            {t(tab.labelKey)}
          </a>
        ),
      )}
    </nav>
  );
}

/** Cartão de acesso no fundo do espaço: estado do passe + a porta das compras na conta. */
export function SpaceAccessCard({ body }: { body: React.ReactNode }) {
  const { t } = useLang();
  return (
    <section aria-label={t('spAccessT')} data-space-access className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-base font-extrabold text-[#0d213f]">{t('spAccessT')}</h3>
          <p className="mt-1 text-sm text-[#64748b]">{body}</p>
        </div>
        <Link
          href={ROUTES.account}
          className="ml-auto inline-flex h-10 items-center rounded-xl border border-[#d7dee8] bg-white px-4 text-sm font-bold text-[#0d213f] transition hover:bg-[#f7f8fa]"
        >
          {t('spSeePurchases')}
        </Link>
      </div>
    </section>
  );
}
