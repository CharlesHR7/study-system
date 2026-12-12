// src/lib/moduleFlags.ts
import type {
  LicenseId,
  ModuleIdByLicense,
  MModuleId,
  EModuleId,
  SModuleId,
  BalloonsModuleId,
  RegsModuleId,
  FaaGeneralModuleId,
  FaaAirframeModuleId,
  FaaPowerplantModuleId,
  AnacBasicoModuleId,
  AnacCelModuleId,
  AnacGmpModuleId,
  AnacAviModuleId,
  EasaAModuleId,
  EasaB1ModuleId,
  EasaB2ModuleId,
  EasaB3ModuleId,
} from '@/lib/routes';

export type ModuleStatus = 'active' | 'coming_soon' | 'maintenance';
export type Flag = { status: ModuleStatus; message?: string };

const DEFAULT_FLAG: Flag = {
  status: 'coming_soon',
  message: 'Coming soon.',
} as const;

export const licenseFlags: Record<LicenseId, Flag> = {
  m: { status: 'active' },
  e: { status: 'active' },
  s: { status: 'active' },
  balloons: { status: 'active' },
  regs: { status: 'active' },
  // FAA One — LIVE (lançado 30/nov/2026, decisão do Charles: liberar já,
  // sem esperar o tráfego do AME). As três provas escritas ativas.
  'faa-general': { status: 'active' },
  'faa-airframe': { status: 'active' },
  'faa-powerplant': { status: 'active' },
  // ANAC One — LIVE (lançado 30/nov/2026, depois do FAA One, na ordem
  // do Charles). Os quatro módulos do MMA ativos.
  'anac-basico': { status: 'active' },
  'anac-cel': { status: 'active' },
  'anac-gmp': { status: 'active' },
  'anac-avi': { status: 'active' },
  // EASA One — ESTRUTURA (12/dez/2026): as licenças existem e as homes
  // abrem; TODOS os módulos ficam coming_soon até o banco de cada um
  // passar o pipeline de qualidade (lançamento 10/fev/2027).
  'easa-a': { status: 'active' },
  'easa-b1': { status: 'active' },
  'easa-b2': { status: 'active' },
  'easa-b3': { status: 'active' },
};

export const moduleFlags: {
  m: Record<MModuleId, Flag>;
  e: Record<EModuleId, Flag>;
  s: Record<SModuleId, Flag>;
  balloons: Record<BalloonsModuleId, Flag>;
  regs: Record<RegsModuleId, Flag>;
  'faa-general': Record<FaaGeneralModuleId, Flag>;
  'faa-airframe': Record<FaaAirframeModuleId, Flag>;
  'faa-powerplant': Record<FaaPowerplantModuleId, Flag>;
  'anac-basico': Record<AnacBasicoModuleId, Flag>;
  'anac-cel': Record<AnacCelModuleId, Flag>;
  'anac-gmp': Record<AnacGmpModuleId, Flag>;
  'anac-avi': Record<AnacAviModuleId, Flag>;
  'easa-a': Record<EasaAModuleId, Flag>;
  'easa-b1': Record<EasaB1ModuleId, Flag>;
  'easa-b2': Record<EasaB2ModuleId, Flag>;
  'easa-b3': Record<EasaB3ModuleId, Flag>;
} = {
  m: {
    hub: { status: 'active' },
    'standard-practices': { status: 'active' },
    airframe: { status: 'active' },
    powerplant: { status: 'active' },
    logbook: { status: 'active' },
  },

  e: {
    hub: { status: 'active' },
    'standard-practices': { status: 'active' },
    'rating-avionics': { status: 'active' },
    logbook: { status: 'active' },
  },

  s: {
    hub: { status: 'active' },
    'standard-practices': { status: 'active' },
    'rating-structures': { status: 'active' },
    logbook: { status: 'active' },
  },

  balloons: {
    hub: { status: 'active' },
    bregs: { status: 'active' },
    logbook: { status: 'active' },
  },

  // ✅ REGS: /app/regs é o "core" global (deck combinado)
  regs: {
    core: { status: 'active' },
    cars: { status: 'active' },
    standards: { status: 'active' },
  },

  // FAA One — LIVE (30/nov/2026): um deck por prova escrita.
  'faa-general': {
    general: { status: 'active' },
  },
  'faa-airframe': {
    airframe: { status: 'active' },
  },
  'faa-powerplant': {
    powerplant: { status: 'active' },
  },

  // ANAC One — LIVE (30/nov/2026): um deck por módulo do MMA.
  'anac-basico': {
    basico: { status: 'active' },
  },
  'anac-cel': {
    cel: { status: 'active' },
  },
  'anac-gmp': {
    gmp: { status: 'active' },
  },
  'anac-avi': {
    avi: { status: 'active' },
  },

  // EASA One — ESTRUTURA (12/dez/2026): todos os módulos coming_soon
  // até o banco de cada um existir e passar o pipeline de qualidade.
  'easa-a': {
    m1: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m2: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m3: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m5: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m6: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m7: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m8: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m9: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m10: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m11: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m12: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m15: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m16: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m17: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
  },
  'easa-b1': {
    m1: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m2: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m3: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m4: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m5: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m6: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m7: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m8: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m9: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m10: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m11: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m12: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m15: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m16: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m17: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
  },
  'easa-b2': {
    m1: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m2: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m3: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m4: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m5: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m6: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m7: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m8: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m9: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m10: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m13: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m14: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
  },
  'easa-b3': {
    m1: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m2: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m3: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m4: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m5: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m6: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m7: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m8: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m9: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m10: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m11: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m16: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
    m17: { status: 'coming_soon', message: 'EASA One is being built — this module opens at launch.' },
  },
};

export type ModuleId<L extends LicenseId> = ModuleIdByLicense[L];

export function getLabel(status: ModuleStatus) {
  if (status === 'active') return 'Active';
  if (status === 'coming_soon') return 'Coming soon';
  return 'Under maintenance';
}
export const getModuleLabel = getLabel;

export function getLicenseFlag(license: LicenseId): Flag {
  return licenseFlags[license] ?? DEFAULT_FLAG;
}

export function getModuleFlag<L extends LicenseId>(
  license: L,
  module: ModuleId<L>,
): Flag {
  const licModules = moduleFlags[license] as Record<string, Flag> | undefined;
  return licModules?.[module as unknown as string] ?? DEFAULT_FLAG;
}

export function getEffectiveFlag<L extends LicenseId>(
  license: L,
  module?: ModuleId<L>,
): Flag {
  const lic = getLicenseFlag(license);
  if (lic.status !== 'active') return lic;
  if (!module) return lic;
  return getModuleFlag(license, module);
}

/**
 * Quem pode ABRIR um módulo com esta flag (preview do dono,
 * 12/dez/2026 — o proprietário fundiu o conteúdo EASA atrás do
 * coming_soon e não conseguia vê-lo na própria conta):
 * - 'active'      → qualquer conta (o entitlement decide o resto);
 * - 'coming_soon' → SÓ admins do site (isSiteAdmin: dono ou admin
 *   concedido), em pré-visualização;
 * - 'maintenance' → NINGUÉM, nem admins — manutenção é paragem real.
 * Função pura, partilhada pelo cliente (EntitlementGuard/ModuleGate)
 * e pelo servidor (rotas /api/study/*) para a regra ser UMA só.
 */
export function flagAllowsOpen(flag: Flag, isAdmin: boolean): boolean {
  if (flag.status === 'active') return true;
  if (flag.status === 'coming_soon') return isAdmin;
  return false;
}

/**
 * Derivação path→(licença, módulo) para ficheiros de questões em data/
 * (12/dez/2026, achado P1 da auditoria independente do Agente 05):
 * /api/question-by-id só verificava o entitlement e servia questões —
 * respostas incluídas — de módulos coming_soon a qualquer conta
 * registada. Esta derivação permite à rota aplicar a MESMA regra das
 * rotas /api/study/* (getEffectiveFlag + flagAllowsOpen).
 *
 * Regras de segurança da derivação:
 * - a licença vem do 1.º segmento (bregs = pasta física da licença
 *   balloons, como em questionScope.ts);
 * - o módulo vem do 2.º segmento SÓ quando ele é uma pasta (path com
 *   ≥3 segmentos), normalizado (minúsculas, '_'→'-') e é uma chave REAL
 *   de moduleFlags[licença] — validado contra a matriz acima, nunca
 *   confiado cegamente;
 * - famílias com ficheiros soltos na raiz da licença (faa-*, anac-*,
 *   regs, bregs) não derivam módulo: devolve-se só a licença e a rota
 *   aplica a flag da licença;
 * - aliases de pasta confirmados em study/decks.server.ts (a pasta
 *   física nem sempre é o id do módulo): standardpractices →
 *   standard-practices, e-rating → rating-avionics (licença e),
 *   s-rating → rating-structures (licença s);
 * - fam/* e famílias desconhecidas devolvem null (escopo FAM intocado).
 */
const FLAG_PATH_LICENCES: Record<string, LicenseId> = {
  m: 'm',
  e: 'e',
  s: 's',
  regs: 'regs',
  bregs: 'balloons',
  'faa-general': 'faa-general',
  'faa-airframe': 'faa-airframe',
  'faa-powerplant': 'faa-powerplant',
  'anac-basico': 'anac-basico',
  'anac-cel': 'anac-cel',
  'anac-gmp': 'anac-gmp',
  'anac-avi': 'anac-avi',
  'easa-a': 'easa-a',
  'easa-b1': 'easa-b1',
  'easa-b2': 'easa-b2',
  'easa-b3': 'easa-b3',
};

const FLAG_FOLDER_ALIASES: Record<string, string> = {
  standardpractices: 'standard-practices',
  'e-rating': 'rating-avionics',
  's-rating': 'rating-structures',
};

export function flagScopeForRel(
  rel: string,
): { license: LicenseId; module?: string } | null {
  const parts = rel.split('/');
  const license = FLAG_PATH_LICENCES[parts[0] ?? ''];
  if (!license) return null;
  let module: string | undefined;
  if (parts.length >= 3) {
    const normalized = (parts[1] ?? '').trim().toLowerCase().replace(/_/g, '-');
    const candidate = FLAG_FOLDER_ALIASES[normalized] ?? normalized;
    const licModules = moduleFlags[license] as Record<string, Flag>;
    if (candidate && Object.prototype.hasOwnProperty.call(licModules, candidate)) {
      module = candidate;
    }
  }
  return module ? { license, module } : { license };
}
