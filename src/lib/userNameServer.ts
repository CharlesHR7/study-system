import 'server-only';

import { prisma } from '@/lib/prisma';

// src/lib/userNameServer.ts
//
// Nome legal completo do aluno (User.fullName) — Fase 1 do
// enquadramento FAA (16/dez/2026). A coluna é criada por
// ~/workspace/hangar101/faa-fase1-prod.sql; até lá (e se a BD
// falhar), o acesso é RAW SQL fail-soft como o resto da camada de
// prova: leitura volta null, escrita volta false, e o certificado
// cai pro username com aviso — nunca se inventa um nome.

export async function getUserFullName(userId: string): Promise<string | null> {
  try {
    const rows = await prisma.$queryRaw<{ fullName: string | null }[]>`
      SELECT "fullName" FROM "User" WHERE "id" = ${userId} LIMIT 1
    `;
    const name = rows[0]?.fullName?.trim();
    return name ? name : null;
  } catch {
    return null; // coluna ainda não existe / DB indisponível
  }
}

export async function setUserFullName(userId: string, fullName: string | null): Promise<boolean> {
  const clean = (fullName ?? '').trim().slice(0, 120) || null;
  try {
    await prisma.$executeRaw`
      UPDATE "User" SET "fullName" = ${clean} WHERE "id" = ${userId}
    `;
    return true;
  } catch {
    return false; // coluna ainda não existe — a UI avisa que não gravou
  }
}
