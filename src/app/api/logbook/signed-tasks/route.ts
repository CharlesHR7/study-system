import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser, getOwnedLogbook } from '@/lib/serverAuth';
import {
  collectAuditedSignatures,
  parseSignedTaskIds,
} from '@/lib/auditedSignatures';

// CRIT-3 full fix (P0 Block 3, 4 Dec 2026): the DERIVED signed state
// for a logbook. A task is signed iff an AuditEvent TASKS_SIGNED
// (written by /api/sign/confirm when the signatory used the emailed
// link) covers its stable taskId — local browser state can neither
// create nor erase an entry here. Pending signature requests are
// reported so the UI can show "Awaiting signature".
//
// Session + ownership mirror /api/signatories/list exactly. The
// response carries ONLY taskIds, signatoryIds and timestamps — no
// emails, no signature SVGs, no other logbook data.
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

  const events = await prisma.auditEvent.findMany({
    where: { logbookId: logbook.id, action: 'TASKS_SIGNED' },
    orderBy: { createdAt: 'asc' },
    select: { metaJson: true, actorId: true, createdAt: true },
  });

  const signedMap = collectAuditedSignatures(events);
  const signed = Array.from(signedMap.entries()).map(([taskId, v]) => ({
    taskId,
    signatoryId: v.signatoryId,
    signedAt: v.signedAt,
  }));

  const now = new Date();
  const requests = await prisma.taskSignatureRequest.findMany({
    where: { logbookId: logbook.id, usedAt: null, expiresAt: { gt: now } },
    orderBy: { expiresAt: 'desc' },
    select: { signatoryId: true, expiresAt: true, payloadJson: true },
  });

  // One pending entry per taskId (the request with the longest life).
  const pendingByTask = new Map<
    string,
    { taskId: string; signatoryId: string; expiresAt: string }
  >();
  for (const r of requests) {
    for (const taskId of parseSignedTaskIds(r.payloadJson)) {
      if (signedMap.has(taskId)) continue; // already signed — not pending
      if (!pendingByTask.has(taskId)) {
        pendingByTask.set(taskId, {
          taskId,
          signatoryId: r.signatoryId,
          expiresAt: r.expiresAt.toISOString(),
        });
      }
    }
  }

  return NextResponse.json({ signed, pending: Array.from(pendingByTask.values()) });
}
