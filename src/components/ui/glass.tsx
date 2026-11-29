import React from 'react';

function cx(...parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(' ');
}

/**
 * GlassPanel — Vitrine light panel
 * - Large readable block: white surface, light border, soft shadow
 * - (Historically "glass" over a photo background; now a clean light card)
 */
export function GlassPanel({
  children,
  className,
  tone = 'dark',
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'dark' | 'light';
}) {
  return (
    <div
      className={cx(
        'relative overflow-hidden rounded-[32px] border shadow-[0_10px_35px_rgba(13,33,63,0.10)]',
        tone === 'dark'
          ? 'border-[#d7dee8] bg-white'
          : 'border-[#d7dee8] bg-[#f7f8fa]',
        className,
      )}
    >
      <div className="relative">{children}</div>
    </div>
  );
}

/**
 * GlassCard — Vitrine light card
 * - Smaller card variant for tiles: white surface, light border
 */
export function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        'relative overflow-hidden rounded-[26px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.08)]',
        className,
      )}
    >
      <div className="relative">{children}</div>
    </div>
  );
}
