/**
 * Salas de membros do Hub One — NÚCLEO PURO (Etapa B, Fase 1).
 *
 * Toda a decisão das salas que não precisa de banco mora aqui, sem
 * imports de servidor: normalização de nomes/slugs, lista de nomes
 * reservados (semente + casamento), matriz de permissões e ciclo de
 * vida. É este ficheiro que a suite scripts/test-member-rooms.mjs
 * exercita — a camada de servidor (lib/rooms/server) só aplica estas
 * regras às tabelas.
 *
 * Regras de origem (pacote auditoria/pacote-etapa-b-salas-fase1-
 * 2026-12-05.md, decisões do dono de 5/dez/2026):
 * - Criação restrita: só o proprietário (casa) e os moderadores
 *   fundadores criam salas na Fase 1 — rejeição no SERVIDOR.
 * - Nomes reservados: recusados a qualquer criador que não a casa.
 * - Dono da sala = moderador da sua sala; co-moderador NÃO nomeia
 *   moderadores nem encerra a sala; a casa tem poder superior sobre
 *   TODAS as salas (renomear, deslistar, suspender, encerrar).
 * - Dentro de uma sala de membro: zero pontos, zero VALIDATED — por
 *   construção (nenhum módulo de salas toca no ledger nem nas
 *   validações do Hub).
 */

// ─── Normalização ────────────────────────────────────────────────────

/** Forma canónica para COMPARAR nomes: minúsculas, sem diacríticos,
 *  espaços colapsados. Nunca é a forma de exibição. */
export function normalizeRoomName(raw: string): string {
  return String(raw ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/** Slug de URL a partir do nome (único, normalizado). */
export function roomSlugFromName(raw: string): string {
  const base = normalizeRoomName(raw).replace(/ /g, '-');
  return base.slice(0, 60).replace(/-+$/g, '') || 'room';
}

/** Palavras de um nome normalizado (para o casamento kind=word). */
export function roomNameWords(normalized: string): string[] {
  return normalized.split(' ').filter(Boolean);
}

// ─── Nomes reservados ────────────────────────────────────────────────

export type ReservedRoomName = {
  /** valor NORMALIZADO (normalizeRoomName) */
  value: string;
  /** exact = o nome inteiro; phrase = a sequência de palavras aparece
   *  dentro do nome ("Hangar 101 Fans"); word = qualquer palavra do nome */
  kind: 'exact' | 'phrase' | 'word';
  note?: string;
};

/**
 * Semente da lista de nomes reservados (pacote §1.3): registada ANTES
 * de existir criação. A tabela HubReservedRoomName é a lista viva da
 * casa (editável no painel, sem deploy); esta semente é plantada pelo
 * script de arranque e serve de rede de segurança na leitura, se a
 * tabela ainda não existir.
 */
export const RESERVED_ROOM_NAME_SEED: ReservedRoomName[] = [
  // A própria ponte — só a casa a pode criar.
  { value: 'ame canada', kind: 'phrase', note: 'A sala-ponte inaugural — criação só da casa.' },
  // Marcas da casa.
  { value: 'hangar 101', kind: 'phrase', note: 'Marca da casa.' },
  { value: 'hub one', kind: 'phrase', note: 'Marca da casa.' },
  { value: 'ame one', kind: 'phrase', note: 'Marca da casa.' },
  { value: 'faa one', kind: 'phrase', note: 'Marca da casa.' },
  { value: 'anac one', kind: 'phrase', note: 'Marca da casa.' },
  { value: 'fam one', kind: 'phrase', note: 'Marca da casa.' },
  // Reguladores — nenhum membro fala por eles.
  { value: 'transport canada', kind: 'phrase', note: 'Regulador.' },
  { value: 'faa', kind: 'word', note: 'Regulador (Federal Aviation Administration).' },
  { value: 'anac', kind: 'word', note: 'Regulador (Agência Nacional de Aviação Civil).' },
  { value: 'easa', kind: 'word', note: 'Regulador (European Union Aviation Safety Agency).' },
  // Fabricantes e frotas das salas por aeronave da casa.
  { value: 'airbus', kind: 'word', note: 'Fabricante.' },
  { value: 'boeing', kind: 'word', note: 'Fabricante.' },
  { value: 'a220', kind: 'word', note: 'Aeronave com sala da casa.' },
  { value: 'a320', kind: 'word', note: 'Aeronave com sala da casa.' },
  { value: 'a330', kind: 'word', note: 'Aeronave com sala da casa.' },
  { value: 'a350', kind: 'word', note: 'Aeronave com sala da casa.' },
  { value: 'b727', kind: 'word', note: 'Aeronave com sala da casa.' },
  { value: 'b767', kind: 'word', note: 'Aeronave com sala da casa.' },
  // Palavras de oficialidade — reservadas às áreas da casa (06).
  { value: 'oficial', kind: 'word', note: 'Palavra de oficialidade.' },
  { value: 'official', kind: 'word', note: 'Palavra de oficialidade.' },
  { value: 'certificado', kind: 'word', note: 'Palavra de oficialidade.' },
  { value: 'certified', kind: 'word', note: 'Palavra de oficialidade.' },
];

/**
 * Um nome bate na lista de reservados? Devolve a entrada que bateu ou
 * null. exact compara o nome normalizado inteiro; phrase procura a
 * sequência de palavras da entrada dentro das palavras do nome
 * (contígua); word compara palavra a palavra.
 */
export function matchReservedRoomName(
  rawName: string,
  list: readonly ReservedRoomName[],
): ReservedRoomName | null {
  const normalized = normalizeRoomName(rawName);
  if (!normalized) return null;
  const wordList = roomNameWords(normalized);
  const words = new Set(wordList);
  for (const entry of list) {
    if (entry.kind === 'exact') {
      if (normalized === entry.value) return entry;
    } else if (entry.kind === 'phrase') {
      const needle = roomNameWords(entry.value);
      if (needle.length > 0 && needle.length <= wordList.length) {
        for (let i = 0; i + needle.length <= wordList.length; i += 1) {
          if (needle.every((w, j) => wordList[i + j] === w)) return entry;
        }
      }
    } else {
      if (words.has(entry.value)) return entry;
    }
  }
  return null;
}

// ─── Matriz de permissões (pacote §1.4) ──────────────────────────────

export type RoomActor = {
  /** A casa: dono do site / admin concedido (poder superior). */
  isHouse: boolean;
  /** Moderador fundador (grant pleno) — pode CRIAR salas na Fase 1. */
  isFounder: boolean;
  /** Dono DESTA sala. */
  isRoomOwner: boolean;
  /** Co-moderador/substituto DESTA sala (nomeação activa). */
  isRoomModerator: boolean;
};

export const ANON_ROOM_ACTOR: RoomActor = {
  isHouse: false,
  isFounder: false,
  isRoomOwner: false,
  isRoomModerator: false,
};

/** Criar sala (Fase 1): só a casa e os fundadores. Conta comum, não. */
export function canCreateRoom(a: Pick<RoomActor, 'isHouse' | 'isFounder'>): boolean {
  return a.isHouse || a.isFounder;
}

/** Usar um nome reservado: só a casa (é assim que a ponte nasce). */
export function canUseReservedRoomName(a: Pick<RoomActor, 'isHouse'>): boolean {
  return a.isHouse;
}

/** Editar a sala (descrição, idioma, visibilidade): dono da sala ou casa. */
export function canEditRoom(a: RoomActor): boolean {
  return a.isHouse || a.isRoomOwner;
}

/** Nomear/revogar co-moderadores: dono da sala ou casa. Co-moderador, NÃO. */
export function canAppointRoomModerator(a: RoomActor): boolean {
  return a.isHouse || a.isRoomOwner;
}

/** Moderar conteúdo da sala (remover posts/respostas): dono, co-moderador ou casa. */
export function canModerateRoomContent(a: RoomActor): boolean {
  return a.isHouse || a.isRoomOwner || a.isRoomModerator;
}

/** Entrar/ver uma sala conforme a visibilidade. */
export function canViewRoom(
  a: RoomActor,
  room: { visibility: string; status: string; listed: boolean },
): boolean {
  if (a.isHouse) return true;
  if (room.status === 'archived') return a.isRoomOwner || a.isRoomModerator;
  if (room.visibility === 'invite') return a.isRoomOwner || a.isRoomModerator;
  // public | unlisted: quem tem o endereço entra; a listagem é outra coisa.
  return true;
}

/** Publicar na sala: sala activa + poder ver. Suspensa não recebe conversa. */
export function canPostInRoom(
  a: RoomActor,
  room: { visibility: string; status: string; listed: boolean },
): boolean {
  return room.status === 'active' && canViewRoom(a, room);
}

// ─── Poderes da casa e ciclo de vida ─────────────────────────────────

export const ROOM_HOUSE_ACTIONS = [
  'rename',
  'unlist',
  'relist',
  'suspend',
  'reactivate',
  'close',
] as const;
export type RoomHouseAction = (typeof ROOM_HOUSE_ACTIONS)[number];

/** Transições de estado por acção da casa (null = acção não mexe no estado). */
export const ROOM_HOUSE_TRANSITIONS: Record<
  RoomHouseAction,
  { from: readonly string[]; to: string | null; listed?: boolean }
> = {
  rename: { from: ['active', 'suspended'], to: null },
  unlist: { from: ['active', 'suspended'], to: null, listed: false },
  relist: { from: ['active', 'suspended'], to: null, listed: true },
  suspend: { from: ['active'], to: 'suspended' },
  reactivate: { from: ['suspended'], to: 'active' },
  close: { from: ['active', 'suspended'], to: 'archived' },
};

/** A casa pode executar esta acção sobre uma sala neste estado? */
export function canHouseRunAction(
  a: Pick<RoomActor, 'isHouse'>,
  action: RoomHouseAction,
  roomStatus: string,
): boolean {
  if (!a.isHouse) return false;
  return ROOM_HOUSE_TRANSITIONS[action].from.includes(roomStatus);
}

// ─── A sala-ponte (carta §3 do pacote) ───────────────────────────────

export const BRIDGE_ROOM = {
  name: 'AME - Canadá',
  slug: 'ame-canada',
  language: 'pt',
  visibility: 'public',
  /** Âmbito declarado da carta (o propósito do grupo de origem). */
  scope:
    'A profissão por dentro — licença AME, mercado de trabalho para mecânicos e vida de mecânico no Canadá, contados por quem está dentro.',
} as const;

/** Idiomas principais aceites numa sala (o idioma é OBRIGATÓRIO). */
export const ROOM_LANGUAGES = ['pt', 'en', 'es', 'fr'] as const;

export const ROOM_VISIBILITIES = ['public', 'unlisted', 'invite'] as const;

// ─── Idade das perguntas (área de Dúvidas do guarda-chuva) ────────────

/** Pergunta sem resposta há mais de 24h = marca de atraso (desenho aprovado). */
export function isUnansweredLate(createdAt: Date, now: Date): boolean {
  return now.getTime() - createdAt.getTime() > 24 * 60 * 60 * 1000;
}
