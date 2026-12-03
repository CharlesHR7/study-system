import 'server-only';

import { prisma } from '@/lib/prisma';
import {
  HUB_AIRCRAFT_SEEDS,
  hubAircraftShortLabel,
  type HubAircraft as SeedAircraft,
} from '@/lib/hub/constants';

// Lista de aeronaves do Hub One a partir do BANCO (tabela HubAircraft),
// com FALLBACK seguro pras sementes de código: se a tabela ainda não
// existe (ex.: SQL de produção pendente) ou o banco falha, o Hub segue
// no ar com os 6 espaços originais.

export type HubAircraftSpace = {
  slug: string;
  name: string;
  shortLabel: string;
  manufacturer: string | null;
  note: string | null;
  official: boolean;
  active: boolean;
  createdById: string | null;
};

function seedSpaces(): HubAircraftSpace[] {
  return HUB_AIRCRAFT_SEEDS.map((s) => ({
    slug: s.slug,
    name: s.name,
    shortLabel: s.shortLabel,
    manufacturer: s.manufacturer,
    note: null,
    official: true,
    active: true,
    createdById: null,
  }));
}

export async function getHubAircraftList(): Promise<HubAircraftSpace[]> {
  try {
    const rows = await prisma.hubAircraft.findMany({
      where: { active: true },
      orderBy: [{ official: 'desc' }, { name: 'asc' }],
    });
    if (rows.length === 0) return seedSpaces();
    return rows.map((r) => ({
      slug: r.slug,
      name: r.name,
      shortLabel: r.shortLabel,
      manufacturer: r.manufacturer,
      note: r.note,
      official: r.official,
      active: r.active,
      createdById: r.createdById,
    }));
  } catch {
    return seedSpaces();
  }
}

export async function getHubAircraftBySlug(
  slug: string,
): Promise<HubAircraftSpace | null> {
  const list = await getHubAircraftList();
  return list.find((a) => a.slug === slug) ?? null;
}

/** Mapa slug → nome, pra exibir o nome de qualquer espaço (ou o slug). */
export async function getHubAircraftNames(): Promise<Record<string, string>> {
  const list = await getHubAircraftList();
  const map: Record<string, string> = {};
  for (const a of list) map[a.slug] = a.name;
  return map;
}

/**
 * Mapa slug → rótulo curto pros pins de especialista. Começa do mapa
 * síncrono conhecido (que também serve aos cursos FAM) e sobrescreve com
 * o que está no banco — espaços da comunidade incluídos.
 */
export async function getHubAircraftLabels(): Promise<Record<string, string>> {
  const map: Record<string, string> = {};
  for (const s of HUB_AIRCRAFT_SEEDS) map[s.slug] = s.shortLabel;
  const list = await getHubAircraftList();
  for (const a of list) map[a.slug] = a.shortLabel;
  return map;
}

export function hubShortLabelFromMap(
  labels: Record<string, string>,
  slug: string,
): string {
  return labels[slug] ?? hubAircraftShortLabel(slug);
}

/** Compat: tipo usado pelas páginas que liam a constante. */
export type { SeedAircraft };

/**
 * Fusão de espaços (moderador): todos os posts da origem passam pro
 * destino e a origem é desativada. Posts/níveis/pins seguem o slug —
 * nada se perde.
 */
export async function mergeHubAircraftSpaces(
  sourceSlug: string,
  targetSlug: string,
): Promise<void> {
  await prisma.$transaction(async (tx) => {
    await tx.hubPost.updateMany({
      where: { aircraft: sourceSlug },
      data: { aircraft: targetSlug },
    });
    await tx.hubAircraft.update({
      where: { slug: sourceSlug },
      data: { active: false },
    });
  });
}
