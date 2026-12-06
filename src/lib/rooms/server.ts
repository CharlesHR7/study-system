import 'server-only';

import { prisma } from '@/lib/prisma';
import { hubDisplayName, type HubProfile, type HubUser } from '@/lib/hub/server';
import {
  ANON_ROOM_ACTOR,
  RESERVED_ROOM_NAME_SEED,
  ROOM_HOUSE_TRANSITIONS,
  canCreateRoom,
  canHouseRunAction,
  canPostInRoom,
  canUseReservedRoomName,
  matchReservedRoomName,
  normalizeRoomName,
  roomSlugFromName,
  type ReservedRoomName,
  type RoomActor,
  type RoomHouseAction,
} from '@/lib/rooms/core';

/**
 * Salas de membros — camada de servidor (Etapa B, Fase 1).
 *
 * Aplica a matriz de lib/rooms/core às tabelas Hub*. NENHUMA função
 * deste módulo escreve em HubPointsLedger nem cria HubValidation:
 * dentro de uma sala de membro não há caminho para pontos nem selo
 * (duas vias por construção — pacote §1.7).
 *
 * Degradação honesta: enquanto as tabelas não existirem (SQL de
 * produção pendente), as leituras devolvem vazio e as escritas
 * devolvem 'unavailable' — a casa nunca parte por causa das salas.
 */

export type RoomRow = {
  id: string;
  name: string;
  slug: string;
  description: string;
  language: string;
  visibility: string;
  listed: boolean;
  status: string;
  isBridge: boolean;
  ownerId: string;
  ownerName: string;
  createdAt: Date;
  postCount: number;
  memberCount: number;
};

export type RoomModeratorRow = {
  id: string;
  userId: string;
  name: string;
  email: string;
  role: string;
};

const ROOM_SELECT = {
  id: true,
  name: true,
  slug: true,
  description: true,
  language: true,
  visibility: true,
  listed: true,
  status: true,
  isBridge: true,
  ownerId: true,
  createdAt: true,
  owner: { select: { email: true, username: true } },
  _count: { select: { posts: true, moderators: true } },
} as const;

type RoomDbRow = {
  id: string;
  name: string;
  slug: string;
  description: string;
  language: string;
  visibility: string;
  listed: boolean;
  status: string;
  isBridge: boolean;
  ownerId: string;
  createdAt: Date;
  owner: { email: string; username: string | null };
  _count: { posts: number; moderators: number };
};

function toRoomRow(r: RoomDbRow): RoomRow {
  return {
    id: r.id,
    name: r.name,
    slug: r.slug,
    description: r.description,
    language: r.language,
    visibility: r.visibility,
    listed: r.listed,
    status: r.status,
    isBridge: r.isBridge,
    ownerId: r.ownerId,
    ownerName: hubDisplayName(r.owner),
    createdAt: r.createdAt,
    postCount: r._count.posts,
    memberCount: r._count.moderators + 1, // dono + co-moderadores nomeados
  };
}

// ─── Actor ───────────────────────────────────────────────────────────

/** Resolve o actor de um utilizador perante (opcionalmente) uma sala. */
export async function getRoomActor(
  user: HubUser,
  profile: HubProfile,
  room?: { id: string; ownerId: string } | null,
): Promise<RoomActor> {
  const actor: RoomActor = {
    ...ANON_ROOM_ACTOR,
    isHouse: profile.isAdmin,
    isFounder: profile.isFoundingModerator,
  };
  if (room) {
    actor.isRoomOwner = room.ownerId === user.id;
    if (!actor.isRoomOwner) {
      try {
        const mod = await prisma.hubRoomModerator.findFirst({
          where: { roomId: room.id, userId: user.id, revokedAt: null },
          select: { id: true },
        });
        actor.isRoomModerator = !!mod;
      } catch {
        actor.isRoomModerator = false;
      }
    }
  }
  return actor;
}

// ─── Nomes reservados ────────────────────────────────────────────────

/** Lista viva de nomes reservados (tabela da casa); sem tabela, a semente. */
export async function listReservedRoomNames(): Promise<ReservedRoomName[]> {
  try {
    const rows = await prisma.hubReservedRoomName.findMany({
      where: { active: true },
      select: { value: true, kind: true, note: true },
    });
    if (rows.length > 0) {
      return rows.map((r) => ({
        value: r.value,
        kind: r.kind === 'word' ? 'word' : 'exact',
        note: r.note ?? undefined,
      }));
    }
  } catch {
    // tabela ainda não existe — cai na semente
  }
  return [...RESERVED_ROOM_NAME_SEED];
}

export async function listReservedRoomNameRows() {
  try {
    return await prisma.hubReservedRoomName.findMany({
      orderBy: { createdAt: 'asc' },
      select: { id: true, value: true, kind: true, note: true, createdBy: true, active: true, createdAt: true },
    });
  } catch {
    return [];
  }
}

// ─── Criação ─────────────────────────────────────────────────────────

export type CreateRoomResult =
  | { ok: true; room: RoomRow }
  | {
      ok: false;
      code: 'forbidden' | 'reserved' | 'slug-taken' | 'invalid' | 'unavailable';
      reservedName?: string;
    };

/**
 * Criar sala — a regra mora no SERVIDOR (pacote §1.2): conta comum é
 * rejeitada aqui, não é "esconder o botão". Nome reservado só passa
 * para a casa. Slug único normalizado.
 */
export async function createMemberRoom(
  user: HubUser,
  profile: HubProfile,
  input: { name: string; description: string; language: string; visibility: string },
): Promise<CreateRoomResult> {
  const actor = await getRoomActor(user, profile);
  if (!canCreateRoom(actor)) return { ok: false, code: 'forbidden' };

  const name = String(input.name ?? '').trim().slice(0, 80);
  const description = String(input.description ?? '').trim().slice(0, 1000);
  const language = String(input.language ?? '').trim().toLowerCase();
  const visibility = ['public', 'unlisted', 'invite'].includes(input.visibility)
    ? input.visibility
    : 'public';
  if (name.length < 3 || !language) return { ok: false, code: 'invalid' };

  const reserved = matchReservedRoomName(name, await listReservedRoomNames());
  if (reserved && !canUseReservedRoomName(actor)) {
    return { ok: false, code: 'reserved', reservedName: reserved.value };
  }

  const slug = roomSlugFromName(name);
  try {
    const existing = await prisma.hubMemberRoom.findUnique({
      where: { slug },
      select: { id: true },
    });
    if (existing) return { ok: false, code: 'slug-taken' };

    const created = await prisma.hubMemberRoom.create({
      data: {
        name,
        slug,
        description,
        language,
        visibility,
        ownerId: user.id,
      },
      select: ROOM_SELECT,
    });
    await recordRoomEvent(created.id, user.id, 'room_created');
    return { ok: true, room: toRoomRow(created as RoomDbRow) };
  } catch {
    return { ok: false, code: 'unavailable' };
  }
}

// ─── Leituras ────────────────────────────────────────────────────────

/**
 * Directório "Salas da Comunidade" — o ÚNICO sítio onde as salas se
 * listam (pacote §1.6 / critério A7): salas activas, listadas e
 * públicas. Suspensas/arquivadas e não-listadas não aparecem; salas
 * só-por-convite também não (descobrem-se pelo dono, não pelo índice).
 */
export async function listCommunityRooms(): Promise<RoomRow[]> {
  try {
    const rows = await prisma.hubMemberRoom.findMany({
      where: { status: 'active', listed: true, visibility: 'public' },
      orderBy: [{ isBridge: 'desc' }, { createdAt: 'asc' }],
      select: ROOM_SELECT,
    });
    return rows.map((r) => toRoomRow(r as RoomDbRow));
  } catch {
    return [];
  }
}

/** Todas as salas (vista da casa no painel admin). */
export async function listAllRoomsForHouse(): Promise<RoomRow[]> {
  try {
    const rows = await prisma.hubMemberRoom.findMany({
      orderBy: { createdAt: 'asc' },
      select: ROOM_SELECT,
    });
    return rows.map((r) => toRoomRow(r as RoomDbRow));
  } catch {
    return [];
  }
}

export async function getRoomById(id: string): Promise<RoomRow | null> {
  try {
    const row = await prisma.hubMemberRoom.findUnique({
      where: { id },
      select: ROOM_SELECT,
    });
    return row ? toRoomRow(row as RoomDbRow) : null;
  } catch {
    return null;
  }
}

export async function getRoomBySlug(slug: string): Promise<RoomRow | null> {
  try {
    const row = await prisma.hubMemberRoom.findUnique({
      where: { slug },
      select: ROOM_SELECT,
    });
    return row ? toRoomRow(row as RoomDbRow) : null;
  } catch {
    return null;
  }
}

export async function getRoomModerators(roomId: string): Promise<RoomModeratorRow[]> {
  try {
    const rows = await prisma.hubRoomModerator.findMany({
      where: { roomId, revokedAt: null },
      orderBy: { createdAt: 'asc' },
      include: { user: { select: { email: true, username: true } } },
    });
    return rows.map((r) => ({
      id: r.id,
      userId: r.userId,
      name: hubDisplayName(r.user),
      email: r.user.email,
      role: r.role,
    }));
  } catch {
    return [];
  }
}

export type RoomPostRow = {
  id: string;
  title: string;
  body: string;
  authorId: string;
  authorName: string;
  createdAt: Date;
  replyCount: number;
};

export type RoomReplyRow = {
  id: string;
  postId: string;
  body: string;
  authorId: string;
  authorName: string;
  createdAt: Date;
};

export async function listRoomPosts(roomId: string): Promise<RoomPostRow[]> {
  try {
    const rows = await prisma.hubRoomPost.findMany({
      where: { roomId },
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        author: { select: { email: true, username: true } },
        _count: { select: { replies: true } },
      },
    });
    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      body: r.body,
      authorId: r.authorId,
      authorName: hubDisplayName(r.author),
      createdAt: r.createdAt,
      replyCount: r._count.replies,
    }));
  } catch {
    return [];
  }
}

export async function listRoomReplies(postId: string): Promise<RoomReplyRow[]> {
  try {
    const rows = await prisma.hubRoomReply.findMany({
      where: { postId },
      orderBy: { createdAt: 'asc' },
      take: 200,
      include: { author: { select: { email: true, username: true } } },
    });
    return rows.map((r) => ({
      id: r.id,
      postId: r.postId,
      body: r.body,
      authorId: r.authorId,
      authorName: hubDisplayName(r.author),
      createdAt: r.createdAt,
    }));
  } catch {
    return [];
  }
}

// ─── Escrita de conversa (sem pontos, sem selo — por construção) ─────

/** Anti-spam simples da casa, espelho dos tetos do fórum, contado nas
 *  tabelas das salas: conta nova (<7 dias) apertada; resto, folgado. */
async function checkRoomWrite(
  user: HubUser,
  kind: 'post' | 'reply',
): Promise<{ ok: boolean }> {
  try {
    const account = await prisma.user.findUnique({
      where: { id: user.id },
      select: { createdAt: true },
    });
    const isNew =
      account != null &&
      Date.now() - account.createdAt.getTime() < 7 * 24 * 60 * 60 * 1000;
    const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const count =
      kind === 'post'
        ? await prisma.hubRoomPost.count({
            where: { authorId: user.id, createdAt: { gte: dayAgo } },
          })
        : await prisma.hubRoomReply.count({
            where: { authorId: user.id, createdAt: { gte: dayAgo } },
          });
    const limit = isNew ? (kind === 'post' ? 3 : 20) : kind === 'post' ? 10 : 200;
    return { ok: count < limit };
  } catch {
    return { ok: false };
  }
}

export async function createRoomPost(
  user: HubUser,
  actor: RoomActor,
  room: RoomRow,
  input: { title: string; body: string },
): Promise<{ ok: boolean; code?: string; postId?: string }> {
  if (!canPostInRoom(actor, room)) return { ok: false, code: 'forbidden' };
  const title = String(input.title ?? '').trim().slice(0, 160);
  const body = String(input.body ?? '').trim().slice(0, 8000);
  if (title.length < 3 || !body) return { ok: false, code: 'invalid' };
  const check = await checkRoomWrite(user, 'post');
  if (!check.ok) return { ok: false, code: 'limit' };
  try {
    const post = await prisma.hubRoomPost.create({
      data: { roomId: room.id, authorId: user.id, title, body },
      select: { id: true },
    });
    await recordRoomEvent(room.id, user.id, 'room_post');
    return { ok: true, postId: post.id };
  } catch {
    return { ok: false, code: 'unavailable' };
  }
}

export async function createRoomReply(
  user: HubUser,
  actor: RoomActor,
  room: RoomRow,
  postId: string,
  bodyRaw: string,
): Promise<{ ok: boolean; code?: string }> {
  if (!canPostInRoom(actor, room)) return { ok: false, code: 'forbidden' };
  const body = String(bodyRaw ?? '').trim().slice(0, 8000);
  if (!body) return { ok: false, code: 'invalid' };
  const check = await checkRoomWrite(user, 'reply');
  if (!check.ok) return { ok: false, code: 'limit' };
  try {
    const post = await prisma.hubRoomPost.findFirst({
      where: { id: postId, roomId: room.id },
      select: { id: true },
    });
    if (!post) return { ok: false, code: 'invalid' };
    await prisma.hubRoomReply.create({
      data: { postId, authorId: user.id, body },
    });
    await recordRoomEvent(room.id, user.id, 'room_reply');
    return { ok: true };
  } catch {
    return { ok: false, code: 'unavailable' };
  }
}

/** Remover conteúdo da sala (dono/co-moderador/casa — matriz §1.4). */
export async function deleteRoomContent(
  actor: RoomActor,
  room: RoomRow,
  target: { postId?: string; replyId?: string },
): Promise<{ ok: boolean }> {
  if (!(actor.isHouse || actor.isRoomOwner || actor.isRoomModerator)) {
    return { ok: false };
  }
  try {
    if (target.postId) {
      await prisma.hubRoomPost.deleteMany({
        where: { id: target.postId, roomId: room.id },
      });
    } else if (target.replyId) {
      await prisma.hubRoomReply.deleteMany({
        where: { id: target.replyId, post: { roomId: room.id } },
      });
    } else {
      return { ok: false };
    }
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

// ─── Denúncia de sala (objecto próprio → fila da casa) ───────────────

export async function flagRoom(
  user: HubUser,
  room: RoomRow,
  input: { postId?: string | null; reason: string },
): Promise<{ ok: boolean; code?: string }> {
  const reason = String(input.reason ?? '').trim().slice(0, 500);
  if (reason.length < 3) return { ok: false, code: 'invalid' };
  try {
    let postId: string | null = null;
    if (input.postId) {
      const post = await prisma.hubRoomPost.findFirst({
        where: { id: input.postId, roomId: room.id },
        select: { id: true },
      });
      if (!post) return { ok: false, code: 'invalid' };
      postId = post.id;
    }
    await prisma.hubRoomFlag.create({
      data: { roomId: room.id, postId, reporterId: user.id, reason },
    });
    await recordRoomEvent(room.id, user.id, 'room_flag');
    return { ok: true };
  } catch {
    return { ok: false, code: 'unavailable' };
  }
}

export type RoomFlagRow = {
  id: string;
  roomId: string;
  roomName: string;
  roomSlug: string;
  isRoomReport: boolean;
  postTitle: string | null;
  reason: string;
  reporterName: string;
  createdAt: Date;
};

/** Denúncias abertas de salas — a fila é da CASA (pacote §1.5). */
export async function getOpenRoomFlags(): Promise<RoomFlagRow[]> {
  try {
    const rows = await prisma.hubRoomFlag.findMany({
      where: { status: 'open' },
      orderBy: { createdAt: 'asc' },
      take: 20,
      include: {
        reporter: { select: { email: true, username: true } },
        room: { select: { name: true, slug: true } },
        post: { select: { title: true } },
      },
    });
    return rows.map((f) => ({
      id: f.id,
      roomId: f.roomId,
      roomName: f.room.name,
      roomSlug: f.room.slug,
      isRoomReport: f.postId == null,
      postTitle: f.post?.title ?? null,
      reason: f.reason,
      reporterName: hubDisplayName(f.reporter),
      createdAt: f.createdAt,
    }));
  } catch {
    return [];
  }
}

export async function resolveRoomFlag(flagId: string, resolverId: string): Promise<boolean> {
  try {
    await prisma.hubRoomFlag.updateMany({
      where: { id: flagId, status: 'open' },
      data: { status: 'resolved', resolvedBy: resolverId, resolvedAt: new Date() },
    });
    return true;
  } catch {
    return false;
  }
}

// ─── Co-moderadores (nomeação do dono da sala) ───────────────────────

export async function appointRoomModerator(
  actor: RoomActor,
  room: RoomRow,
  appointer: HubUser,
  targetEmail: string,
  role: string,
): Promise<{ ok: boolean; code?: string }> {
  if (!(actor.isHouse || actor.isRoomOwner)) return { ok: false, code: 'forbidden' };
  const email = String(targetEmail ?? '').trim().toLowerCase();
  if (!email.includes('@')) return { ok: false, code: 'invalid' };
  try {
    const target = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });
    if (!target) return { ok: false, code: 'no-account' };
    if (target.id === room.ownerId) return { ok: false, code: 'invalid' };
    const safeRole = role === 'comoderator' ? 'comoderator' : 'substitute';
    await prisma.hubRoomModerator.upsert({
      where: { roomId_userId: { roomId: room.id, userId: target.id } },
      create: {
        roomId: room.id,
        userId: target.id,
        role: safeRole,
        appointedBy: appointer.id,
      },
      update: { role: safeRole, appointedBy: appointer.id, revokedAt: null, revokedBy: null },
    });
    return { ok: true };
  } catch {
    return { ok: false, code: 'unavailable' };
  }
}

export async function revokeRoomModerator(
  actor: RoomActor,
  room: RoomRow,
  revoker: HubUser,
  moderatorRowId: string,
): Promise<{ ok: boolean }> {
  if (!(actor.isHouse || actor.isRoomOwner)) return { ok: false };
  try {
    await prisma.hubRoomModerator.updateMany({
      where: { id: moderatorRowId, roomId: room.id, revokedAt: null },
      data: { revokedAt: new Date(), revokedBy: revoker.id },
    });
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

// ─── Poderes da casa (com registo de auditoria, sem excepção) ────────

export async function runHouseRoomAction(
  actor: HubUser,
  actorProfile: HubProfile,
  room: RoomRow,
  action: RoomHouseAction,
  payload?: { newName?: string },
): Promise<{ ok: boolean; code?: string }> {
  const roomActor = await getRoomActor(actor, actorProfile, room);
  if (!canHouseRunAction(roomActor, action, room.status)) {
    return { ok: false, code: 'forbidden' };
  }
  const transition = ROOM_HOUSE_TRANSITIONS[action];
  try {
    const data: {
      name?: string;
      slug?: string;
      status?: string;
      listed?: boolean;
    } = {};
    let meta: Record<string, string> = {};
    if (action === 'rename') {
      const newName = String(payload?.newName ?? '').trim().slice(0, 80);
      if (newName.length < 3) return { ok: false, code: 'invalid' };
      // Renomear para um nome livre: o slug acompanha se estiver livre;
      // se o slug estiver ocupado, a sala mantém o slug (o endereço
      // público não se parte por uma colisão de nome).
      const candidate = roomSlugFromName(newName);
      const clash = await prisma.hubMemberRoom.findUnique({
        where: { slug: candidate },
        select: { id: true },
      });
      data.name = newName;
      meta = { from: room.name, to: newName };
      if (!clash || clash.id === room.id) data.slug = candidate;
    }
    if (transition.to) data.status = transition.to;
    if (typeof transition.listed === 'boolean') data.listed = transition.listed;

    await prisma.hubMemberRoom.update({ where: { id: room.id }, data });
    await prisma.hubRoomHouseAction.create({
      data: {
        roomId: room.id,
        actorId: actor.id,
        actorEmail: actor.email,
        action,
        metaJson: Object.keys(meta).length ? JSON.stringify(meta) : null,
      },
    });
    await recordRoomEvent(room.id, actor.id, 'house_action');
    return { ok: true };
  } catch {
    return { ok: false, code: 'unavailable' };
  }
}

/** Mexer na lista de nomes reservados também é acção da casa registada. */
export async function houseReservedNameChange(
  actor: HubUser,
  actorProfile: HubProfile,
  change: { op: 'add' | 'remove'; value: string; kind?: string; note?: string },
): Promise<{ ok: boolean; code?: string }> {
  if (!actorProfile.isAdmin) return { ok: false, code: 'forbidden' };
  const value = normalizeRoomName(change.value ?? '');
  if (!value) return { ok: false, code: 'invalid' };
  try {
    if (change.op === 'add') {
      const kind = change.kind === 'word' ? 'word' : 'exact';
      await prisma.hubReservedRoomName.upsert({
        where: { value },
        create: {
          value,
          kind,
          note: String(change.note ?? '').slice(0, 200) || null,
          createdBy: actor.email,
          active: true,
        },
        update: { kind, active: true },
      });
    } else {
      await prisma.hubReservedRoomName.updateMany({
        where: { value },
        data: { active: false },
      });
    }
    await prisma.hubRoomHouseAction.create({
      data: {
        roomId: null,
        actorId: actor.id,
        actorEmail: actor.email,
        action: change.op === 'add' ? 'reserved_add' : 'reserved_remove',
        metaJson: JSON.stringify({ value }),
      },
    });
    return { ok: true };
  } catch {
    return { ok: false, code: 'unavailable' };
  }
}

// ─── Eventos e métricas da ponte (A10) ───────────────────────────────

export async function recordRoomEvent(
  roomId: string | null,
  userId: string | null,
  kind: 'room_created' | 'room_post' | 'room_reply' | 'room_flag' | 'house_action',
): Promise<void> {
  try {
    await prisma.hubRoomEvent.create({ data: { roomId, userId, kind } });
  } catch {
    // instrumentação nunca parte a casa
  }
}

export type BridgeMetrics = {
  roomPosts: number;
  roomReplies: number;
  distinctContributors: number;
  contributorsActive7d: number;
  contributorsActive30d: number;
  /** Travessia (proxy): contribuidores da sala que também publicaram
   *  nas salas por aeronave depois da criação da sala. */
  traversalContributors: number;
  /** Produção migrada e validada (proxy): validações activas em posts
   *  de aeronave de contribuidores da sala, posteriores à sala. */
  validatedFromContributors: number;
};

/**
 * Leitura das métricas da ponte a partir da instrumentação do dia 1.
 * São proxies honestos calculados das tabelas existentes; a leitura
 * oficial da primeira semana é do 00/11 (critério A10).
 */
export async function getBridgeMetrics(room: RoomRow): Promise<BridgeMetrics | null> {
  try {
    const since7 = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const since30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const [postCount, replyCount, postAuthors, replyAuthors] = await Promise.all([
      prisma.hubRoomPost.count({ where: { roomId: room.id } }),
      prisma.hubRoomReply.count({ where: { post: { roomId: room.id } } }),
      prisma.hubRoomPost.findMany({
        where: { roomId: room.id },
        select: { authorId: true, createdAt: true },
      }),
      prisma.hubRoomReply.findMany({
        where: { post: { roomId: room.id } },
        select: { authorId: true, createdAt: true },
      }),
    ]);
    const activity = [
      ...postAuthors.map((r) => ({ userId: r.authorId, at: r.createdAt })),
      ...replyAuthors.map((r) => ({ userId: r.authorId, at: r.createdAt })),
    ];
    const distinct = new Set(activity.map((a) => a.userId));
    const active7 = new Set(activity.filter((a) => a.at >= since7).map((a) => a.userId));
    const active30 = new Set(activity.filter((a) => a.at >= since30).map((a) => a.userId));

    let traversal = 0;
    let validated = 0;
    if (distinct.size > 0) {
      const ids = [...distinct];
      const [aircraftPosts, validations] = await Promise.all([
        prisma.hubPost.findMany({
          where: { authorId: { in: ids }, createdAt: { gte: room.createdAt } },
          select: { authorId: true },
        }),
        prisma.hubValidation.findMany({
          where: {
            annulledAt: null,
            createdAt: { gte: room.createdAt },
            post: { authorId: { in: ids } },
          },
          select: { id: true },
        }),
      ]);
      traversal = new Set(aircraftPosts.map((p) => p.authorId)).size;
      validated = validations.length;
    }

    return {
      roomPosts: postCount,
      roomReplies: replyCount,
      distinctContributors: distinct.size,
      contributorsActive7d: active7.size,
      contributorsActive30d: active30.size,
      traversalContributors: traversal,
      validatedFromContributors: validated,
    };
  } catch {
    return null;
  }
}
