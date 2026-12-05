// ONE-TIME Block 2 tool — to be removed after the production scrub
// is confirmed. Admin vehicle for the stored-signature-SVG scrub
// (CRIT-4 full fix, P0 Block 2, owner-approved 4 Dec 2026): the only
// channel that reaches production data in this house, following the
// src/app/api/admin/releases/route.ts pattern.
//
// POST { mode: 'inventory' } (default) — classify every stored
// non-empty Signatory.signatureSvg with the real canonicalizer
// (lib/signature-scrub.ts); NO writes.
// POST { mode: 'apply' } — canonicalizable rows are rewritten to
// their canonical form; invalid rows are cleared (VERIFIED → DRAFT);
// each change writes an AuditEvent. Idempotent.
//
// Admin gate copied in the releases style: signed session cookie +
// isSiteAdmin; an absent/invalid/expired session is 401 with an
// actionable message, a valid session without admin privilege is 403.
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { prisma } from '@/lib/prisma';
import { applySignatureScrub, inventorySignatureStock } from '@/lib/signature-scrub';

export const runtime = 'nodejs';

type AdminCheck = { kind: 'ok' } | { kind: 'session' } | { kind: 'forbidden' };

async function adminCheck(): Promise<AdminCheck> {
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return { kind: 'session' };
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return { kind: 'session' };
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user) return { kind: 'session' };
  if (!(await isSiteAdmin(user.email))) return { kind: 'forbidden' };
  return { kind: 'ok' };
}

function gateResponse(check: AdminCheck) {
  if (check.kind === 'session') {
    return NextResponse.json(
      { ok: false, error: 'Session expired — please sign in again.' },
      { status: 401 },
    );
  }
  return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
}

export async function POST(req: NextRequest) {
  const check = await adminCheck();
  if (check.kind !== 'ok') return gateResponse(check);

  const body = await req.json().catch(() => ({} as any));
  const mode = body?.mode === 'apply' ? 'apply' : 'inventory';

  try {
    const report =
      mode === 'apply' ? await applySignatureScrub(prisma) : await inventorySignatureStock(prisma);
    return NextResponse.json({ ok: true, mode, ...report });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Signature scrub failed — see server logs.' },
      { status: 500 },
    );
  }
}
