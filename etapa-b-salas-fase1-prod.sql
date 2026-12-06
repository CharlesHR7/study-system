-- ═══════════════════════════════════════════════════════════════════
-- Etapa B — Salas de membros, Fase 1 (Hub One, área 3) + guarda-chuva
-- Tabelas novas das salas da comunidade. Idempotente: pode correr
-- mais de uma vez sem erro nem duplicação.
--
-- COMO USAR (dono, na janela do deploy — NUNCA antes da aprovação
-- dos textos de /terms e /instructions):
--   Neon → projecto hangar101-db → SQL Editor → colar TUDO → Run.
-- Depois: correr o seed da sala-ponte
--   node scripts/seed-bridge-room.mjs --owner-email <email do dono>
--     --substitutes <email1>,<email2>
-- e só então fazer deploy do código da branch etapa-b-salas-fase1.
--
-- Duas vias, sempre (regra da casa): nada nestas tabelas escreve em
-- "HubPointsLedger" nem em "HubValidation" — salas de membros não
-- dão pontos nem selo VALIDATED, por construção.
-- ═══════════════════════════════════════════════════════════════════

-- ── Salas ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "HubMemberRoom" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "language" TEXT NOT NULL,
    "visibility" TEXT NOT NULL DEFAULT 'public',
    "listed" BOOLEAN NOT NULL DEFAULT true,
    "status" TEXT NOT NULL DEFAULT 'active',
    "isBridge" BOOLEAN NOT NULL DEFAULT false,
    "ownerId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HubMemberRoom_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "HubMemberRoom_slug_key" ON "HubMemberRoom"("slug");
CREATE INDEX IF NOT EXISTS "HubMemberRoom_status_idx" ON "HubMemberRoom"("status");
CREATE INDEX IF NOT EXISTS "HubMemberRoom_ownerId_idx" ON "HubMemberRoom"("ownerId");

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubMemberRoom_ownerId_fkey') THEN
        ALTER TABLE "HubMemberRoom"
            ADD CONSTRAINT "HubMemberRoom_ownerId_fkey"
            FOREIGN KEY ("ownerId") REFERENCES "User"("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;
    END IF;
END $$;

-- ── Co-moderadores nomeados ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "HubRoomModerator" (
    "id" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'comoderator',
    "appointedBy" TEXT NOT NULL,
    "appointedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "revokedAt" TIMESTAMP(3),
    "revokedBy" TEXT,

    CONSTRAINT "HubRoomModerator_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "HubRoomModerator_roomId_userId_key" ON "HubRoomModerator"("roomId", "userId");
CREATE INDEX IF NOT EXISTS "HubRoomModerator_roomId_idx" ON "HubRoomModerator"("roomId");
CREATE INDEX IF NOT EXISTS "HubRoomModerator_userId_idx" ON "HubRoomModerator"("userId");

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomModerator_roomId_fkey') THEN
        ALTER TABLE "HubRoomModerator"
            ADD CONSTRAINT "HubRoomModerator_roomId_fkey"
            FOREIGN KEY ("roomId") REFERENCES "HubMemberRoom"("id")
            ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomModerator_userId_fkey') THEN
        ALTER TABLE "HubRoomModerator"
            ADD CONSTRAINT "HubRoomModerator_userId_fkey"
            FOREIGN KEY ("userId") REFERENCES "User"("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;
    END IF;
END $$;

-- ── Conversa da sala (tópicos + respostas) ─────────────────────────
CREATE TABLE IF NOT EXISTS "HubRoomPost" (
    "id" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HubRoomPost_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "HubRoomPost_roomId_idx" ON "HubRoomPost"("roomId");
CREATE INDEX IF NOT EXISTS "HubRoomPost_authorId_idx" ON "HubRoomPost"("authorId");

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomPost_roomId_fkey') THEN
        ALTER TABLE "HubRoomPost"
            ADD CONSTRAINT "HubRoomPost_roomId_fkey"
            FOREIGN KEY ("roomId") REFERENCES "HubMemberRoom"("id")
            ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomPost_authorId_fkey') THEN
        ALTER TABLE "HubRoomPost"
            ADD CONSTRAINT "HubRoomPost_authorId_fkey"
            FOREIGN KEY ("authorId") REFERENCES "User"("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;
    END IF;
END $$;

CREATE TABLE IF NOT EXISTS "HubRoomReply" (
    "id" TEXT NOT NULL,
    "postId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HubRoomReply_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "HubRoomReply_postId_idx" ON "HubRoomReply"("postId");
CREATE INDEX IF NOT EXISTS "HubRoomReply_authorId_idx" ON "HubRoomReply"("authorId");

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomReply_postId_fkey') THEN
        ALTER TABLE "HubRoomReply"
            ADD CONSTRAINT "HubRoomReply_postId_fkey"
            FOREIGN KEY ("postId") REFERENCES "HubRoomPost"("id")
            ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomReply_authorId_fkey') THEN
        ALTER TABLE "HubRoomReply"
            ADD CONSTRAINT "HubRoomReply_authorId_fkey"
            FOREIGN KEY ("authorId") REFERENCES "User"("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;
    END IF;
END $$;

-- ── Denúncias de sala (objecto próprio: HubModerationFlag.postId é
--    FK obrigatória para HubPost — não consegue apontar para salas) ─
CREATE TABLE IF NOT EXISTS "HubRoomFlag" (
    "id" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "postId" TEXT,
    "reporterId" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'open',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolvedAt" TIMESTAMP(3),
    "resolvedBy" TEXT,

    CONSTRAINT "HubRoomFlag_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "HubRoomFlag_roomId_idx" ON "HubRoomFlag"("roomId");
CREATE INDEX IF NOT EXISTS "HubRoomFlag_postId_idx" ON "HubRoomFlag"("postId");
CREATE INDEX IF NOT EXISTS "HubRoomFlag_reporterId_idx" ON "HubRoomFlag"("reporterId");
CREATE INDEX IF NOT EXISTS "HubRoomFlag_status_idx" ON "HubRoomFlag"("status");

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomFlag_roomId_fkey') THEN
        ALTER TABLE "HubRoomFlag"
            ADD CONSTRAINT "HubRoomFlag_roomId_fkey"
            FOREIGN KEY ("roomId") REFERENCES "HubMemberRoom"("id")
            ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomFlag_postId_fkey') THEN
        ALTER TABLE "HubRoomFlag"
            ADD CONSTRAINT "HubRoomFlag_postId_fkey"
            FOREIGN KEY ("postId") REFERENCES "HubRoomPost"("id")
            ON DELETE SET NULL ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomFlag_reporterId_fkey') THEN
        ALTER TABLE "HubRoomFlag"
            ADD CONSTRAINT "HubRoomFlag_reporterId_fkey"
            FOREIGN KEY ("reporterId") REFERENCES "User"("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;
    END IF;
END $$;

-- ── Nomes reservados (a casa edita sem deploy) ─────────────────────
CREATE TABLE IF NOT EXISTS "HubReservedRoomName" (
    "id" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'exact',
    "note" TEXT,
    "createdBy" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HubReservedRoomName_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "HubReservedRoomName_value_key" ON "HubReservedRoomName"("value");

-- ── Registo de auditoria dos poderes da casa sobre salas
--    (AuditEvent.logbookId é FK obrigatória — não serve aqui) ──────
CREATE TABLE IF NOT EXISTS "HubRoomHouseAction" (
    "id" TEXT NOT NULL,
    "roomId" TEXT,
    "actorId" TEXT NOT NULL,
    "actorEmail" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "metaJson" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HubRoomHouseAction_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "HubRoomHouseAction_roomId_idx" ON "HubRoomHouseAction"("roomId");
CREATE INDEX IF NOT EXISTS "HubRoomHouseAction_createdAt_idx" ON "HubRoomHouseAction"("createdAt");

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomHouseAction_roomId_fkey') THEN
        ALTER TABLE "HubRoomHouseAction"
            ADD CONSTRAINT "HubRoomHouseAction_roomId_fkey"
            FOREIGN KEY ("roomId") REFERENCES "HubMemberRoom"("id")
            ON DELETE SET NULL ON UPDATE CASCADE;
    END IF;
END $$;

-- ── Instrumentação da ponte (conversão/activação/retenção/travessia)
CREATE TABLE IF NOT EXISTS "HubRoomEvent" (
    "id" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "userId" TEXT,
    "metaJson" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HubRoomEvent_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "HubRoomEvent_roomId_idx" ON "HubRoomEvent"("roomId");
CREATE INDEX IF NOT EXISTS "HubRoomEvent_kind_idx" ON "HubRoomEvent"("kind");
CREATE INDEX IF NOT EXISTS "HubRoomEvent_createdAt_idx" ON "HubRoomEvent"("createdAt");

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomEvent_roomId_fkey') THEN
        ALTER TABLE "HubRoomEvent"
            ADD CONSTRAINT "HubRoomEvent_roomId_fkey"
            FOREIGN KEY ("roomId") REFERENCES "HubMemberRoom"("id")
            ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'HubRoomEvent_userId_fkey') THEN
        ALTER TABLE "HubRoomEvent"
            ADD CONSTRAINT "HubRoomEvent_userId_fkey"
            FOREIGN KEY ("userId") REFERENCES "User"("id")
            ON DELETE SET NULL ON UPDATE CASCADE;
    END IF;
END $$;
