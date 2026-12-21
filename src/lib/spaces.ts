// src/lib/spaces.ts
//
// LEARNING SPACES — taxonomia canónica + regras puras de derivação
// (Etapa 2 do redesign, 16/dez/2026; aprovação do dono "Manda ver" /
// "Aprovado"; veredicto auditoria/veredicto-limpeza-areas-chatgpt-
// 2026-12-16.md §8 e checklist grupos (ii)/(v)/(vi)).
//
// CANONICAL PRODUCT → SPACE TABLE (a tabela que a checklist exige;
// os espaços derivam de ACESSO EFECTIVO + ACTIVIDADE — NUNCA do
// histórico de compras; um bundle nunca gera um "espaço bundle":
// explode nos espaços dos membros):
//
// | Família  | Espaço                                   | Produtos (LicenseEntitlement.licenseId)        | Casa (world home)     | Progresso no servidor |
// |----------|------------------------------------------|-------------------------------------------------|-----------------------|-----------------------|
// | AME      | AME — Licence M                          | m                                               | /app/m                | world 'm'             |
// | AME      | AME — Licence E                          | e                                               | /app/e                | world 'e'             |
// | AME      | AME — Licence S                          | s                                               | /app/s                | world 's'             |
// | AME      | AME — Balloons                           | balloons                                        | /app/balloons         | world 'balloons'      |
// | AME      | AME — REGS (Global) — transversal próprio| regs                                            | /app/regs             | world 'regs'          |
// | FAA      | FAA — A&P (UM espaço; General/Airframe/  | faa-general + faa-airframe + faa-powerplant     | /app/faa              | worlds faa-* (3 áreas)|
// |          | Powerplant são ÁREAS dentro dele)        |                                                 |                       |                       |
// | ANAC     | ANAC — Básico (base partilhada)          | anac-basico                                     | /app/anac-basico      | world 'anac-basico'   |
// | ANAC     | ANAC — CEL / GMP / AVI                   | anac-cel / anac-gmp / anac-avi                  | /app/anac-<área>      | world próprio; o      |
// |          |                                          |                                                 |                       | Básico aparece como   |
// |          |                                          |                                                 |                       | LIGAÇÃO à base e o    |
// |          |                                          |                                                 |                       | progresso conta UMA   |
// |          |                                          |                                                 |                       | vez, no Básico        |
// | EASA     | EASA — Category A / B1 / B2 / B3         | easa-a / easa-b1 / easa-b2 / easa-b3            | /app/easa-<trilha>    | SEM registo no        |
// |          | (um espaço por TRILHA)                   |                                                 |                       | servidor → actividade |
// |          |                                          |                                                 |                       | null (honesto)        |
// | FAM      | um espaço por curso                      | produto do curso (fam-*)                        | /app/fam/<slug>       | world 'fam', módulos  |
// |          |                                          |                                                 |                       | fam-<slug>-*          |
// | Training | um espaço por curso                      | produto do curso                                | /app/training/<slug>  | world 'fam', idem     |
// | Logbook  | NÃO É UM ESPAÇO — nunca. É uma ferramenta| (logbook avulso / incluído nos passes)          | /app/logbook (Shelf04)| —                     |
// |          | transversal (Career & Professional Tools)|                                                 |                       |                       |
//
// ESTADOS (por espaço):
//   ACTIVE    — entitlement premium/grant ACTUALMENTE válido, OU (para
//               mundos/cursos de free tier) o percurso foi de facto
//               INICIADO (actividade real StudyScore/StudySession/
//               lições). Entitlements `basic` SINTÉTICOS sozinhos
//               NUNCA tornam um espaço activo.
//   EXPIRED   — existiu um entitlement e caducou (histórico/medalhas
//               preservados; o conteúdo continua fechado pelas guardas
//               existentes).
//   AVAILABLE — tudo o resto.
//
// ESTADOS DA STUDENT HOME (mesmos componentes, prioridades mudam):
//   A — nenhum espaço activo.
//   B — exactamente um espaço activo (ou vários activos mas SEM
//       actividade alguma registada: orientação primeiro — decisão
//       menos comprometedora registada na Etapa 2).
//   C — ≥2 espaços activos COM actividade nos últimos 30 dias.
//   D — ≥1 espaço activo mas SEM actividade nos últimos 30 dias:
//       retoma a partir da ÚLTIMA POSIÇÃO REGISTADA, nunca de uma
//       "próxima actividade" presumida.
//   Limiar de inactividade: 30 dias (o mesmo horizonte que as
//   superfícies de actividade do Lobby já usavam — Hub/ForumLobby).
//
// Este ficheiro é PURO e client-safe (sem imports): as regras são
// testáveis isoladas (scripts/test-redesign-stage2.mjs transpila-o e
// corre as jornadas com contas-fixture). A agregação com BD vive em
// lib/spacesServer.ts.

export type SpaceState = 'active' | 'expired' | 'available';
export type HomeState = 'A' | 'B' | 'C' | 'D';

export const INACTIVITY_DAYS = 30;

export type SpaceFamily = 'ame' | 'faa' | 'anac' | 'easa' | 'fam' | 'training';

export interface SpaceDef {
  id: string;
  family: SpaceFamily;
  /** Nome próprio do espaço (nomes de licença/trilha/curso — não traduzidos, como os nomes das famílias na cromagem). */
  name: string;
  /** Linha meta curta (regulador/âmbito) — texto fixo de produto. */
  meta: string;
  /**
   * Chave de dicionário da linha meta, quando a meta é uma DESCRIÇÃO
   * GENÉRICA (cursos FAM/Training: "curso de…") — segue o idioma activo
   * no cartão (QA do dono, 21/dez/2026). null/ausente = meta literal de
   * produto (licenças/trilhas: regulador e âmbito, não traduzidos).
   * String simples: este ficheiro é puro e sem imports; quem renderiza
   * (SpaceCard) converte para DictKey.
   */
  metaKey?: string | null;
  /** Produtos que alimentam este espaço. Um bundle concede os produtos dos membros — nunca um produto "bundle" aqui. */
  productKeys: string[];
  /** Casa existente do mundo (world home). */
  home: string;
  /** Worlds de progresso no servidor; [] = sem registo (EASA) → actividade null. */
  progressWorlds: string[];
  /** Prefixo de moduleId no world 'fam' (cursos); null nos restantes. */
  modulePrefix: string | null;
  /** Espaço-base partilhado (ANAC CEL/GMP/AVI → Básico). */
  sharedBaseId: string | null;
  emblem: string;
}

const L = (
  id: string,
  family: SpaceFamily,
  name: string,
  meta: string,
  productKeys: string[],
  home: string,
  progressWorlds: string[],
  emblem: string,
  sharedBaseId: string | null = null,
): SpaceDef => ({ id, family, name, meta, productKeys, home, progressWorlds, modulePrefix: null, sharedBaseId, emblem });

/** Espaços das famílias de licenças (estáticos). Os cursos FAM/Training nascem do registo — ver courseSpaceDef. */
export const LICENCE_SPACE_DEFS: SpaceDef[] = [
  L('ame-m', 'ame', 'AME — Licence M', 'Transport Canada · Airplane & Helicopter', ['m'], '/app/m', ['m'], '/emblems/ame.png'),
  L('ame-e', 'ame', 'AME — Licence E', 'Transport Canada · Avionics', ['e'], '/app/e', ['e'], '/emblems/ame.png'),
  L('ame-s', 'ame', 'AME — Licence S', 'Transport Canada · Structures', ['s'], '/app/s', ['s'], '/emblems/ame.png'),
  L('ame-balloons', 'ame', 'AME — Balloons', 'Transport Canada · Balloons (BREGS)', ['balloons'], '/app/balloons', ['balloons'], '/emblems/ame.png'),
  L('ame-regs', 'ame', 'AME — REGS (Global)', 'CARs + Standards · shared across your AME licences', ['regs'], '/app/regs', ['regs'], '/emblems/ame.png'),
  L('faa-ap', 'faa', 'FAA — A&P', 'FAA · General · Airframe · Powerplant', ['faa-general', 'faa-airframe', 'faa-powerplant'], '/app/faa', ['faa-general', 'faa-airframe', 'faa-powerplant'], '/emblems/faa.png'),
  L('anac-basico', 'anac', 'ANAC — Básico', 'ANAC · MMA shared base module', ['anac-basico'], '/app/anac-basico', ['anac-basico'], '/emblems/anac.png'),
  L('anac-cel', 'anac', 'ANAC — CEL', 'ANAC · Airframe', ['anac-cel'], '/app/anac-cel', ['anac-cel'], '/emblems/anac.png', 'anac-basico'),
  L('anac-gmp', 'anac', 'ANAC — GMP', 'ANAC · Engines', ['anac-gmp'], '/app/anac-gmp', ['anac-gmp'], '/emblems/anac.png', 'anac-basico'),
  L('anac-avi', 'anac', 'ANAC — AVI', 'ANAC · Avionics', ['anac-avi'], '/app/anac-avi', ['anac-avi'], '/emblems/anac.png', 'anac-basico'),
  L('easa-a', 'easa', 'EASA — Category A', 'Part-66 · Category A track', ['easa-a'], '/app/easa-a', [], '/emblems/easa.png'),
  L('easa-b1', 'easa', 'EASA — Category B1', 'Part-66 · B1.1 · B1.2 · B1.3 · B1.4', ['easa-b1'], '/app/easa-b1', [], '/emblems/easa.png'),
  L('easa-b2', 'easa', 'EASA — Category B2', 'Part-66 · Category B2 track', ['easa-b2'], '/app/easa-b2', [], '/emblems/easa.png'),
  L('easa-b3', 'easa', 'EASA — Category B3', 'Part-66 · Category B3 track', ['easa-b3'], '/app/easa-b3', [], '/emblems/easa.png'),
];

/** Um curso FAM/Training = um espaço. `home` vem de ROUTES.famCourse (o servidor resolve). */
export function courseSpaceDef(course: {
  slug: string;
  product: string;
  title: string;
  aircraft: string;
  category: 'fam' | 'training' | 'licence';
  home: string;
}): SpaceDef {
  // Cursos de LICENÇA (Balões) não passam por aqui — vivem dentro do
  // espaço da própria licença (spacesServer filtra-os); o ramo
  // 'licence' abaixo é só defesa de tipo, com a identidade da licença.
  return {
    id: `course-${course.slug}`,
    family: course.category === 'licence' ? 'ame' : course.category,
    name: course.category === 'fam' ? `${course.aircraft} Familiarization` : course.title,
    meta: course.category === 'training' ? 'Continuing Training course' : 'Aircraft Familiarization course',
    metaKey: course.category === 'training' ? 'spMetaTrainingCourse' : 'spMetaFamCourse',
    productKeys: [course.product],
    home: course.home,
    progressWorlds: ['fam'],
    modulePrefix: `fam-${course.slug}-`,
    sharedBaseId: null,
    emblem:
      course.category === 'training'
        ? '/emblems/training.png'
        : course.category === 'licence'
          ? '/emblems/ame.png'
          : '/emblems/fam.png',
  };
}

// ── CASAS — agrupamento de apresentação (refinamento do dono,
// 21/dez/2026, sobre a regra da ordem fixa do mesmo dia): cada
// família é uma CASA e as superfícies do aluno (Student Home e
// My Hangar) mostram os espaços AGRUPADOS POR CASA, com o nome da
// casa como título de cada grupo — nunca uma lista corrida
// misturada. A casa mostra TUDO o que tem para oferecer (o conjunto
// completo com acesso); dentro de cada casa vale a ordem fixa já
// registada em spacesServer (activeOrdered é a base — agrupar,
// nunca reordenar nem cortar). Os nomes das casas são as marcas
// fixas de produto (como os nomes das famílias na cromagem — não
// traduzidos).

export interface SpaceHouse {
  family: SpaceFamily;
  name: string;
  emblem: string;
}

/** Ordem das casas = ordem de apresentação em toda a parte. */
export const SPACE_HOUSES: SpaceHouse[] = [
  { family: 'ame', name: 'AME One', emblem: '/emblems/ame.png' },
  { family: 'faa', name: 'FAA One', emblem: '/emblems/faa.png' },
  { family: 'anac', name: 'ANAC One', emblem: '/emblems/anac.png' },
  { family: 'easa', name: 'EASA One', emblem: '/emblems/easa.png' },
  { family: 'fam', name: 'FAM One', emblem: '/emblems/fam.png' },
  { family: 'training', name: 'Continuing Training', emblem: '/emblems/training.png' },
];

export interface SpaceHouseGroup<T> {
  house: SpaceHouse;
  spaces: T[];
}

/**
 * Agrupa espaços por casa: grupos na ordem de SPACE_HOUSES, espaços
 * na ordem de entrada dentro de cada casa (a ordem fixa canónica),
 * casas sem espaços omitidas.
 */
export function groupSpacesByHouse<T extends { def: SpaceDef }>(spaces: T[]): SpaceHouseGroup<T>[] {
  return SPACE_HOUSES.map((house) => ({
    house,
    spaces: spaces.filter((s) => s.def.family === house.family),
  })).filter((g) => g.spaces.length > 0);
}

/** O Logbook NUNCA é um espaço: nenhum def pode nascer de produtos de logbook. */
export function isSpaceProduct(productKey: string): boolean {
  const k = productKey.trim().toLowerCase();
  return k !== 'logbook' && !k.endsWith('-bundle') && k !== 'bundle';
}

export interface SpaceAccessFacts {
  /** Algum produto do espaço tem plano pago/grant actualmente válido. */
  premiumValid: boolean;
  /** Algum produto do espaço teve plano pago que já caducou. */
  premiumExpired: boolean;
  /** Actividade real registada (scores/sessões) neste espaço. */
  started: boolean;
}

export function classifySpaceState(facts: SpaceAccessFacts): SpaceState {
  if (facts.premiumValid || facts.started) return 'active';
  if (facts.premiumExpired) return 'expired';
  return 'available';
}

export function deriveHomeState(args: {
  activeCount: number;
  /** Última actividade em qualquer espaço activo (ms epoch) ou null = nunca. */
  lastActivityAt: number | null;
  now: number;
}): HomeState {
  if (args.activeCount === 0) return 'A';
  if (args.lastActivityAt !== null) {
    const idleMs = args.now - args.lastActivityAt;
    if (idleMs > INACTIVITY_DAYS * 24 * 60 * 60 * 1000) return 'D';
    return args.activeCount >= 2 ? 'C' : 'B';
  }
  // Activos mas sem actividade alguma: orientação (B), mesmo com
  // vários espaços — ainda não há "continuar" honesto para mostrar.
  return 'B';
}
