// src/lib/funnelClient.ts
//
// D6 — o lado do cliente dos eventos próprios (ver lib/funnel.ts).
// Um beacon mínimo para /api/events: sendBeacon quando existe
// (sobrevive à navegação), fetch keepalive como reserva. Falha em
// silêncio — analytics nunca bloqueia nem parte a página.

import type { ClientFunnelEventName, FunnelShelf } from '@/lib/funnel';

interface ClientEventPayload {
  shelf?: FunnelShelf;
  target?: string;
  meta?: Record<string, string | number | boolean>;
}

function currentLang(): string | null {
  try {
    return window.localStorage.getItem('hangar101.lang');
  } catch {
    return null;
  }
}

/** Envia um evento do cliente. Nunca lança, nunca devolve promessa
 *  que o chamador precise de tratar. */
export function trackFunnelEvent(name: ClientFunnelEventName, payload: ClientEventPayload = {}): void {
  try {
    const body = JSON.stringify({
      name,
      shelf: payload.shelf ?? undefined,
      target: payload.target ?? undefined,
      path: window.location.pathname,
      lang: currentLang() ?? undefined,
      meta: payload.meta ?? undefined,
    });
    const url = '/api/events';
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      if (navigator.sendBeacon(url, blob)) return;
    }
    void fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
      credentials: 'same-origin',
    }).catch(() => undefined);
  } catch {
    // sem rede / sem storage — o evento perde-se, a página não.
  }
}
