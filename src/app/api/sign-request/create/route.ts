import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { addDays, generateRawToken, hashToken } from '@/lib/token';
import { resend } from '@/lib/resend';
import {
  getSessionUser,
  getOwnedLogbook,
  getUserAccess,
  canUseLogbookFeatures,
  LOGBOOK_FEATURES_LOCKED_ERROR,
} from '@/lib/serverAuth';
import { getLogbookTaskGroups } from '@/lib/logbookTasks';
import {
  buildTaskUniverse,
  buildSignRequestTaskItems,
  type SignRequestTaskItem,
} from '@/lib/auditedSignatures';

// Pre-launch audit A3: creating a signature request requires a session,
// ownership of the logbook, and a signatory that belongs to that same
// logbook (the pairing used to be unchecked).
//
// CRIT-3 full fix (P0 Block 3, 4 Dec 2026):
// - The email now goes through the REAL Resend sender (same pattern as
//   /api/signatories/send-verify). It used to call sendEmailDev, a
//   console.log stub — in production the signatory never received the
//   link and the audited flow was a dead end.
// - Task items are validated against the house task universe and their
//   ata/title/taskText are derived SERVER-side from the task's stable
//   ID. The client sends only taskIds; anything else it claims about a
//   task is ignored, and an unknown taskId rejects the whole request.
// - Delta fix (reviews 05 MEDIUM-1 / 08, 4 Dec 2026): a failed send
//   must not be invisible. The Resend SDK returns { data, error }
//   without throwing on API errors (and the lazy client CAN throw,
//   e.g. when RESEND_API_KEY is missing). On either failure the
//   just-created request row is deleted, NO audit event is written,
//   and the caller gets a 502 — a request that was never emailed
//   must not look sent.
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  const { logbookId, signatoryId, tasks } = body;

  if (!logbookId || !signatoryId || !Array.isArray(tasks) || tasks.length === 0) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  const { logbook, owned } = await getOwnedLogbook(user.id, String(logbookId));
  if (!logbook) {
    return NextResponse.json({ error: 'Logbook not found' }, { status: 404 });
  }
  if (!owned) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Modelo do dono (12/dez/2026): PEDIR assinaturas exige passe — o
  // gratuito regista tarefas, não pede assinaturas. Gate no servidor
  // (a confirmação pelo signatário, via token, não passa por aqui).
  const access = await getUserAccess(user);
  if (!canUseLogbookFeatures(access, logbook.licenceKey)) {
    return NextResponse.json(
      { error: LOGBOOK_FEATURES_LOCKED_ERROR },
      { status: 403 },
    );
  }

  const signatory = await prisma.signatory.findUnique({ where: { id: signatoryId } });
  if (!signatory) return NextResponse.json({ error: 'Signatory not found' }, { status: 404 });

  if (signatory.logbookId !== logbook.id) {
    return NextResponse.json(
      { error: 'Signatory does not belong to this logbook' },
      { status: 400 }
    );
  }

  if (signatory.status !== 'VERIFIED' || !signatory.signatureSvg) {
    return NextResponse.json(
      { error: 'Signatory must be VERIFIED and have a saved signature' },
      { status: 400 }
    );
  }

  // Valid-ID universe: every licence key's task groups (m/e/s/balloons).
  // Derivation prefers THIS logbook's own licence list (e.g. the
  // Balloons logbook serves the legacy wording under the same IDs).
  const universe = new Map<string, SignRequestTaskItem>();
  for (const key of ['m', 'e', 's', 'balloons']) {
    for (const [id, item] of buildTaskUniverse(getLogbookTaskGroups(key))) {
      if (!universe.has(id)) universe.set(id, item);
    }
  }
  for (const [id, item] of buildTaskUniverse(
    getLogbookTaskGroups(logbook.licenceKey || 'm'),
  )) {
    universe.set(id, item);
  }

  const requestedIds = tasks.map((t: unknown) =>
    t && typeof t === 'object' ? (t as { taskId?: unknown }).taskId : undefined,
  );
  const items = buildSignRequestTaskItems(requestedIds, universe);
  if (!items) {
    return NextResponse.json(
      { error: 'Unknown taskId in signature request' },
      { status: 400 }
    );
  }

  const raw = generateRawToken();
  const tokenHash = hashToken(raw);

  const reqRecord = await prisma.taskSignatureRequest.create({
    data: {
      logbookId: logbook.id,
      signatoryId,
      tokenHash,
      expiresAt: addDays(7),
      payloadJson: JSON.stringify({ tasks: items }),
    },
  });

  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000').replace(/\/$/, '');
  const url = `${baseUrl}/sign/${raw}`;
  const from = process.env.RESEND_FROM || 'Hangar 101 <no-reply@hangar101.app>';

  let sendFailed = false;
  try {
    const { error } = await resend.emails.send({
      from,
      to: signatory.email,
      subject: 'AME ONE — Signature request',
      html: `
      <p>Hello ${signatory.name || ''},</p>
      <p>You have been asked to sign maintenance task(s) in an AME ONE logbook.</p>
      <p><a href="${url}">Open signature link</a></p>
      <p>This link expires in 7 days.</p>
    `,
    });
    if (error) sendFailed = true;
  } catch {
    sendFailed = true;
  }

  if (sendFailed) {
    // Roll back the request row: no email went out, so no live token
    // and no TASK_SIGNATURE_REQUEST_SENT event may claim otherwise.
    await prisma.taskSignatureRequest.delete({ where: { id: reqRecord.id } });
    return NextResponse.json(
      { error: 'Could not send the signature request email — please try again' },
      { status: 502 },
    );
  }

  await prisma.auditEvent.create({
    data: {
      logbookId: logbook.id,
      actorType: 'APPLICANT',
      action: 'TASK_SIGNATURE_REQUEST_SENT',
      metaJson: JSON.stringify({
        taskSignatureRequestId: reqRecord.id,
        signatoryId,
        taskCount: items.length,
      }),
    },
  });

  return NextResponse.json({ ok: true });
}
