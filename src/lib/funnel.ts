// src/lib/funnel.ts
//
// D6 — instrumentação do funil (decisão do proprietário, 16/dez/2026:
// instrumentar ANTES de publicar a Fase 1 da reorganização).
//
// Desenho mínimo e honesto, em duas camadas:
//  1. Pageviews: Vercel Analytics (componente no layout raiz) — sem
//     cookies, sem fingerprinting, agregado pela Vercel.
//  2. Eventos próprios do TOPO ANÓNIMO do funil, gravados na tabela
//     FunnelEvent (SQL do dono: funnel-events-prod.sql): cliques nas
//     prateleiras do menu público, início/conclusão do sample quiz,
//     lead do handbook e início de checkout.
//     Do registo para baixo o funil já vive na BD (User, StudySession,
//     Purchase) — NÃO se duplica aqui.
//
// Privacidade: o único identificador é um cookie first-party com um
// id aleatório (h101_vid), que serve só para distinguir visitante
// novo de recorrente. Sem fingerprinting, sem terceiros, sem dados
// pessoais nos eventos. A política de privacidade já cobre a casa:
// "may use cookies or analytics tools" (pvS6P1 ×4).
//
// Este ficheiro é a parte PURA (constantes + validação), partilhada
// pelo cliente, pela rota /api/events e pelos testes.

/** Cookie first-party do visitante anónimo (id aleatório, 1 ano). */
export const FUNNEL_COOKIE = 'h101_vid';

/** Prateleiras do mapa aprovado (Fase 1): os únicos valores de
 *  `shelf` aceites num clique. */
export const FUNNEL_SHELVES = ['exams', 'fam', 'training', 'career', 'house'] as const;
export type FunnelShelf = (typeof FUNNEL_SHELVES)[number];

export const FUNNEL_LANGS = ['en', 'pt', 'es', 'fr'] as const;
export type FunnelLang = (typeof FUNNEL_LANGS)[number];

/** Eventos que o CLIENTE pode declarar (beacon para /api/events).
 *  São eventos de marketing anónimos; os eventos com sessão
 *  (handbook, checkout) gravam-se no servidor, nas APIs próprias,
 *  e NÃO são aceites por esta porta — ninguém pode forjar
 *  uma conclusão de checkout a partir do browser. */
export const CLIENT_FUNNEL_EVENTS = [
  'shelf_click',
  'sample_quiz_start',
  'sample_quiz_complete',
  'editorial_cta_click',
] as const;
export type ClientFunnelEventName = (typeof CLIENT_FUNNEL_EVENTS)[number];

/** Eventos gravados no servidor (lib/funnel.server.ts).
 *  (Os eventos readiness_* saíram com o fecho do Readiness Check,
 *  21/dez/2026; as linhas históricas na BD ficam como estão.) */
export const SERVER_FUNNEL_EVENTS = [
  'handbook_lead',
  'checkout_start',
  'signup_complete',
] as const;

export type FunnelEventName = ClientFunnelEventName | (typeof SERVER_FUNNEL_EVENTS)[number];

export interface ParsedClientEvent {
  name: ClientFunnelEventName;
  shelf: FunnelShelf | null;
  target: string | null;
  path: string | null;
  lang: FunnelLang | null;
  meta: Record<string, string | number | boolean> | null;
}

function cleanStr(v: unknown, max: number): string | null {
  if (typeof v !== 'string') return null;
  const s = v.trim().slice(0, max);
  return s.length ? s : null;
}

/**
 * Valida e limita um evento vindo do cliente. Devolve null para
 * qualquer coisa fora da allowlist — a rota responde 204 na mesma
 * (um beacon nunca recebe erro útil), mas nada se grava.
 */
export function parseClientEvent(body: unknown): ParsedClientEvent | null {
  if (!body || typeof body !== 'object') return null;
  const b = body as Record<string, unknown>;

  const name = cleanStr(b.name, 40);
  if (!name || !(CLIENT_FUNNEL_EVENTS as readonly string[]).includes(name)) return null;

  const shelfRaw = cleanStr(b.shelf, 20);
  const shelf =
    shelfRaw && (FUNNEL_SHELVES as readonly string[]).includes(shelfRaw)
      ? (shelfRaw as FunnelShelf)
      : null;
  // Um clique de prateleira sem prateleira válida não é um clique.
  if (name === 'shelf_click' && !shelf) return null;

  const langRaw = cleanStr(b.lang, 8);
  const lang =
    langRaw && (FUNNEL_LANGS as readonly string[]).includes(langRaw)
      ? (langRaw as FunnelLang)
      : null;

  let meta: ParsedClientEvent['meta'] = null;
  if (b.meta && typeof b.meta === 'object' && !Array.isArray(b.meta)) {
    const out: Record<string, string | number | boolean> = {};
    for (const [k, v] of Object.entries(b.meta as Record<string, unknown>).slice(0, 8)) {
      const key = k.slice(0, 32);
      if (!key) continue;
      if (typeof v === 'string') out[key] = v.slice(0, 80);
      else if (typeof v === 'number' && Number.isFinite(v)) out[key] = v;
      else if (typeof v === 'boolean') out[key] = v;
    }
    if (Object.keys(out).length) meta = out;
  }

  return {
    name: name as ClientFunnelEventName,
    shelf,
    target: cleanStr(b.target, 80),
    path: cleanStr(b.path, 200),
    lang,
    meta,
  };
}
