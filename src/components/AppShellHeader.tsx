'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type AppShellHeaderProps = {
  title?: string;
  subtitle?: string;
  backHref: string;
  backLabel: string;
};

/**
 * Pages whose own H1 already says what the shell title would repeat
 * (licence hubs + the FAM catalog). On these, the shell shows only the
 * back link — exactly one heading and one back control per page.
 */
const HIDE_TITLE_PATHS = new Set([
  '/app/m/hub',
  '/app/e/hub',
  '/app/s/hub',
  '/app/balloons', // balloons hub redirects here
  '/app/fam',
]);

/**
 * The section layouts (M/E/S/Balloons) give every page the section title
 * ("M Hub", "Avionics"…), which is wrong on the logbook pages. Override
 * the shell title there so the header reflects the current page.
 */
const TITLE_OVERRIDES: Record<string, string> = {
  '/app/m/logbook': 'M Logbook',
  '/app/e/logbook': 'E Logbook',
  '/app/s/logbook': 'S Logbook',
  '/app/balloons/logbook': 'Balloons Logbook',
};

export default function AppShellHeader({
  title,
  subtitle,
  backHref,
  backLabel,
}: AppShellHeaderProps) {
  const pathname = usePathname() ?? '';

  const hideTitle = HIDE_TITLE_PATHS.has(pathname);
  const displayTitle = TITLE_OVERRIDES[pathname] ?? title;
  const showTitle = !hideTitle && !!(displayTitle || subtitle);

  return (
    <div className="flex items-center justify-between gap-3">
      <Link
        href={backHref}
        className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
      >
        <span className="text-sm">←</span>
        <span className="text-sm">{backLabel}</span>
      </Link>

      {showTitle && (
        <div className="text-right">
          {displayTitle && (
            <div className="text-sm font-semibold text-[#0d213f]">
              {displayTitle}
            </div>
          )}
          {subtitle && (
            <div className="text-xs text-[#64748b]">{subtitle}</div>
          )}
        </div>
      )}
    </div>
  );
}
