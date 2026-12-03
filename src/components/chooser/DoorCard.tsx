'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

import { useLang } from '@/lib/i18n';

/**
 * A PORTA da casa — UM componente só (Esqueleto da Vitrine, design
 * seção 3.2/4.2, estágio 4): as peças Medallion/DoorShell/DoorHead
 * nasceram no saguão (ChooserDoors) e hoje alimentam TAMBÉM a faixa
 * de portas do hero público da landing. O que muda entre as
 * superfícies é só o ESTADO exibido: no saguão, o estado real do
 * usuário (linha própria de cada porta); no público, o selo do
 * registro — "Live" / "Coming soon" (DoorCard abaixo).
 *
 * Medalhões (Charles, 2026-11-29): moedas em cores nacionais com
 * aro dourado, extraídas da arte de referência dele — substituem os
 * emblemas de linha SVG, que ele reprovou como amadores. Um
 * medalhão por mundo, no slot de 48px do cartão.
 *
 * AD-07 (Missão 4) — PRIMEIRA superfície migrada para os tokens:
 * nesta família (DoorCard + ChooserDoors) os hex que têm token
 * --h101-* EXACTO em globals.css passaram a var(--h101-*), com o
 * mesmo valor computado (substituição mecânica, verificada por
 * scripts/test-design-tokens.mjs). Ficam de fora, de propósito:
 * #64748b (×19 — NÃO é o --h101-muted actual, que o AD-06 escureceu
 * um passo; migrá-lo mudaria a cor), a pílula verde de novidade
 * (#16a34a/#dcfce7/#166534 — sem token da casa), #c3cedd (borda
 * tracejada) e #eef4ff (fundo do ícone do Fórum) — sem token
 * equivalente, ficam registados no registo da Missão 4.
 */
export function Medallion({
  src,
  alt,
  dimmed,
}: {
  src: string;
  alt: string;
  dimmed?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={48}
      height={48}
      className={`h-12 w-12 shrink-0 ${dimmed ? 'opacity-75 saturate-[.55]' : ''}`}
      aria-hidden
    />
  );
}

// AD-03 (Missão 4): a casca é uma COLUNA flex — o bloco de
// estado/indicadores de cada cartão ancora ao fundo com `mt-auto`
// (ver ChooserDoors), para o sinal accionável ter sítio fixo em
// todos os cartões da grelha, tenham eles estado ou não.
export function DoorShell({
  children,
  muted,
  dashed,
}: {
  children: React.ReactNode;
  muted?: boolean;
  dashed?: boolean;
}) {
  return (
    <div
      className={`flex h-full flex-col rounded-[var(--h101-radius-door)] border bg-white p-5 shadow-sm ${
        dashed ? 'border-dashed border-[#c3cedd]' : 'border-[var(--h101-line)]'
      } ${muted ? 'opacity-75' : ''}`}
    >
      {children}
    </div>
  );
}

export function DoorHead({
  emblem,
  name,
  badge,
  badgeClassName,
  plain,
}: {
  emblem: React.ReactNode;
  name: string;
  badge?: string;
  badgeClassName?: string;
  /** Sem selo e sem chevron (a porta não é link nem tem estado). */
  plain?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-center gap-3">
        {emblem}
        <div className="font-display text-lg font-extrabold tracking-tight text-[var(--h101-ink)]">
          {name}
        </div>
      </div>
      {badge ? (
        <span
          className={
            badgeClassName ??
            'rounded-full bg-[var(--h101-bg)] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[#64748b]'
          }
        >
          {badge}
        </span>
      ) : plain ? null : (
        <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-[var(--h101-faint)]" />
      )}
    </div>
  );
}

/**
 * DoorCard — a composição padrão da porta (medalhão, nome, uma
 * linha, estado), usada onde a porta NÃO carrega estado de usuário:
 * a faixa de portas do hero público. Família `live` = cartão branco
 * com o selo "Live"; `coming` = o tratamento aprovado (tracejado,
 * medalhão dessaturado, selo "Coming soon", sem clique); `none` =
 * sem selo (fileira editorial). Com `href`, o cartão inteiro é UM
 * link — nunca cartão + botão (régua da portaria).
 */
export function DoorCard({
  emblem,
  name,
  line,
  status,
  href,
}: {
  emblem: string;
  name: string;
  line: string;
  status: 'live' | 'coming' | 'none';
  href?: string;
}) {
  const { t } = useLang();

  const inner =
    status === 'coming' ? (
      <DoorShell dashed>
        <DoorHead
          emblem={<Medallion src={emblem} alt={name} dimmed />}
          name={name}
          badge={t('hmComingSoon')}
          badgeClassName="rounded-full border border-dashed border-[var(--h101-on-navy-soft)] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#64748b]"
        />
        <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{line}</p>
      </DoorShell>
    ) : (
      <DoorShell>
        <DoorHead
          emblem={<Medallion src={emblem} alt={name} />}
          name={name}
          badge={status === 'live' ? t('pvLive') : undefined}
          badgeClassName="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800"
          plain={status === 'none'}
        />
        <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{line}</p>
      </DoorShell>
    );

  if (status === 'coming') {
    return <div aria-disabled="true">{inner}</div>;
  }
  if (href) {
    return (
      <Link href={href} className="card-link-focus block transition hover:-translate-y-0.5">
        {inner}
      </Link>
    );
  }
  return <div>{inner}</div>;
}
