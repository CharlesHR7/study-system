// src/lib/questionScope.ts
//
// Pure path → entitlement-scope mapping for /api/question-by-id
// (Mission 4 · F6). Kept dependency-free so it can be unit-tested by
// scripts/test-question-scope.mjs without a DB or the FAM registry:
// the route resolves the FAM course slug through getFamCourse itself.
//
// Which entitlement scope a question file belongs to, from its path
// under data/:
// - fam/<slug>/module-NN/*        -> that FAM course's module NN
// - (m|e|s|regs|bregs)/*          -> licence '<id>.core' (bregs = balloons)
// - faa-(general|airframe|powerplant)/*   -> licence 'faa-<part>.core'
// - anac-(basico|cel|gmp|avi)/*           -> licence 'anac-<part>.core'
// - easa-(a|b1|b2|b3)/*                   -> licence 'easa-<track>.core'
//
// The FAA/ANAC licence ids are the real entitlement keys (see
// families.ts products and serverAuth.getUserAccess, which keys
// licenseEntitlements by 'faa-*' / 'anac-*'); canAccessModule only
// needs the licence part of '<licence>.core' plus a non-logbook
// module, exactly like the AME licences. Before this mapping existed,
// FAA/ANAC files fell through to `null` and legitimate buyers got 403.

export type QuestionScope =
  | { kind: 'fam'; courseSlug: string; module: number }
  | { kind: 'licence'; moduleKey: string }
  | null;

export function scopeForRel(rel: string): QuestionScope {
  const fam = rel.match(/^fam\/([a-z0-9]+)\/module-(\d{1,2})\//);
  if (fam) {
    return { kind: 'fam', courseSlug: fam[1], module: Number(fam[2]) };
  }
  const lic = rel.match(/^(m|e|s|regs|bregs)\//);
  if (lic) {
    const licenseId = lic[1] === 'bregs' ? 'balloons' : lic[1];
    return { kind: 'licence', moduleKey: `${licenseId}.core` };
  }
  const faa = rel.match(/^faa-(general|airframe|powerplant)\//);
  if (faa) {
    return { kind: 'licence', moduleKey: `faa-${faa[1]}.core` };
  }
  const anac = rel.match(/^anac-(basico|cel|gmp|avi)\//);
  if (anac) {
    return { kind: 'licence', moduleKey: `anac-${anac[1]}.core` };
  }
  const easa = rel.match(/^easa-(a|b1|b2|b3)\//);
  if (easa) {
    return { kind: 'licence', moduleKey: `easa-${easa[1]}.core` };
  }
  return null;
}
