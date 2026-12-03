import { Prisma } from '@prisma/client';

import { prisma } from '@/lib/prisma';

// =====================================================================
// Marca "(editado)" — coluna `editedAt` em ForumTopic / ForumReply /
// HubPost / HubReply, acedida por SQL cru e SEMPRE fail-soft.
//
// Porquê fora do schema Prisma: o build corre `prisma generate` e um
// campo novo no modelo entraria nos selects por omissão de TODAS as
// leituras — o fórum e o Hub partiam em produção até o dono correr o
// SQL (~/workspace/hangar101/edit-content-prod.sql). Com SQL cru
// tolerante a falha: antes do SQL, editar funciona e a marca apenas
// não aparece; depois do SQL, a marca aparece. Nunca parte nada.
// =====================================================================

export type EditableTable = 'ForumTopic' | 'ForumReply' | 'HubPost' | 'HubReply';

const TABLES: readonly EditableTable[] = ['ForumTopic', 'ForumReply', 'HubPost', 'HubReply'];

function tableSql(table: EditableTable) {
  if (!TABLES.includes(table)) throw new Error(`Bad table ${table}`);
  return Prisma.raw(`"${table}"`);
}

/** Instantes da última edição de um conjunto de linhas (mapa id → data). */
export async function getEditedAtMap(
  table: EditableTable,
  ids: string[],
): Promise<Map<string, Date>> {
  const out = new Map<string, Date>();
  const unique = [...new Set(ids)].filter(Boolean);
  if (unique.length === 0) return out;
  try {
    const rows = await prisma.$queryRaw<{ id: string; editedAt: Date | null }[]>(
      Prisma.sql`SELECT "id", "editedAt" FROM ${tableSql(table)} WHERE "id" IN (${Prisma.join(unique)})`,
    );
    for (const r of rows) {
      if (r.editedAt) out.set(r.id, new Date(r.editedAt));
    }
  } catch {
    /* coluna editedAt ainda não existe em produção — sem marca */
  }
  return out;
}

/** Regista a edição de agora. Silencioso se a coluna ainda não existir. */
export async function markEdited(table: EditableTable, id: string): Promise<void> {
  try {
    await prisma.$executeRaw(
      Prisma.sql`UPDATE ${tableSql(table)} SET "editedAt" = NOW() WHERE "id" = ${id}`,
    );
  } catch {
    /* coluna editedAt ainda não existe em produção — a edição vale na mesma */
  }
}
