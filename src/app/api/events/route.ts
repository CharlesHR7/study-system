import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

import { FUNNEL_COOKIE, parseClientEvent } from '@/lib/funnel';
import { recordFunnelEvent, visitorFromRequest } from '@/lib/funnel.server';

// D6 — porta de entrada dos eventos do cliente (decisão do
// proprietário, 16/dez/2026). Recebe os beacons de lib/funnelClient
// (cliques nas prateleiras + início/conclusão do sample quiz),
// valida contra a allowlist de lib/funnel.ts e grava em FunnelEvent
// via lib/funnel.server (fail-soft: sem a tabela, responde na mesma).
//
// Identidade anónima: cookie first-party h101_vid com id aleatório,
// emitido aqui na primeira visita; isNew distingue novo de
// recorrente. Sem fingerprinting, sem terceiros.
//
// Responde SEMPRE 204 (um beacon não lê respostas úteis) e nunca
// deita a página abaixo: corpo inválido = nada gravado, 204 na mesma.

export async function POST(req: NextRequest) {
  const raw = await req.text().catch(() => '');
  let body: unknown = null;
  try {
    body = raw ? JSON.parse(raw) : null;
  } catch {
    body = null;
  }

  const event = parseClientEvent(body);
  const { visitorId, isNew } = visitorFromRequest(req);
  const effectiveVisitorId = visitorId ?? randomUUID();

  if (event) {
    await recordFunnelEvent({
      name: event.name,
      visitorId: effectiveVisitorId,
      isNew,
      lang: event.lang,
      path: event.path,
      shelf: event.shelf,
      meta: {
        ...(event.target ? { target: event.target } : {}),
        ...(event.meta ?? {}),
      },
    });
  }

  const res = new NextResponse(null, { status: 204 });
  if (isNew) {
    res.cookies.set(FUNNEL_COOKIE, effectiveVisitorId, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
    });
  }
  return res;
}
