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
