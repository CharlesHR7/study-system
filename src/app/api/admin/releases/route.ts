import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { prisma } from '@/lib/prisma';
import {
  broadcastReleaseNotice,
  countAllUsers,
  isValidReleaseSlug,
  listReleaseBroadcasts,
} from '@/lib/notifications';

export const runtime = 'nodejs';

// Admin: avisos de novidade (broadcast) pra caixa de correspondência de
// TODOS os usuários — canal pré-autorizado pelo dono (Charles,
// 2/dez/2026, 23:42): deploy com mudança visível publica sozinho o
// aviso. A gestão mora no painel admin (/app/admin/releases); o disparo
// em si é o helper broadcastReleaseNotice (ids determinísticos
// release_<slug>_<userId> — re-disparar nunca duplica). Conteúdo do
// aviso SEMPRE em inglês, como os demais snapshots da caixa.
async function adminUser() {
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return null;
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return null;
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user || !(await isSiteAdmin(user.email))) return null;
  return user;
}

function pendingSql() {
  return NextResponse.json(
    { ok: false, pendingSql: true, error: 'Database table pending — the AppNotification table does not exist yet.' },
    { status: 503 },
  );
}

export async function GET() {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  try {
    const [userCount, releases] = await Promise.all([countAllUsers(), listReleaseBroadcasts()]);
    return NextResponse.json({
      ok: true,
      pendingSql: false,
      userCount,
      releases: releases.map((r) => ({
        slug: r.slug,
        title: r.title,
        recipients: r.recipients,
        firstSentAt: r.firstSentAt.toISOString(),
      })),
    });
  } catch {
    return NextResponse.json({ ok: true, pendingSql: true, userCount: 0, releases: [] });
  }
}

export async function POST(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const slug = String(body?.slug ?? '').trim().toLowerCase();
  const title = String(body?.title ?? '').trim().slice(0, 160);
  const text = String(body?.body ?? '').trim().slice(0, 600);

  if (!isValidReleaseSlug(slug)) {
    return NextResponse.json(
      { ok: false, error: 'Slug must be lowercase letters, digits and hyphens (max 64).' },
      { status: 400 },
    );
  }
  if (!title || !text) {
    return NextResponse.json({ ok: false, error: 'Title and body are required.' }, { status: 400 });
  }
  try {
    const result = await broadcastReleaseNotice({ slug, title, body: text });
    return NextResponse.json({ ok: true, slug, ...result });
  } catch {
    return pendingSql();
  }
}
