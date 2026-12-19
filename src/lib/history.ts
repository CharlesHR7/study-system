/**
 * History of Aviation — vocabulário controlado e eras (Fase 1 da
 * arquitetura híbrida, aprovada pelo dono a 15/dez/2026; veredicto em
 * ~/workspace/hangar101/auditoria/veredicto-history-layout-2026-12-15.md).
 *
 * Decisões da equipa que este ficheiro materializa:
 *  - Linha de desenvolvimento = slug controlado numa coluna simples
 *    (`line`), NÃO uma entidade/tabela — as linhas são conhecidas e
 *    estáveis (mapa em editorial-content/history-progress.md); se um
 *    dia ganharem páginas próprias, promove-se a slug a entidade com
 *    os dados já limpos.
 *  - Fabricante é facto DA ENTRADA (`manufacturer`), nunca herdado da
 *    linha: a linha USA mistura Boeing/Curtiss/Lockheed… e a linha de
 *    transporte mistura Ford/Junkers/Douglas no mesmo lote.
 *  - Era é função pura do ano — zero armazenamento, zero classificação
 *    manual. Excepção editorial (`eraOverride`) só se um caso real a
 *    pedir; não construir já.
 *  - Categoria `airline` junta-se às três existentes (manufacturer |
 *    aircraft | event): companhias aéreas com papel-chave são
 *    entidades históricas próprias, não marcos nem fabricantes.
 *
 * Superfície editorial: inglês fixo (regra da casa) — os rótulos aqui
 * são conteúdo da interface da secção, não chaves i18n.
 */

export const HISTORY_CATEGORIES = ['manufacturer', 'aircraft', 'event', 'airline'] as const;
export type HistoryCategory = (typeof HISTORY_CATEGORIES)[number];

export const HISTORY_CATEGORY_LABEL: Record<string, string> = {
  manufacturer: 'Manufacturer',
  aircraft: 'Aircraft',
  event: 'Milestone',
  airline: 'Airline',
};

/** Linhas de desenvolvimento (ordem = ordem de apresentação no portal).
 *  Estrutura completa desde o dia um (directiva do dono, 15/dez/2026):
 *  o portal mostra TODAS as linhas do mapa, mesmo as ainda vazias —
 *  essas aparecem como planeadas, com `planned` a dizer o que vem. */
export const HISTORY_LINES = [
  { slug: 'usa-combat', nation: 'usa', planned: 'Next in preparation: F-106 Delta Dart · F-4 Phantom II · F-5 Freedom Fighter', label: 'United States — Combat' },
  { slug: 'germany-combat', nation: 'germany', planned: 'Next in preparation: Bf 109 · Ju 87 Stuka · Bf 110', label: 'Germany — Combat' },
  { slug: 'uk-combat', nation: 'britain', planned: 'First entries in preparation: Sopwith Camel · S.E.5a · Sopwith Triplane', label: 'United Kingdom — Combat' },
  { slug: 'ussr-combat', nation: 'ussr', planned: 'First entries in preparation: Polikarpov I-16 · Yakovlev Yak-1 · Ilyushin Il-2', label: 'USSR / Russia — Combat' },
  { slug: 'japan-combat', nation: 'japan', planned: 'First entries in preparation: Mitsubishi A6M Zero · Nakajima Ki-43 Hayabusa · Mitsubishi G4M Betty', label: 'Japan — Combat' },
  { slug: 'france-combat', nation: 'france', planned: 'First entries in preparation: Nieuport 11 · SPAD S.XIII', label: 'France — Combat' },
  { slug: 'italy-combat', nation: 'italy', planned: 'First entries in preparation: Macchi C.202 Folgore · Macchi C.205 Veltro · Savoia-Marchetti SM.79 Sparviero', label: 'Italy — Combat' },
  { slug: 'transport', nation: 'civil', planned: 'First entries in preparation: Ford Trimotor · Junkers Ju 52 · Douglas DC-3', label: 'Transport — Civil' },
  { slug: 'military-transport', nation: 'civil', planned: 'First entries in preparation: Douglas C-47 Skytrain · Lockheed C-130 Hercules · Lockheed C-5 Galaxy', label: 'Transport — Military' },
  { slug: 'embraer-transport', nation: 'brazil', planned: 'First entries in preparation: EMB-110 Bandeirante · EMB-120 Brasília · ERJ-145', label: 'Embraer — Transport' },
  { slug: 'embraer-combat', nation: 'brazil', planned: 'First entries in preparation: A-29 Super Tucano · A-1 AMX', label: 'Embraer — Combat' },
] as const;

/** Nações (árvore estilo War Thunder — protótipo 19/dez/2026): agrupamento
 *  de APRESENTAÇÃO sobre as linhas existentes. A nação deriva da linha
 *  (mapa em código, zero coluna nova, zero migração); linhas futuras de
 *  uma nação existente (ex.: sweden-combat, israel-combat, china-combat)
 *  entram só com uma entrada nova em HISTORY_LINES + nação aqui.
 *  Eras dentro da nação derivam do ano (HISTORY_ERAS), como já hoje. */
export const HISTORY_NATIONS = [
  { id: 'usa', label: 'United States' },
  { id: 'germany', label: 'Germany' },
  { id: 'ussr', label: 'USSR / Russia' },
  { id: 'britain', label: 'United Kingdom' },
  { id: 'japan', label: 'Japan' },
  { id: 'italy', label: 'Italy' },
  { id: 'france', label: 'France' },
  { id: 'brazil', label: 'Brazil' },
  { id: 'civil', label: 'Civil & Transport' },
] as const;

export type HistoryNationId = (typeof HISTORY_NATIONS)[number]['id'];

export const HISTORY_NATION_LABEL: Record<string, string> = Object.fromEntries(
  HISTORY_NATIONS.map((n) => [n.id, n.label]),
);

/** Nação de uma linha de desenvolvimento; linha desconhecida/sem linha → null. */
export function nationForLine(line: string | null | undefined): string | null {
  if (!line) return null;
  return HISTORY_LINES.find((l) => l.slug === line)?.nation ?? null;
}

export type HistoryLineSlug = (typeof HISTORY_LINES)[number]['slug'];

export const HISTORY_LINE_SLUGS: readonly string[] = HISTORY_LINES.map((l) => l.slug);

export const HISTORY_LINE_LABEL: Record<string, string> = Object.fromEntries(
  HISTORY_LINES.map((l) => [l.slug, l.label]),
);

/** Grupo das entradas sem linha (prólogo dos pioneiros e marcos soltos). */
export const HISTORY_PROLOGUE_LABEL = 'Prologue & Milestones';

/**
 * Fabricantes sugeridos no formulário admin (datalist — sugestões, não
 * jaula: um fabricante novo escreve-se à mão e passa a ser sugerido às
 * entradas seguintes via valores já usados, se o admin assim o fizer).
 */
export const HISTORY_MANUFACTURER_SUGGESTIONS: readonly string[] = [
  'Boeing',
  'Curtiss',
  'Lockheed',
  'North American',
  'Republic',
  'Grumman',
  'Vought',
  'McDonnell',
  'Convair',
  'Fokker',
  'Blériot',
  'Douglas',
  'Airbus',
  'Embraer',
];

/** Seis eras editoriais — derivadas do ano, nunca guardadas. */
export const HISTORY_ERAS = [
  { id: 'pioneers', label: 'Pioneers of Aviation', from: 0, to: 1913, hint: 'Until 1914' },
  { id: 'wwi', label: 'World War I', from: 1914, to: 1918, hint: '1914–1918' },
  { id: 'interwar', label: 'Interwar Aviation', from: 1919, to: 1938, hint: '1919–1938' },
  { id: 'wwii', label: 'World War II', from: 1939, to: 1945, hint: '1939–1945' },
  { id: 'coldwar', label: 'Early Jet Age & Cold War', from: 1946, to: 1991, hint: '1946–1991' },
  { id: 'modern', label: 'Modern Aviation', from: 1992, to: 9999, hint: '1992–Present' },
] as const;

export type HistoryEraId = (typeof HISTORY_ERAS)[number]['id'];

export function eraForYear(year: number): HistoryEraId {
  for (const era of HISTORY_ERAS) {
    if (year >= era.from && year <= era.to) return era.id;
  }
  return 'modern';
}

/** Valida um slug de linha vindo do formulário/API; inválido → null. */
export function validHistoryLine(v: unknown): string | null {
  const s = String(v ?? '').trim();
  return HISTORY_LINE_SLUGS.includes(s) ? s : null;
}

/** Normaliza o fabricante de uma entrada; vazio → null. */
export function cleanManufacturer(v: unknown): string | null {
  const s = String(v ?? '').trim().slice(0, 120);
  return s ? s : null;
}

/**
 * Colecção Manufacturers DERIVADA das entradas publicadas (correcção
 * 19/dez/2026, defeito apanhado pelo dono: o cartão lia "0 entries"
 * porque contava/filtrava pela categoria `manufacturer`, que nenhuma
 * entrada usa — o fabricante vive no campo `manufacturer` das
 * entradas de aeronave). Quem fabricou os aviões da linha do tempo
 * É a colecção: agrupa as entradas pelo fabricante registado, sem
 * entradas novas, sem biografias inventadas. Ordena por nº de
 * entradas (desc), depois alfabético; entradas dentro do fabricante
 * por ano ascendente.
 */
/** Variantes do mesmo fabricante nos dados → nome canónico da colecção. */
const MANUFACTURER_ALIASES: Record<string, string> = {
  'McDonnell Aircraft': 'McDonnell',
  'McDonnell Douglas': 'McDonnell',
  'Ling-Temco-Vought (LTV)': 'LTV',
};

export function deriveManufacturers<T extends { manufacturer: string | null; year: number }>(
  entries: readonly T[],
): { name: string; items: T[] }[] {
  const byName = new Map<string, T[]>();
  for (const e of entries) {
    const raw = cleanManufacturer(e.manufacturer);
    const name = raw ? (MANUFACTURER_ALIASES[raw] ?? raw) : null;
    if (!name) continue;
    byName.set(name, [...(byName.get(name) ?? []), e]);
  }
  return [...byName.entries()]
    .map(([name, items]) => ({ name, items: [...items].sort((a, b) => a.year - b.year) }))
    .sort((a, b) => b.items.length - a.items.length || a.name.localeCompare(b.name));
}
