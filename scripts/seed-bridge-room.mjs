#!/usr/bin/env node
/**
 * Seed da Etapa B, Fase 1 (correr UMA vez, na janela do deploy,
 * DEPOIS do SQL etapa-b-salas-fase1-prod.sql):
 *
 *   node scripts/seed-bridge-room.mjs \
 *     --owner-email <email da conta do proprietário> \
 *     --substitutes <email1>,<email2>
 *
 * O que faz (idempotente):
 *  1. Regista a lista inicial de nomes reservados (espelho de
 *     RESERVED_ROOM_NAME_SEED em src/lib/rooms/core.ts) — a lista
 *     passa a viver na base e a casa edita-a no painel, sem deploy.
 *  2. Cria a sala-ponte "AME - Canadá" sob a carta do pacote §3,
 *     com dono = a conta do --owner-email (o proprietário).
 *  3. Nomeia os substitutos (--substitutes) que JÁ tenham conta;
 *     os que não tiverem são reportados como pendentes (nomeiam-se
 *     depois, no painel da sala, quando tiverem conta).
 *
 * Nenhum email é inventado: sem --owner-email (nem ADMIN_EMAILS no
 * ambiente) o script pára com instruções.
 */
import { PrismaClient } from '@prisma/client';
import { randomUUID } from 'node:crypto';

const prisma = new PrismaClient();

// Espelho de src/lib/rooms/core.ts (manter em sincronia).
const RESERVED_SEED = [
  { value: 'ame canada', kind: 'phrase', note: 'Nome da sala-ponte e do grupo de origem.' },
  { value: 'hangar 101', kind: 'phrase', note: 'Marca da casa.' },
  { value: 'hub one', kind: 'phrase', note: 'Nome da comunidade da casa.' },
  { value: 'ame one', kind: 'phrase', note: 'Produto da casa.' },
  { value: 'faa one', kind: 'phrase', note: 'Produto da casa.' },
  { value: 'anac one', kind: 'phrase', note: 'Produto da casa.' },
  { value: 'fam one', kind: 'phrase', note: 'Produto da casa.' },
  { value: 'transport canada', kind: 'phrase', note: 'Regulador — nome completo.' },
  { value: 'faa', kind: 'word', note: 'Regulador.' },
  { value: 'anac', kind: 'word', note: 'Regulador.' },
  { value: 'easa', kind: 'word', note: 'Regulador.' },
  { value: 'airbus', kind: 'word', note: 'Fabricante.' },
  { value: 'boeing', kind: 'word', note: 'Fabricante.' },
  { value: 'a220', kind: 'word', note: 'Família de aeronave.' },
  { value: 'a320', kind: 'word', note: 'Família de aeronave.' },
  { value: 'a330', kind: 'word', note: 'Família de aeronave.' },
  { value: 'a350', kind: 'word', note: 'Família de aeronave.' },
  { value: 'b727', kind: 'word', note: 'Família de aeronave.' },
  { value: 'b767', kind: 'word', note: 'Família de aeronave.' },
  { value: 'oficial', kind: 'word', note: 'Implica oficialidade.' },
  { value: 'official', kind: 'word', note: 'Implica oficialidade.' },
  { value: 'certificado', kind: 'word', note: 'Implica certificação.' },
  { value: 'certified', kind: 'word', note: 'Implica certificação.' },
];

const BRIDGE = {
  name: 'AME - Canadá',
  slug: 'ame-canada',
  language: 'pt',
  scope:
    'Licenciamento AME no Canadá e vida de hangar — o âmbito declarado da comunidade de origem, agora com casa própria dentro do Hangar 101.',
};

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? (process.argv[i + 1] ?? null) : null;
}

async function findUserByEmail(email) {
  return prisma.user.findFirst({
    where: { email: { equals: email, mode: 'insensitive' } },
    select: { id: true, email: true },
  });
}

async function main() {
  const ownerEmail =
    arg('owner-email') ||
    (process.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim()).filter(Boolean)[0] ||
    null;
  if (!ownerEmail) {
    console.error(
      'Falta --owner-email <email da conta do proprietário> (ou ADMIN_EMAILS no ambiente). Nada foi escrito.',
    );
    process.exit(1);
  }
  const substituteEmails = (arg('substitutes') || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  // 1) Nomes reservados
  let reservedCreated = 0;
  for (const entry of RESERVED_SEED) {
    const existing = await prisma.hubReservedRoomName.findUnique({ where: { value: entry.value } });
    if (!existing) {
      await prisma.hubReservedRoomName.create({
        data: { id: randomUUID(), ...entry, createdBy: 'seed' },
      });
      reservedCreated += 1;
    }
  }
  console.log(`Nomes reservados: ${reservedCreated} criados (${RESERVED_SEED.length} na lista).`);

  // 2) Dono
  const owner = await findUserByEmail(ownerEmail);
  if (!owner) {
    console.error(
      `A conta do proprietário (${ownerEmail}) não existe nesta base — a sala-ponte NÃO foi criada. ` +
        'Cria a conta primeiro (registo normal no site) e corre outra vez.',
    );
    process.exit(1);
  }

  // 3) Sala-ponte
  let room = await prisma.hubMemberRoom.findUnique({ where: { slug: BRIDGE.slug } });
  if (!room) {
    room = await prisma.hubMemberRoom.create({
      data: {
        id: randomUUID(),
        name: BRIDGE.name,
        slug: BRIDGE.slug,
        description: BRIDGE.scope,
        language: BRIDGE.language,
        visibility: 'public',
        listed: true,
        status: 'active',
        isBridge: true,
        ownerId: owner.id,
      },
    });
    await prisma.hubRoomEvent.create({
      data: { id: randomUUID(), roomId: room.id, kind: 'room_created', userId: owner.id },
    });
    console.log(`Sala-ponte criada: "${room.name}" (/app/hub-one/rooms/${room.slug}), dono ${owner.email}.`);
  } else {
    console.log(`Sala-ponte já existe: "${room.name}" (id ${room.id}).`);
  }

  // 4) Substitutos
  const pending = [];
  for (const email of substituteEmails) {
    const user = await findUserByEmail(email);
    if (!user) {
      pending.push(email);
      continue;
    }
    await prisma.hubRoomModerator.upsert({
      where: { roomId_userId: { roomId: room.id, userId: user.id } },
      create: {
        id: randomUUID(),
        roomId: room.id,
        userId: user.id,
        role: 'substitute',
        appointedBy: owner.id,
      },
      update: { role: 'substitute', revokedAt: null, revokedBy: null },
    });
    console.log(`Substituto nomeado: ${user.email}.`);
  }
  if (pending.length) {
    console.log(
      `PENDENTES (sem conta nesta base — nomear no painel da sala quando tiverem conta): ${pending.join(', ')}`,
    );
  }
  console.log('Seed concluído.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
