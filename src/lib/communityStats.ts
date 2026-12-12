/**
 * Missão 4 · NF-02 — contadores públicos de comunidade (pedido do dono,
 * 3/dez/2026): total de contas registadas + contas com sessão activa,
 * visíveis a TODOS na landing e no Lobby.
 *
 * HONESTIDADE (regra do dono): os números são REAIS — contagens directas
 * da BD, sem arredondamento, inflação ou estimativa. Se a BD falhar, o
 * endpoint devolve erro e o cliente ESCONDE o bloco; nunca se fabrica
 * um número.
 *
 * Critério "online" — escolhido a partir dos dados que EXISTEM:
 * o modelo `Session` (schema.prisma) tem apenas `id`, `userId`,
 * `createdAt` e `expiresAt` — NÃO há timestamp de actividade (nada é
 * actualizado a cada pedido). Por isso "activos nos últimos 15 min"
 * seria uma ficção. O critério honesto é: **contas distintas com uma
 * sessão NÃO EXPIRADA** (`expiresAt > agora`). Como a casa é
 * single-session por conta (`lib/singleSession.ts` — cada login apaga
 * as outras sessões), há no máximo UMA sessão viva por conta; contamos
 * utilizadores distintos de qualquer forma, para o número continuar
 * verdade mesmo se essa regra mudar. Ressalva conhecida e aceite: a
 * sessão dura até 30 dias, logo o contador significa "com sessão viva"
 * (entrou e a sessão não expirou nem foi revogada no logout) — NÃO
 * actividade neste minuto. Não actualizamos nenhum timestamp para
 * fazer o número parecer outra coisa. Por isso a etiqueta na UI diz
 * "sessões activas / active sessions" (corrigida no deploy controlado
 * da Missão 4, 3/dez/2026, por decisão do dono — a etiqueta anterior
 * "online agora / online now" era mais forte que o critério).
 *
 * Este ficheiro é lógica PURA (sem BD, sem React) — testável em
 * `scripts/test-community-stats.mjs`. A contagem vive em
 * `communityStatsServer.ts`; o endpoint em `api/community/stats`.
 */

export interface CommunityStats {
  registered: number;
  online: number;
}

/** TTL do cache em memória do endpoint (segundos de frescura bastam
 *  para um contador público; evita martelar a BD a cada visita). */
export const COMMUNITY_STATS_TTL_MS = 60_000;

function isCount(x: unknown): x is number {
  return typeof x === 'number' && Number.isInteger(x) && x >= 0;
}

/** Valida um payload desconhecido como CommunityStats. Qualquer desvio
 *  (strings, negativos, decimais, campos em falta) → false, e o cliente
 *  esconde o bloco em vez de mostrar um número duvidoso. */
export function isCommunityStats(x: unknown): x is CommunityStats {
  if (typeof x !== 'object' || x === null) return false;
  const o = x as Record<string, unknown>;
  return isCount(o.registered) && isCount(o.online);
}

export type PluralForm = 'One' | 'Many';

/** Singular só para exactamente 1; 0 e ≥2 são plural nas 3 línguas. */
export function pluralForm(n: number): PluralForm {
  return n === 1 ? 'One' : 'Many';
}

export type CommunityStatKey =
  | 'cmRegisteredOne'
  | 'cmRegisteredMany'
  | 'cmOnlineOne'
  | 'cmOnlineMany';

export function registeredKey(n: number): CommunityStatKey {
  return pluralForm(n) === 'One' ? 'cmRegisteredOne' : 'cmRegisteredMany';
}

export function onlineKey(n: number): CommunityStatKey {
  return pluralForm(n) === 'One' ? 'cmOnlineOne' : 'cmOnlineMany';
}

const LOCALES: Record<string, string> = { pt: 'pt-BR', es: 'es', fr: 'fr-CA', en: 'en-CA' };

/** Preenche `{n}` de um template i18n com o número formatado na
 *  locale da língua (a mesma convenção da landing: pt→pt-BR,
 *  es→es, fr→fr-CA, en→en-CA). O número em si nunca é alterado — só agrupado. */
export function fillCount(template: string, n: number, lang: string): string {
  const formatted = new Intl.NumberFormat(LOCALES[lang] ?? 'en-CA').format(n);
  return template.split('{n}').join(formatted);
}

/** Cache TTL mínimo em memória (um valor de cada vez). O relógio é
 *  injectado (`nowMs`) para ser testável sem esperar tempo real. */
export interface TtlCache<T> {
  get(nowMs: number): T | null;
  set(value: T, nowMs: number): void;
  clear(): void;
}

export function createTtlCache<T>(ttlMs: number): TtlCache<T> {
  let entry: { value: T; at: number } | null = null;
  return {
    get(nowMs) {
      if (!entry) return null;
      if (nowMs - entry.at >= ttlMs) return null;
      return entry.value;
    },
    set(value, nowMs) {
      entry = { value, at: nowMs };
    },
    clear() {
      entry = null;
    },
  };
}
