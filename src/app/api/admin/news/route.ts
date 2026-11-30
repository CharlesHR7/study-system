import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';

export const runtime = 'nodejs';

// Admin: CRUD das notícias editoriais (Aviation News — Hangar 101,
// 2026-11-29). Conteúdo SEMPRE em inglês (regra do Charles); a gestão
// mora no painel admin (/app/admin/news). Enquanto o SQL de produção
// não roda, GET devolve pendingSql e as escritas respondem 503 — a
// página mostra o aviso em vez de quebrar.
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
    { ok: false, pendingSql: true, error: 'Database table pending — run editorial-prod.sql in Neon first.' },
    { status: 503 },
  );
}

/** Campo de imagem opcional: string vazia vira null (sem imagem). */
function imageField(v: unknown, max: number): string | null {
  const s = String(v ?? '').trim().slice(0, max);
  return s ? s : null;
}

export async function GET() {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  try {
    const posts = await prisma.newsPost.findMany({
      orderBy: [{ createdAt: 'desc' }],
    });
    return NextResponse.json({ ok: true, pendingSql: false, posts });
  } catch {
    return NextResponse.json({ ok: true, pendingSql: true, posts: [] });
  }
}

export async function POST(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const title = String(body?.title ?? '').trim().slice(0, 200);
  const text = String(body?.body ?? '').trim().slice(0, 20000);
  const imageUrl = imageField(body?.imageUrl, 500);
  const imageCaption = imageField(body?.imageCaption, 1000);
  const published = !!body?.published;
  if (!title || !text) {
    return NextResponse.json({ ok: false, error: 'Title and body are required.' }, { status: 400 });
  }
  try {
    const post = await prisma.newsPost.create({
      data: {
        title,
        body: text,
        imageUrl,
        imageCaption,
        published,
        publishedAt: published ? new Date() : null,
        authorEmail: admin.email.toLowerCase(),
      },
    });
    return NextResponse.json({ ok: true, post });
  } catch {
    return pendingSql();
  }
}

export async function PATCH(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const id = String(body?.id ?? '').trim();
  if (!id) return NextResponse.json({ ok: false, error: 'id is required.' }, { status: 400 });

  const data: Record<string, unknown> = {};
  if (body?.title !== undefined) data.title = String(body.title).trim().slice(0, 200);
  if (body?.body !== undefined) data.body = String(body.body).trim().slice(0, 20000);
  if (body?.imageUrl !== undefined) data.imageUrl = imageField(body.imageUrl, 500);
  if (body?.imageCaption !== undefined) data.imageCaption = imageField(body.imageCaption, 1000);
  if (body?.published !== undefined) {
    data.published = !!body.published;
    // Carimba a data na primeira publicação; republicar mantém a original.
    const current = await prisma.newsPost.findUnique({ where: { id }, select: { publishedAt: true } }).catch(() => null);
    if (data.published && !current?.publishedAt) data.publishedAt = new Date();
  }
  if (Object.keys(data).length === 0) {
    return NextResponse.json({ ok: false, error: 'Nothing to update.' }, { status: 400 });
  }
  try {
    const post = await prisma.newsPost.update({ where: { id }, data });
    return NextResponse.json({ ok: true, post });
  } catch {
    return pendingSql();
  }
}

export async function DELETE(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const id = req.nextUrl.searchParams.get('id')?.trim();
  if (!id) return NextResponse.json({ ok: false, error: 'id is required.' }, { status: 400 });
  try {
    await prisma.newsPost.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return pendingSql();
  }
}
