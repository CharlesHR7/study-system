'use client';

import React from 'react';

import { trackFunnelEvent } from '@/lib/funnelClient';
import { FUNNEL_SHELVES, type FunnelShelf } from '@/lib/funnel';

/**
 * D6 — cliques nas prateleiras (decisão do proprietário, 16/dez/2026).
 *
 * Um único ouvinte delegado no documento: qualquer elemento com
 * `data-funnel-shelf="exams|fam|training|career|house"` (e o alvo
 * opcional em `data-funnel-target`) regista um `shelf_click` quando
 * clicado. Montado uma vez no cabeçalho público (SiteHeader), cobre
 * o cabeçalho, a landing e qualquer secção que use os atributos —
 * sem acoplar os componentes das prateleiras ao analytics.
 * Não renderiza nada.
 */
export function FunnelClickTracker() {
  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('[data-funnel-shelf]');
      if (!el) return;
      const shelf = el.getAttribute('data-funnel-shelf');
      if (!shelf || !(FUNNEL_SHELVES as readonly string[]).includes(shelf)) return;
      trackFunnelEvent('shelf_click', {
        shelf: shelf as FunnelShelf,
        target: el.getAttribute('data-funnel-target') ?? undefined,
      });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
