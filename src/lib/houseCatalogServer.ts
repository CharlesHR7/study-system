import 'server-only';

import type { SessionUser } from './serverAuth';
import { getUserSpaces, type SpaceSubject } from './spacesServer';
import { getExamSpace } from './examSpaceServer';
import type { SpaceDef } from './spaces';
import { HOUSES, houseEntries, type HouseEntry, type HouseFamily, type HouseInfo } from './houseCatalog';

// src/lib/houseCatalogServer.ts
//
// ESTADOS do catálogo das casas (hierarquia do dono, 21/dez/2026):
// cada entrada da casa recebe o estado REAL da read-model canónica
// (lib/spacesServer) — liberado (com progresso quando existe),
// expirado ou bloqueado. Nada é escondido por não ser do aluno: o
// catálogo é o da casa inteira; o estado é por cartão. As provas FAA
// usam a def sintética de lib/examSpaceServer, como as páginas das
// provas. Cursos founding-free (Alternative F) apresentam-se como
// livres — nunca como bloqueados à venda.
//
// FONTE ÚNICA de entitlements (Adenda 2 do QA, 21/dez/2026): os
// estados vêm de getUserSpaces/getExamSpace, que resolvem por
// getUserAccess (serverAuth) — EXACTAMENTE a resolução que as
// páginas de espaço/módulo aplicam (canAccessModule sobre a mesma
// UserAccess). Nenhuma segunda fonte pode nascer aqui. E a régua de
// apresentação do estado 'available' (sem passe, sem actividade):
// apresenta-se "Não adquirido" e o cartão abre a casa da licença
// (navegável; o estudo pede passe e a porta de Unlock vive na
// página do módulo) — nunca "bloqueado" com cadeado, que era a
// queixa do dono na própria conta.

export type HouseEntryState = 'active' | 'expired' | 'available' | 'free';

export interface HouseEntryWithState extends HouseEntry {
  state: HouseEntryState;
  subject: SpaceSubject | null;
  validUntil: string | null;
  progressTracked: boolean;
}

const FAA_EXAM_DEFS: Record<string, SpaceDef> = {
  'faa-general': { id: 'faa-general', family: 'faa', name: 'FAA — General (AMG)', meta: 'FAA · Mechanic General written exam', productKeys: ['faa-general'], home: '/app/faa-general', progressWorlds: ['faa-general'], modulePrefix: null, sharedBaseId: null, emblem: '/emblems/faa.png' },
  'faa-airframe': { id: 'faa-airframe', family: 'faa', name: 'FAA — Airframe (AMA)', meta: 'FAA · Mechanic Airframe written exam', productKeys: ['faa-airframe'], home: '/app/faa-airframe', progressWorlds: ['faa-airframe'], modulePrefix: null, sharedBaseId: null, emblem: '/emblems/faa.png' },
  'faa-powerplant': { id: 'faa-powerplant', family: 'faa', name: 'FAA — Powerplant (AMP)', meta: 'FAA · Mechanic Powerplant written exam', productKeys: ['faa-powerplant'], home: '/app/faa-powerplant', progressWorlds: ['faa-powerplant'], modulePrefix: null, sharedBaseId: null, emblem: '/emblems/faa.png' },
};

export async function getHouseEntries(user: SessionUser, family: HouseFamily): Promise<HouseEntryWithState[]> {
  const entries = houseEntries(family);
  const model = await getUserSpaces(user);
  const byDef = new Map(model.spaces.map((s) => [s.def.id, s] as const));

  const out: HouseEntryWithState[] = [];
  for (const entry of entries) {
    if (family === 'faa') {
      const space = await getExamSpace(user, FAA_EXAM_DEFS[entry.id]);
      out.push({ ...entry, state: space.state, subject: space.subject, validUntil: space.validUntil, progressTracked: space.progressTracked });
      continue;
    }
    const space = byDef.get(entry.id);
    if (!space) {
      out.push({ ...entry, state: entry.freeAccess ? 'free' : 'available', subject: null, validUntil: null, progressTracked: true });
      continue;
    }
    out.push({
      ...entry,
      state: entry.freeAccess && space.state === 'available' ? 'free' : space.state,
      subject: space.subject,
      validUntil: space.validUntil,
      progressTracked: space.progressTracked,
    });
  }
  return out;
}

export interface HouseOverview extends HouseInfo {
  /** Quantas entradas da casa estão liberadas para este aluno. */
  unlocked: number;
}

/** Cartões das casas para a Student Home: contagens estáticas reais + liberadas deste aluno. */
export async function getHousesOverview(user: SessionUser): Promise<HouseOverview[]> {
  const model = await getUserSpaces(user);
  const activeByFamily = new Map<string, number>();
  for (const s of model.active) activeByFamily.set(s.def.family, (activeByFamily.get(s.def.family) ?? 0) + 1);
  // A FAA conta por prova: o espaço agregado faa-ap activo com qualquer
  // prova iniciada/paga não diz quais — usa os estados por prova.
  let faaUnlocked = 0;
  for (const entry of houseEntries('faa')) {
    const space = await getExamSpace(user, FAA_EXAM_DEFS[entry.id]);
    if (space.state === 'active') faaUnlocked += 1;
  }
  return HOUSES.map((h) => ({
    ...h,
    unlocked: h.family === 'faa' ? faaUnlocked : (activeByFamily.get(h.family) ?? 0),
  }));
}
