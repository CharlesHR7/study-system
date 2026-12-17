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

// ── Detalhes do perfil que alimentam o certificado ────────────────
// Extensão da Fase 1 (decisão do proprietário, 16/dez/2026 21:13
// CST): país, tipo e número de licença e empregador — todos
// OPCIONAIS e declarados pelo próprio aluno, sem verificação da
// casa. Vivem só no perfil dele e (a licença) no certificado dele;
// nada é exibido publicamente. Mesmo regime do fullName: colunas
// criadas por faa-fase1-prod.sql, acesso RAW SQL fail-soft — sem as
// colunas, a leitura volta tudo null e a escrita volta false.

export type UserProfileDetails = {
  country: string | null;
  licenceType: string | null;
  licenceNumber: string | null;
  employer: string | null;
};

export const EMPTY_PROFILE_DETAILS: UserProfileDetails = {
  country: null,
  licenceType: null,
  licenceNumber: null,
  employer: null,
};

const cleanField = (v: unknown, max: number): string | null => {
  if (v === null || v === undefined) return null;
  const s = String(v).trim().slice(0, max);
  return s ? s : null;
};

export function sanitizeProfileDetails(input: Partial<UserProfileDetails>): UserProfileDetails {
  return {
    country: cleanField(input.country, 80),
    licenceType: cleanField(input.licenceType, 40),
    licenceNumber: cleanField(input.licenceNumber, 60),
    employer: cleanField(input.employer, 120),
  };
}

export async function getUserProfileDetails(userId: string): Promise<UserProfileDetails> {
  try {
    const rows = await prisma.$queryRaw<UserProfileDetails[]>`
      SELECT "country", "licenceType", "licenceNumber", "employer"
      FROM "User" WHERE "id" = ${userId} LIMIT 1
    `;
    if (!rows[0]) return EMPTY_PROFILE_DETAILS;
    return sanitizeProfileDetails(rows[0]);
  } catch {
    return EMPTY_PROFILE_DETAILS; // colunas ainda não existem / DB indisponível
  }
}

export async function setUserProfileDetails(
  userId: string,
  details: UserProfileDetails,
): Promise<boolean> {
  const d = sanitizeProfileDetails(details);
  try {
    await prisma.$executeRaw`
      UPDATE "User" SET "country" = ${d.country}, "licenceType" = ${d.licenceType},
        "licenceNumber" = ${d.licenceNumber}, "employer" = ${d.employer}
      WHERE "id" = ${userId}
    `;
    return true;
  } catch {
    return false; // colunas ainda não existem — a UI avisa que não gravou
  }
}
