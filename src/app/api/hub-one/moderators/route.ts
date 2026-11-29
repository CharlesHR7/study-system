import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { getHubProfile, getHubUser } from '@/lib/hub/server';

export const runtime = 'nodejs';

/**
 * Nomeação de moderadores do Hub (governança — Charles, 2026-11-29):
 * - Quem nomeia: moderadores FUNDADORES (os 8 do ReviewerGrant) e o Admin.
 * - Quem pode ser nomeado: quem já é Especialista em ≥1 aeronave.
 * - Toda nomeação e revogação fica registrada (quem, quem, quando) na
 *   tabela HubModerator.
 * - Revogação: o Admin pode revogar qualquer um, a qualquer momento;
 *   um fundador pode revogar quem ele mesmo nomeou.
 */
export async function POST(req: Request) {
  const user = await getHubUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const profile = await getHubProfile(user);

  const body = await req.json().catch(() => null);
  const action = typeof body?.action === 'string' ? body.action : '';

  if (action === 'appoint') {
    if (!profile.isFoundingModerator) {
      return NextResponse.json(
        { ok: false, error: 'Only founding moderators and the Admin can appoint moderators.' },
        { status: 403 },
      );
    }
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!email) {
      return NextResponse.json({ ok: false, error: 'Missing email.' }, { status: 400 });
    }
    const target = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true },
    });
    if (!target) {
      return NextResponse.json({ ok: false, error: 'No account with that email.' }, { status: 404 });
    }
    const targetProfile = await getHubProfile({ id: target.id, email: target.email });
    if (targetProfile.specialistAircraft.length < 1) {
      return NextResponse.json(
        { ok: false, error: 'A new moderator must already be a Specialist in at least one aircraft.' },
        { status: 400 },
      );
    }
    const existing = await prisma.hubModerator.findUnique({ where: { userId: target.id } });
    if (existing && !existing.revokedAt) {
      return NextResponse.json({ ok: true, id: existing.id, already: true });
    }
    if (existing) {
      // Re-nomeação: limpa a revogação e registra o novo nomeador.
      await prisma.hubModerator.update({
        where: { id: existing.id },
        data: {
          email: target.email,
          appointedBy: user.id,
          appointedAt: new Date(),
          revokedAt: null,
          revokedBy: null,
        },
      });
      return NextResponse.json({ ok: true, id: existing.id, reappointed: true });
    }
    const created = await prisma.hubModerator.create({
      data: { userId: target.id, email: target.email, appointedBy: user.id },
      select: { id: true },
    });
    return NextResponse.json({ ok: true, id: created.id });
  }

  if (action === 'revoke') {
    const id = typeof body?.id === 'string' ? body.id : '';
    const row = id ? await prisma.hubModerator.findUnique({ where: { id } }) : null;
    if (!row || row.revokedAt) {
      return NextResponse.json({ ok: false, error: 'Appointment not found or already revoked.' }, { status: 404 });
    }
    const canRevoke = profile.isAdmin || row.appointedBy === user.id;
    if (!canRevoke) {
      return NextResponse.json(
        { ok: false, error: 'Only the Admin — or the founder who appointed — can revoke this moderator.' },
        { status: 403 },
      );
    }
    await prisma.hubModerator.update({
      where: { id },
      data: { revokedAt: new Date(), revokedBy: user.id },
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: false, error: 'Unknown action.' }, { status: 400 });
}
