'use client';

import React from 'react';

import { useLang } from '@/lib/i18n';
import type { HubPinDescriptor } from '@/lib/hub/constants';

/**
 * Pin de nível do Hub One — um componente só, reutilizado no painel da
 * conta e nas assinaturas (bylines) de posts/respostas/validações.
 * Variantes = estados REAIS da escada em src/lib/hub/constants.ts:
 * Beginner → Contributor → Aircraft Specialist (por aeronave), mais os
 * papéis Moderador Fundador e Admin — e as ASAS de conclusão de curso
 * FAM (kind 'fam', chip "FAM A220"; regra em src/lib/fam/completion.ts).
 * SVG inline, paleta do site (navy/âmbar), sem imagem raster.
 */

const KIND_STYLE: Record<HubPinDescriptor['kind'], string> = {
  beginner: 'border-[#d7dee8] bg-[#eef1f5] text-[#64748b]',
  contributor: 'border-[#0b1e3a] bg-[#0b1e3a] text-white',
  specialist: 'border-[#d97706] bg-[#f59e0b] text-[#0b1e3a]',
  founding: 'border-[#d97706] bg-[#0b1e3a] text-white',
  moderator: 'border-[#0b1e3a] bg-[#1e3a5f] text-white',
  admin: 'border-[#0b1e3a] bg-[#0b1e3a] text-[#fbbf24]',
  fam: 'border-[#d97706] bg-[#fffbeb] text-[#0b1e3a]',
};

function PinGlyph({ kind }: { kind: HubPinDescriptor['kind'] }) {
  const common = 'h-3 w-3 shrink-0';
  switch (kind) {
    case 'fam':
      // Asas de conclusão de curso FAM: par de asas em leque (3 penas por
      // lado, espelhadas) com escudo central — tradição da aviação.
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <g>
            <path d="M10.9 7.4 3.1 5.7v2.3l7.8 1.3Z" />
            <path d="M10.9 10.1 4.1 9.3v2.1l6.8.6Z" />
            <path d="M10.9 12.9 5.5 12.5v2l5.4.5Z" />
          </g>
          <g transform="translate(24 0) scale(-1 1)">
            <path d="M10.9 7.4 3.1 5.7v2.3l7.8 1.3Z" />
            <path d="M10.9 10.1 4.1 9.3v2.1l6.8.6Z" />
            <path d="M10.9 12.9 5.5 12.5v2l5.4.5Z" />
          </g>
          <path d="M12 6.1l2.7 1.5v3.1c0 2.3-1.1 4-2.7 5.1-1.6-1.1-2.7-2.8-2.7-5.1V7.6L12 6.1z" />
        </svg>
      );
    case 'specialist':
      // Hélice (especialista da aeronave)
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="2.4" />
          <path d="M12 2.5c1.6 2.3 1.6 5.4 0 7.7-1.6-2.3-1.6-5.4 0-7.7Z" />
          <path d="M12 21.5c-1.6-2.3-1.6-5.4 0-7.7 1.6 2.3 1.6 5.4 0 7.7Z" />
          <path d="M2.5 12c2.3-1.6 5.4-1.6 7.7 0-2.3 1.6-5.4 1.6-7.7 0Z" />
          <path d="M21.5 12c-2.3 1.6-5.4 1.6-7.7 0 2.3-1.6 5.4-1.6 7.7 0Z" />
        </svg>
      );
    case 'founding':
      // Estrela (fundador)
      return (
        <svg viewBox="0 0 24 24" fill="#f59e0b" className={common} aria-hidden="true">
          <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45l-5.8 3.05 1.1-6.47L2.6 9.45l6.5-.95L12 2.6z" />
        </svg>
      );
    case 'moderator':
      // Escudo simples (moderador nomeado)
      return (
        <svg viewBox="0 0 24 24" fill="#f59e0b" className={common} aria-hidden="true">
          <path d="M12 2.5 4.5 5.4v6.1c0 4.6 3.1 8.4 7.5 10 4.4-1.6 7.5-5.4 7.5-10V5.4L12 2.5z" />
        </svg>
      );
    case 'admin':
      // Escudo (admin)
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
          <path d="M12 2.5 4.5 5.4v6.1c0 4.6 3.1 8.4 7.5 10 4.4-1.6 7.5-5.4 7.5-10V5.4L12 2.5zm-1.2 13.9-3-3 1.4-1.4 1.6 1.6 4-4 1.4 1.4-5.4 5.4z" />
        </svg>
      );
    case 'contributor':
      // Seta de contribuição (subindo)
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
          <path d="M4 19.5 10.5 13l3.5 3.5L19.5 11l.9 3.6 1.6-.4L20.5 8 15 9.4l.4 1.6 2.7-.7L14 14.4l-3.5-3.5L2.6 18.8l1.4.7z" opacity=".95" />
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.6" opacity=".45" />
        </svg>
      );
    default:
      // Ponto (iniciante)
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="5" />
        </svg>
      );
  }
}

export function LevelPin({ pin }: { pin: HubPinDescriptor }) {
  const { t } = useLang();

  const label =
    pin.kind === 'fam'
      ? `FAM ${pin.aircraft ?? ''}`.trim()
      : pin.kind === 'beginner'
        ? t('hbLevelBeginner')
        : pin.kind === 'contributor'
          ? t('hbLevelContributor')
          : pin.kind === 'specialist'
            ? t('hbLevelSpecialist')
            : pin.kind === 'founding'
              ? t('hbFoundingMod')
              : pin.kind === 'moderator'
                ? t('hbModerator')
                : t('pinAdmin');

  const title =
    pin.kind === 'fam'
      ? `${t('fmCourseCompleted')} · ${label}`
      : pin.kind === 'specialist' && pin.aircraft
        ? `${label} — ${pin.aircraft}`
        : label;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 align-middle text-[11px] font-semibold leading-4 ${KIND_STYLE[pin.kind]}`}
      title={title}
    >
      <PinGlyph kind={pin.kind} />
      {/* Especialista: o chip é CURTO — só o rótulo da aeronave (ex.:
          "A220"); a forma do pin já sinaliza o nível e o nome completo
          fica no title e, como texto, na seção Hub da conta. O rótulo
          vem de hubAircraftShortLabel (fonte única). FAM: o chip é
          "FAM A220" — asas + linha + aeronave. */}
      <span>{pin.kind === 'specialist' && pin.aircraft ? pin.aircraft : label}</span>
    </span>
  );
}

export function LevelPins({ pins }: { pins: HubPinDescriptor[] }) {
  if (!pins || pins.length === 0) return null;
  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      {pins.map((p, i) => (
        <LevelPin key={`${p.kind}-${p.aircraft ?? ''}-${i}`} pin={p} />
      ))}
    </span>
  );
}
