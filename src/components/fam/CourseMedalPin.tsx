'use client';

import React from 'react';

import { TIER_METAL, type CourseTier } from '@/lib/courseMedals';

/**
 * Medalhão das Medalhas de Curso (K-17): um sistema de asset só,
 * parametrizado por curso (etiqueta) e escalão (cor do metal) — asas
 * da casa a ecoar os pins de conclusão FAM, medalhão na cor do metal
 * (Latão/Bronze/Prata/Ouro). SVG inline, sem raster.
 * `dim` = escalão ainda não ganho (vitrine da coleção: mostra a
 * subida que falta, nunca finge posse) — tons pálidos DO PRÓPRIO
 * metal (TIER_METAL.dim*), para os quatro escalões se distinguirem
 * mesmo apagados; nunca um cinzento único.
 */
export function CourseMedalPin({
  tier,
  label,
  size = 'md',
  dim = false,
}: {
  tier: CourseTier;
  label: string;
  size?: 'sm' | 'md' | 'lg';
  dim?: boolean;
}) {
  const metal = TIER_METAL[tier];
  const px = size === 'lg' ? 84 : size === 'sm' ? 34 : 52;
  const face = dim ? metal.dimFace : metal.face;
  const rim = dim ? metal.dimRim : metal.rim;
  const ink = dim ? metal.dimInk : metal.ink;
  return (
    <svg
      width={px}
      height={px * 0.72}
      viewBox="0 0 100 72"
      role="img"
      aria-label={label}
      className="shrink-0"
    >
      {/* asas */}
      <g fill={rim} opacity={dim ? 0.55 : 0.9}>
        <path d="M44 26 8 16v9l36 8Z" />
        <path d="M44 36 14 30v8l30 5Z" />
        <path d="M44 46 22 42v7l22 3Z" />
        <g transform="translate(100 0) scale(-1 1)">
          <path d="M44 26 8 16v9l36 8Z" />
          <path d="M44 36 14 30v8l30 5Z" />
          <path d="M44 46 22 42v7l22 3Z" />
        </g>
      </g>
      {/* medalhão */}
      <circle cx="50" cy="38" r="26" fill={rim} />
      <circle cx="50" cy="38" r="21.5" fill={face} />
      <circle cx="50" cy="38" r="21.5" fill="none" stroke={rim} strokeWidth="1" opacity="0.5" />
      <text
        x="50"
        y="43.5"
        textAnchor="middle"
        fontSize={label.length > 4 ? 10 : 12.5}
        fontWeight="800"
        fill={ink}
        fontFamily="inherit"
      >
        {label}
      </text>
    </svg>
  );
}

/** Chip pequeno: medalhão-mini + nome do escalão (linhas do Mural). */
export function CourseTierChip({
  tier,
  label,
  tierName,
}: {
  tier: CourseTier;
  label: string;
  tierName: string;
}) {
  const metal = TIER_METAL[tier];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold"
      style={{ background: metal.chipBg, borderColor: metal.chipBorder, color: metal.chipInk }}
    >
      <CourseMedalPin tier={tier} label={label} size="sm" />
      {tierName}
    </span>
  );
}
