'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useLang, type DictKey } from '@/lib/i18n';

type AppShellHeaderProps = {
  title?: string;
  subtitle?: string;
  backHref: string;
  backLabel: string;
  // Variantes por CHAVE do dicionário (QA logado, 21/dez/2026): os
  // layouts de secção são componentes de servidor e passavam o chrome
  // (título/subtítulo/rótulo de voltar) em inglês fixo — a página
  // inteira aparecia em inglês na interface PT. Quem passa a chave
  // ganha o texto no idioma activo; as props de texto continuam a
  // funcionar para os layouts ainda não convertidos.
  titleKey?: DictKey;
  subtitleKey?: DictKey;
  backLabelKey?: DictKey;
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
const TITLE_OVERRIDE_KEYS: Record<string, DictKey> = {
  '/app/m/logbook': 'shlLogbookM',
  '/app/e/logbook': 'shlLogbookE',
  '/app/s/logbook': 'shlLogbookS',
  '/app/balloons/logbook': 'shlLogbookB',
};

export default function AppShellHeader({
  title,
  subtitle,
  backHref,
  backLabel,
  titleKey,
  subtitleKey,
  backLabelKey,
}: AppShellHeaderProps) {
  const pathname = usePathname() ?? '';
  const { t } = useLang();

  const hideTitle = HIDE_TITLE_PATHS.has(pathname);
  const overrideKey = TITLE_OVERRIDE_KEYS[pathname];
  const displayTitle = overrideKey ? t(overrideKey) : titleKey ? t(titleKey) : title;
  const displaySubtitle = subtitleKey ? t(subtitleKey) : subtitle;
  const displayBackLabel = backLabelKey ? t(backLabelKey) : backLabel;
  const showTitle = !hideTitle && !!(displayTitle || displaySubtitle);

  return (
    <div className="flex items-center justify-between gap-3">
      <Button asChild variant="outline" className="btn-outline-light">
        <Link href={backHref}>
          <ArrowLeft className="h-4 w-4" />
          {displayBackLabel}
        </Link>
      </Button>

      {showTitle && (
        <div className="text-right">
          {displayTitle && (
            <div className="text-sm font-semibold text-[#0d213f]">
              {displayTitle}
            </div>
          )}
          {displaySubtitle && (
            <div className="text-xs text-[#64748b]">{displaySubtitle}</div>
          )}
        </div>
      )}
    </div>
  );
}
