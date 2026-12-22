/* =====================================================================
   Logbook server mirror — CRIT-2 step (a) (P0 Block 4, 2026-12-04).

   The logbook record (cover + per-task state) historically lived ONLY
   in the browser blob `ameone_logbook_<logbookId>_ui_v1`: losing the
   device/browser meant losing the record. This module is the pure,
   node-testable core of the server mirror:

   - canonical payload extraction from a UI blob (v2 `taskStateById`,
     or legacy positional arrays via legacyArraysToTaskStateById);
   - positional signatory indices in task entries are converted to
     slotNumber -> DB Signatory.id through a caller-provided map.
     A slot with no DB signatory keeps the entry with a null id and is
     reported as an orphan — an id is NEVER invented;
   - the payload NEVER carries signatory-owned/sensitive fields
     (signatureSvg, email, name, licenceNumber, initials, dateSigned,
     status): signatories appear only as { slotNumber, signatoryId }
     references. Those fields stay owned by the Signatory DB rows;
   - sha256 content hash over a canonical JSON serialization (stable
     key order), so client and server can verify integrity and the
     client can skip re-uploading unchanged state;
   - the reverse mapping (payload -> blob taskStateById with
     positional indices) for hydrating a browser that has no blob.

   SHA-256 is implemented in pure TypeScript (no node:crypto) so the
   same code runs in the browser bundle and in node test suites.
   ===================================================================== */

import {
  legacyArraysToTaskStateById,
  type TaskEntryState,
  type TaskStatus,
} from './logbookTasks';

export const MIRROR_PAYLOAD_VERSION = 2;

export type MirrorCover = {
  applicantName: string;
  fileNumber: string;
  licenceType: string;
};

export type MirrorTaskEntry = {
  status: TaskStatus;
  dateCompleted: string;
  aircraftOrComponent: string;
  regOrSerial: string;
  initials: string;
  /** EASA logbooks only (organisation + maintenance-data reference
      per entry); '' on TC entries and on pre-EASA payloads. */
  organisation: string;
  reference: string;
  selectedSignatoryId: string | null;
  signedBySignatoryId: string | null;
};

export type MirrorSignatoryRef = {
  slotNumber: number;
  signatoryId: string;
};

export type MirrorPayload = {
  version: number;
  logbookId: string;
  cover: MirrorCover;
  taskStateById: Record<string, MirrorTaskEntry>;
  signatories: MirrorSignatoryRef[];
};

export type MirrorOrphan = { taskId: string; slotNumber: number };

/** slotNumber (1..15) -> DB Signatory.id. Accepts a Map or a record. */
export type SlotToSignatoryId =
  | Map<number, string>
  | Record<number, string | undefined>;

function slotId(
  map: SlotToSignatoryId | null | undefined,
  slotNumber: number,
): string | null {
  if (!map) return null;
  const v =
    map instanceof Map ? map.get(slotNumber) : map[slotNumber];
  return typeof v === 'string' && v !== '' ? v : null;
}

/* ------------------------------------------------------------------ */
/* Blob normalization (untrusted input)                                */
/* ------------------------------------------------------------------ */

function asString(v: unknown): string {
  return typeof v === 'string' ? v : v == null ? '' : String(v);
}

function normalizeLicenceType(v: unknown): string {
  const t = asString(v).toUpperCase();
  if (t === 'M' || t === 'E' || t === 'S' || t === 'B') return t;
  // EASA Part-66 categories (cover of the EASA logbooks).
  if (t === 'A' || t === 'B1' || t === 'B2' || t === 'B3') return t;
  if (t === 'M1/M2' || t === 'M1M2') return 'M'; // previous blob value
  return 'M';
}

function normalizeEntry(raw: unknown): TaskEntryState | null {
  if (!raw || typeof raw !== 'object') return null;
  const e = raw as Record<string, unknown>;
  const status = e.status;
  const idx = (v: unknown) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.trunc(n) : -1;
  };
  return {
    status: status === 'signed' || status === 'na' ? status : 'pending',
    dateCompleted: asString(e.dateCompleted),
    aircraftOrComponent: asString(e.aircraftOrComponent),
    regOrSerial: asString(e.regOrSerial),
    initials: asString(e.initials),
    organisation: asString(e.organisation),
    reference: asString(e.reference),
    selectedSignatoryIndex: idx(e.selectedSignatoryIndex ?? -1),
    signedBySignatoryIndex: idx(e.signedBySignatoryIndex ?? -1),
  };
}

export type NormalizedBlob = {
  cover: MirrorCover;
  /** Task state keyed by stable task ID, still with POSITIONAL
      signatory indices (conversion happens in buildMirrorPayload). */
  taskStateById: Record<string, TaskEntryState>;
  /** The blob's raw signatory rows (positional: index i = slot i+1).
      Only their `id` is ever read by the mirror. */
  blobSignatories: Array<Record<string, unknown>>;
};

/** Validate/normalize an untrusted UI blob (parsed JSON). Returns
    null when the input is not an object at all. Handles both the v2
    shape (`taskStateById`) and legacy positional arrays. */
export function normalizeUiBlob(raw: unknown): NormalizedBlob | null {
  if (!raw || typeof raw !== 'object') return null;
  const blob = raw as Record<string, unknown>;

  const cover: MirrorCover = {
    applicantName: asString(blob.applicantName),
    fileNumber: asString(blob.fileNumber),
    licenceType: normalizeLicenceType(blob.licenceType),
  };

  let taskStateById: Record<string, TaskEntryState> = {};
  if (
    blob.taskStateById &&
    typeof blob.taskStateById === 'object' &&
    !Array.isArray(blob.taskStateById)
  ) {
    for (const [taskId, entry] of Object.entries(
      blob.taskStateById as Record<string, unknown>,
    )) {
      const normalized = normalizeEntry(entry);
      if (normalized) taskStateById[taskId] = normalized;
    }
  } else if (
    Array.isArray(blob.taskStatus) ||
    Array.isArray(blob.dateCompleted) ||
    Array.isArray(blob.signedBySignatoryIndex)
  ) {
    taskStateById = legacyArraysToTaskStateById(
      blob as Parameters<typeof legacyArraysToTaskStateById>[0],
    );
  }

  const blobSignatories: Array<Record<string, unknown>> = Array.isArray(
    blob.signatories,
  )
    ? (blob.signatories as unknown[]).map((s) =>
        s && typeof s === 'object' ? (s as Record<string, unknown>) : {},
      )
    : [];

  return { cover, taskStateById, blobSignatories };
}

/** The slot -> DB id map implied by a blob's own signatory rows
    (index i = slot i+1; a row's explicit slotNumber wins when sane). */
export function slotMapFromBlobSignatories(
  blobSignatories: Array<Record<string, unknown>>,
): Map<number, string> {
  const map = new Map<number, string>();
  blobSignatories.forEach((s, i) => {
    const id = asString(s.id);
    if (!id) return;
    const declared = Number(s.slotNumber);
    const slot =
      Number.isFinite(declared) && declared >= 1 && declared <= 15
        ? Math.trunc(declared)
        : i + 1;
    if (!map.has(slot)) map.set(slot, id);
  });
  return map;
}

/* ------------------------------------------------------------------ */
/* Canonical payload                                                   */
/* ------------------------------------------------------------------ */

/** Build the canonical mirror payload from normalized blob parts.
    Positional signatory indices (>= 0) become slotNumber = index + 1,
    resolved to a DB Signatory.id through `slotToId`. An index whose
    slot has no DB signatory yields a null id and an orphan report —
    the entry itself is kept, the id is never invented. */
export function buildMirrorPayload(args: {
  logbookId: string;
  cover: MirrorCover;
  taskStateById: Record<string, TaskEntryState>;
  slotToId: SlotToSignatoryId;
}): { payload: MirrorPayload; orphans: MirrorOrphan[] } {
  const { logbookId, cover, taskStateById, slotToId } = args;
  const orphans: MirrorOrphan[] = [];
  const orphanSeen = new Set<string>();

  const convert = (
    taskId: string,
    index: number,
  ): string | null => {
    if (typeof index !== 'number' || index < 0) return null;
    const slotNumber = index + 1;
    const id = slotId(slotToId, slotNumber);
    if (!id) {
      const key = `${taskId}:${slotNumber}`;
      if (!orphanSeen.has(key)) {
        orphanSeen.add(key);
        orphans.push({ taskId, slotNumber });
      }
      return null;
    }
    return id;
  };

  const out: Record<string, MirrorTaskEntry> = {};
  for (const taskId of Object.keys(taskStateById).sort()) {
    const e = taskStateById[taskId];
    out[taskId] = {
      status: e.status,
      dateCompleted: e.dateCompleted,
      aircraftOrComponent: e.aircraftOrComponent,
      regOrSerial: e.regOrSerial,
      initials: e.initials,
      organisation: e.organisation ?? '',
      reference: e.reference ?? '',
      selectedSignatoryId: convert(taskId, e.selectedSignatoryIndex),
      signedBySignatoryId: convert(taskId, e.signedBySignatoryIndex),
    };
  }

  // Signatory references: exactly the slots the map knows about,
  // sorted by slot. Ids only — no names/emails/SVGs ever leave the DB
  // rows that own them.
  const signatories: MirrorSignatoryRef[] = [];
  for (let slot = 1; slot <= 15; slot += 1) {
    const id = slotId(slotToId, slot);
    if (id) signatories.push({ slotNumber: slot, signatoryId: id });
  }

  return {
    payload: {
      version: MIRROR_PAYLOAD_VERSION,
      logbookId,
      cover: {
        applicantName: cover.applicantName,
        fileNumber: cover.fileNumber,
        licenceType: cover.licenceType,
      },
      taskStateById: out,
      signatories,
    },
    orphans,
  };
}

/** One-shot: untrusted blob -> canonical payload (+ orphans). The
    slot map defaults to the one implied by the blob's own signatory
    rows; callers with fresher DB rows pass their own map. */
export function mirrorPayloadFromBlob(
  logbookId: string,
  rawBlob: unknown,
  slotToId?: SlotToSignatoryId,
): { payload: MirrorPayload; orphans: MirrorOrphan[] } | null {
  const normalized = normalizeUiBlob(rawBlob);
  if (!normalized) return null;
  return buildMirrorPayload({
    logbookId,
    cover: normalized.cover,
    taskStateById: normalized.taskStateById,
    slotToId: slotToId ?? slotMapFromBlobSignatories(normalized.blobSignatories),
  });
}

/** Validate/normalize an untrusted MIRROR payload (e.g. received by
    the API route). Rebuilds the canonical shape field by field, so
    any extra/forged fields a client sends (including signatory
    sensitive fields) are dropped, never stored. Returns null when
    the shape is unusable. */
export function normalizeMirrorPayload(raw: unknown): MirrorPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const p = raw as Record<string, unknown>;
  if (typeof p.logbookId !== 'string' || p.logbookId === '') return null;
  const coverRaw =
    p.cover && typeof p.cover === 'object'
      ? (p.cover as Record<string, unknown>)
      : {};
  const cover: MirrorCover = {
    applicantName: asString(coverRaw.applicantName),
    fileNumber: asString(coverRaw.fileNumber),
    licenceType: normalizeLicenceType(coverRaw.licenceType),
  };

  const taskStateById: Record<string, MirrorTaskEntry> = {};
  if (
    p.taskStateById &&
    typeof p.taskStateById === 'object' &&
    !Array.isArray(p.taskStateById)
  ) {
    for (const [taskId, entryRaw] of Object.entries(
      p.taskStateById as Record<string, unknown>,
    )) {
      if (!entryRaw || typeof entryRaw !== 'object') continue;
      const e = entryRaw as Record<string, unknown>;
      const status = e.status;
      const idOrNull = (v: unknown) =>
        typeof v === 'string' && v !== '' ? v : null;
      taskStateById[taskId] = {
        status: status === 'signed' || status === 'na' ? status : 'pending',
        dateCompleted: asString(e.dateCompleted),
        aircraftOrComponent: asString(e.aircraftOrComponent),
        regOrSerial: asString(e.regOrSerial),
        initials: asString(e.initials),
        organisation: asString(e.organisation),
        reference: asString(e.reference),
        selectedSignatoryId: idOrNull(e.selectedSignatoryId),
        signedBySignatoryId: idOrNull(e.signedBySignatoryId),
      };
    }
  }

  const signatories: MirrorSignatoryRef[] = [];
  if (Array.isArray(p.signatories)) {
    for (const s of p.signatories as unknown[]) {
      if (!s || typeof s !== 'object') continue;
      const row = s as Record<string, unknown>;
      const slot = Number(row.slotNumber);
      const id = row.signatoryId;
      if (
        Number.isFinite(slot) &&
        slot >= 1 &&
        slot <= 15 &&
        typeof id === 'string' &&
        id !== ''
      ) {
        signatories.push({ slotNumber: Math.trunc(slot), signatoryId: id });
      }
    }
    signatories.sort((a, b) => a.slotNumber - b.slotNumber);
  }

  return {
    version: MIRROR_PAYLOAD_VERSION,
    logbookId: p.logbookId,
    cover,
    taskStateById,
    signatories,
  };
}

/* ------------------------------------------------------------------ */
/* Reverse mapping (payload -> blob state) for hydration               */
/* ------------------------------------------------------------------ */

/** Payload -> blob `taskStateById` (positional indices restored).
    `signatoryIdToIndex` maps a DB Signatory.id to its 0-based UI
    index; when omitted it is derived from the payload's own
    signatory references (slotNumber - 1). An id with no known index
    becomes -1 (no signer selected) — never a guessed position. */
export function payloadToTaskStateById(
  payload: MirrorPayload,
  signatoryIdToIndex?: Map<string, number>,
): Record<string, TaskEntryState> {
  const idToIndex =
    signatoryIdToIndex ??
    new Map(
      payload.signatories.map((s) => [s.signatoryId, s.slotNumber - 1]),
    );
  const idx = (id: string | null): number =>
    id ? (idToIndex.get(id) ?? -1) : -1;

  const out: Record<string, TaskEntryState> = {};
  for (const [taskId, e] of Object.entries(payload.taskStateById)) {
    out[taskId] = {
      status: e.status,
      dateCompleted: e.dateCompleted,
      aircraftOrComponent: e.aircraftOrComponent,
      regOrSerial: e.regOrSerial,
      initials: e.initials,
      organisation: e.organisation ?? '',
      reference: e.reference ?? '',
      selectedSignatoryIndex: idx(e.selectedSignatoryId),
      signedBySignatoryIndex: idx(e.signedBySignatoryId),
    };
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Canonical JSON + sha256                                             */
/* ------------------------------------------------------------------ */

/** Deterministic JSON: object keys sorted at every depth, arrays in
    order. Two payloads with equal content serialize identically
    regardless of key insertion order. */
export function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value) ?? 'null';
  }
  if (Array.isArray(value)) {
    return `[${value.map((v) => canonicalJson(v)).join(',')}]`;
  }
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj).sort();
  return `{${keys
    .map((k) => `${JSON.stringify(k)}:${canonicalJson(obj[k])}`)
    .join(',')}}`;
}

const SHA256_K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
  0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
  0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
  0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
  0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
  0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
  0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
  0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function rotr(x: number, n: number): number {
  return ((x >>> n) | (x << (32 - n))) >>> 0;
}

/** Pure-TypeScript SHA-256 (FIPS 180-4), hex digest of the UTF-8
    encoding of `input`. Same result in browser and node. */
export function sha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const bitLenHi = Math.floor((bytes.length * 8) / 0x100000000);
  const bitLenLo = (bytes.length * 8) >>> 0;
  const paddedLen = (((bytes.length + 9 + 63) >> 6) << 6) >>> 0;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 4, bitLenLo);
  view.setUint32(paddedLen - 8, bitLenHi);

  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  const w = new Uint32Array(64);

  for (let block = 0; block < paddedLen; block += 64) {
    for (let i = 0; i < 16; i += 1) w[i] = view.getUint32(block + i * 4);
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i += 1) {
      const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + s1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (s0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0; h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((x) => x.toString(16).padStart(8, '0'))
    .join('');
}

/** sha256 over the canonical JSON of a payload. */
export function mirrorContentHash(payload: MirrorPayload): string {
  return sha256Hex(canonicalJson(payload));
}

/** Recompute-and-compare: the check the API route applies to a
    client-supplied hash before storing anything. */
export function verifyMirrorContentHash(
  payload: MirrorPayload,
  claimedHash: unknown,
): boolean {
  return (
    typeof claimedHash === 'string' &&
    claimedHash === mirrorContentHash(payload)
  );
}
