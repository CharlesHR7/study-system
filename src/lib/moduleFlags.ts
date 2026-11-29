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
  // FAA One (hidden skeleton): flagged coming_soon so any gate that ever
  // resolves these ids renders "Coming soon", never the content.
  'faa-general': { status: 'coming_soon', message: 'Coming soon.' },
  'faa-airframe': { status: 'coming_soon', message: 'Coming soon.' },
  'faa-powerplant': { status: 'coming_soon', message: 'Coming soon.' },
  // ANAC One (hidden skeleton): flagged coming_soon so any gate that ever
  // resolves these ids renders "Coming soon", never the content.
  'anac-basico': { status: 'coming_soon', message: 'Coming soon.' },
  'anac-cel': { status: 'coming_soon', message: 'Coming soon.' },
  'anac-gmp': { status: 'coming_soon', message: 'Coming soon.' },
  'anac-avi': { status: 'coming_soon', message: 'Coming soon.' },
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

  // FAA One (hidden skeleton): modules exist only so the flag maps stay
  // exhaustive — status coming_soon keeps every gate closed.
  'faa-general': {
    general: { status: 'coming_soon', message: 'Coming soon.' },
  },
  'faa-airframe': {
    airframe: { status: 'coming_soon', message: 'Coming soon.' },
  },
  'faa-powerplant': {
    powerplant: { status: 'coming_soon', message: 'Coming soon.' },
  },

  // ANAC One (hidden skeleton): modules exist only so the flag maps stay
  // exhaustive — status coming_soon keeps every gate closed.
  'anac-basico': {
    basico: { status: 'coming_soon', message: 'Coming soon.' },
  },
  'anac-cel': {
    cel: { status: 'coming_soon', message: 'Coming soon.' },
  },
  'anac-gmp': {
    gmp: { status: 'coming_soon', message: 'Coming soon.' },
  },
  'anac-avi': {
    avi: { status: 'coming_soon', message: 'Coming soon.' },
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
