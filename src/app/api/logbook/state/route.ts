import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser, getOwnedLogbook } from '@/lib/serverAuth';
import {
  canonicalJson,
  mirrorContentHash,
  normalizeMirrorPayload,
  verifyMirrorContentHash,
  type MirrorPayload,
} from '@/lib/logbookMirror';

// CRIT-2 step (a) — server mirror of the logbook record (P0 Block 4).
// GET returns the stored snapshot (or null); PUT upserts it after the
// server recomputes the content hash over the canonical payload.
// Auth mirrors src/app/api/signatories/list/route.ts: session +
// ownership, same status shapes.
//
// FAIL-SOFT by design: the LogbookSnapshot table is created by the
// owner's manual SQL, so until it exists every call must degrade
// instead of breaking the logbook — GET answers 200 with
// { snapshot: null, mirrorAvailable: false } and PUT answers 503,
// which the client swallows silently. The local browser blob remains
// the working copy either way.

const MAX_PAYLOAD_BYTES = 1024 * 1024; // 1 MB

type LogbookSnapshotRow = {
  id: string;
  logbookId: string;
  payloadJson: string;
  contentHash: string;
  createdAt: Date;
  updatedAt: Date;
};

// The generated Prisma client in this sandbox predates the
// LogbookSnapshot model (`npx prisma generate` needs network access
// to fetch the schema engine, unavailable here). Access the delegate
// through this narrow structural type — it matches the generated
// `prisma.logbookSnapshot` delegate exactly, so once the client is
// regenerated (owner/CI) this can be replaced by the direct delegate
// with no behaviour change.
const snapshotDelegate = (
  prisma as unknown as {
    logbookSnapshot: {
      findUnique(args: {
        where: { logbookId: string };
      }): Promise<LogbookSnapshotRow | null>;
      upsert(args: {
        where: { logbookId: string };
        create: {
          logbookId: string;
          payloadJson: string;
          contentHash: string;
        };
        update: { payloadJson: string; contentHash: string };
      }): Promise<LogbookSnapshotRow>;
    };
  }
).logbookSnapshot;

/** Prisma P2021 = "the table does not exist in the current database"
    (also matched by message, for driver-level variants). */
function isMissingTableError(err: unknown): boolean {
  const e = err as { code?: unknown; message?: unknown } | null;
  if (e && e.code === 'P2021') return true;
  const msg = String(e?.message ?? '');
  return (
    msg.includes('LogbookSnapshot') &&
    /(does not exist|doesn't exist|no such table)/i.test(msg)
  );
}

export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const logbookId = searchParams.get('logbookId')?.trim();

  if (!logbookId) {
    return NextResponse.json({ error: 'Missing logbookId' }, { status: 400 });
  }

  const { logbook, owned } = await getOwnedLogbook(user.id, logbookId);
  if (!logbook) {
    return NextResponse.json({ error: 'Logbook not found' }, { status: 404 });
  }
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  let row: LogbookSnapshotRow | null;
  try {
    row = await snapshotDelegate.findUnique({ where: { logbookId } });
  } catch (err) {
    if (isMissingTableError(err)) {
      // Table not created yet (owner's SQL pending): the mirror is
      // simply unavailable — never a 500, the local blob still works.
      return NextResponse.json({ snapshot: null, mirrorAvailable: false });
    }
    throw err;
  }

  if (!row) {
    return NextResponse.json({ snapshot: null });
  }

  let payload: MirrorPayload | null = null;
  try {
    payload = normalizeMirrorPayload(JSON.parse(row.payloadJson));
  } catch {
    payload = null;
  }
  if (!payload) {
    // A stored row we cannot read back is treated as no snapshot:
    // the client's next save re-mirrors from its local blob.
    return NextResponse.json({ snapshot: null });
  }

  return NextResponse.json({
    snapshot: {
      payload,
      contentHash: row.contentHash,
      updatedAt: row.updatedAt.toISOString(),
    },
  });
}

export async function PUT(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  const b = (body ?? {}) as Record<string, unknown>;
  const logbookId =
    typeof b.logbookId === 'string' ? b.logbookId.trim() : '';
  if (!logbookId) {
    return NextResponse.json({ error: 'Missing logbookId' }, { status: 400 });
  }

  const { logbook, owned } = await getOwnedLogbook(user.id, logbookId);
  if (!logbook) {
    return NextResponse.json({ error: 'Logbook not found' }, { status: 404 });
  }
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Canonicalize server-side: the stored payload is rebuilt field by
  // field, so forged/extra fields (incl. any signatory sensitive
  // fields a client tried to smuggle in) are dropped, never stored.
  const payload = normalizeMirrorPayload(b.payload);
  if (!payload) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
  if (payload.logbookId !== logbookId) {
    return NextResponse.json(
      { error: 'Payload logbookId mismatch' },
      { status: 400 },
    );
  }

  const payloadJson = canonicalJson(payload);
  if (new TextEncoder().encode(payloadJson).length > MAX_PAYLOAD_BYTES) {
    return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
  }

  // The client's hash is never trusted: recompute over the canonical
  // payload and reject on mismatch.
  if (!verifyMirrorContentHash(payload, b.contentHash)) {
    return NextResponse.json(
      { error: 'Content hash mismatch' },
      { status: 400 },
    );
  }
  const contentHash = mirrorContentHash(payload);

  const orphanCount =
    typeof b.orphanCount === 'number' && Number.isFinite(b.orphanCount)
      ? Math.max(0, Math.trunc(b.orphanCount))
      : 0;

  let existing: LogbookSnapshotRow | null;
  try {
    existing = await snapshotDelegate.findUnique({ where: { logbookId } });
  } catch (err) {
    if (isMissingTableError(err)) {
      return NextResponse.json(
        { error: 'mirror unavailable' },
        { status: 503 },
      );
    }
    throw err;
  }
  const isFirstSnapshot = !existing;

  try {
    await snapshotDelegate.upsert({
      where: { logbookId },
      create: { logbookId, payloadJson, contentHash },
      update: { payloadJson, contentHash },
    });
  } catch (err) {
    if (isMissingTableError(err)) {
      return NextResponse.json(
        { error: 'mirror unavailable' },
        { status: 503 },
      );
    }
    throw err;
  }

  // The import is audited exactly once: the transition from no
  // snapshot to the first snapshot for this logbook.
  if (isFirstSnapshot) {
    await prisma.auditEvent.create({
      data: {
        logbookId: logbook.id,
        actorType: 'APPLICANT',
        action: 'TASK_RECORDS_IMPORTED',
        metaJson: JSON.stringify({
          contentHash,
          taskCount: Object.keys(payload.taskStateById).length,
          orphanCount,
        }),
      },
    });
  }

  return NextResponse.json({ ok: true, contentHash });
}
