// One-time stock scrub for stored signature SVGs (CRIT-4 full fix,
// P0 Block 2, owner-approved 4 Dec 2026).
//
// lib/signature-svg.ts closes the storage side for NEW signatures:
// both verify routes now store only the canonical reconstruction.
// This module handles the EXISTING stock in Signatory.signatureSvg:
//   - 'already-canonical' — the stored string IS its own canonical
//     form; untouched.
//   - 'canonicalizable'   — not canonical, but the real canonicalizer
//     accepts it (a legitimate pad signature stored verbatim, e.g.
//     with the XML prolog or the producers' spacing); on apply it is
//     replaced by its canonical form + an audit event.
//   - 'invalid'           — the canonicalizer rejects it (anything the
//     pads could not have produced, hostile or corrupt); on apply the
//     signature is CLEARED (signatureSvg = '') and a VERIFIED
//     signatory drops back to DRAFT (it must re-sign through the now
//     canonicalizing route); other statuses are left unchanged. An
//     audit event records the invalidation.
// Rows with an empty signatureSvg are not part of the stock at all
// and are never listed or touched.
//
// The Prisma client is a PARAMETER (typed loosely) so the house tests
// can drive the REAL functions against an in-memory fake — the same
// pattern as lib/webhookEventClaim.ts. Production execution goes
// through the admin vehicle (src/app/api/admin/signature-svg-scrub)
// or, locally, scripts/scrub-signature-svgs.mjs.
//
// Idempotent: after a successful apply, every remaining non-empty
// signature is already-canonical, so a second apply changes nothing
// and writes no audit events.

import { canonicalizeSignatureSvg } from './signature-svg';

export type SignatureVerdict = 'already-canonical' | 'canonicalizable' | 'invalid';

export type SignatureStockRow = {
  id: string;
  logbookId: string;
  slotNumber: number;
  status: string;
  name: string;
  length: number;
  verdict: SignatureVerdict;
  canonicalLength: number | null;
};

export type SignatureScrubReport = {
  rows: SignatureStockRow[];
  counts: {
    total: number;
    alreadyCanonical: number;
    canonicalizable: number;
    invalid: number;
  };
  applied?: {
    canonicalized: number;
    invalidated: number;
  };
};

// The slice of the Prisma client this module uses.
type ScrubPrisma = {
  signatory: {
    findMany: (args: unknown) => Promise<
      Array<{
        id: string;
        logbookId: string;
        slotNumber: number;
        status: string;
        name: string;
        signatureSvg: string;
      }>
    >;
    update: (args: unknown) => Promise<unknown>;
  };
  auditEvent: {
    create: (args: unknown) => Promise<unknown>;
  };
};

type StockEntry = {
  row: SignatureStockRow;
  canonical: string | null;
};

async function computeStock(prismaClient: ScrubPrisma): Promise<StockEntry[]> {
  const signatories = await prismaClient.signatory.findMany({
    where: { NOT: { signatureSvg: '' } },
    orderBy: [{ logbookId: 'asc' }, { slotNumber: 'asc' }],
  });
  const entries: StockEntry[] = [];
  for (const s of signatories) {
    if (!s.signatureSvg) continue; // defensive: empty stock is skipped
    const canonical = canonicalizeSignatureSvg(s.signatureSvg);
    const verdict: SignatureVerdict =
      canonical === null
        ? 'invalid'
        : canonical === s.signatureSvg
          ? 'already-canonical'
          : 'canonicalizable';
    entries.push({
      canonical,
      row: {
        id: s.id,
        logbookId: s.logbookId,
        slotNumber: s.slotNumber,
        status: s.status,
        name: s.name,
        length: s.signatureSvg.length,
        verdict,
        canonicalLength: canonical === null ? null : canonical.length,
      },
    });
  }
  return entries;
}

function toReport(entries: StockEntry[]): SignatureScrubReport {
  const counts = { total: entries.length, alreadyCanonical: 0, canonicalizable: 0, invalid: 0 };
  for (const e of entries) {
    if (e.row.verdict === 'already-canonical') counts.alreadyCanonical += 1;
    else if (e.row.verdict === 'canonicalizable') counts.canonicalizable += 1;
    else counts.invalid += 1;
  }
  return { rows: entries.map((e) => e.row), counts };
}

/** Inventory only — NO writes. Classifies every stored non-empty
 *  signature with the real canonicalizer. The client is accepted
 *  loosely (unknown → internal ScrubPrisma cast) so callers can pass
 *  the real PrismaClient or a test fake without type friction. */
export async function inventorySignatureStock(
  prismaClient: unknown,
): Promise<SignatureScrubReport> {
  const entries = await computeStock(prismaClient as ScrubPrisma);
  return toReport(entries);
}

/** Apply the scrub: canonicalizable rows are rewritten to their
 *  canonical form; invalid rows are cleared (VERIFIED → DRAFT);
 *  already-canonical rows are untouched. Each changed row gets an
 *  AuditEvent. Idempotent — a second run changes nothing. */
export async function applySignatureScrub(
  prismaClient: unknown,
): Promise<SignatureScrubReport> {
  const client = prismaClient as ScrubPrisma;
  const entries = await computeStock(client);
  const report = toReport(entries);
  let canonicalized = 0;
  let invalidated = 0;

  for (const entry of entries) {
    const { row, canonical } = entry;
    if (row.verdict === 'canonicalizable' && canonical !== null) {
      await client.signatory.update({
        where: { id: row.id },
        data: { signatureSvg: canonical },
      });
      await client.auditEvent.create({
        data: {
          logbookId: row.logbookId,
          type: 'SIGNATURE_SVG_SCRUBBED',
          message: `Signatory slot ${row.slotNumber} signature SVG rewritten to canonical form (Block 2 scrub)`,
        },
      });
      canonicalized += 1;
    } else if (row.verdict === 'invalid') {
      await client.signatory.update({
        where: { id: row.id },
        data: {
          signatureSvg: '',
          ...(row.status === 'VERIFIED' ? { status: 'DRAFT' } : {}),
        },
      });
      await client.auditEvent.create({
        data: {
          logbookId: row.logbookId,
          type: 'SIGNATURE_SVG_INVALIDATED',
          message: `Signatory slot ${row.slotNumber} signature SVG failed canonical validation and was cleared (Block 2 scrub)`,
        },
      });
      invalidated += 1;
    }
  }

  report.applied = { canonicalized, invalidated };
  return report;
}
