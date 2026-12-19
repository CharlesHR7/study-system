import { prisma } from '@/lib/prisma';
import { getAdminUser } from '@/lib/serverAuth';
import { HISTORY_CATEGORIES, validHistoryLine, cleanManufacturer } from '@/lib/history';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

// Admin: CRUD das entradas da linha do tempo (History of Aviation —
// Hangar 101, 2026-11-29). Fabricantes e aeronaves em ordem
// cronológica; conteúdo SEMPRE em inglês (regra do Charles). A gestão
// mora no painel admin (/app/admin/history). Enquanto o SQL de
// produção não roda, GET devolve pendingSql e as escritas respondem
// 503 — a página mostra o aviso em vez de quebrar.
// F9 (Missão 4): adminUser() era uma cópia byte-idêntica em 7 rotas
// admin — agora é o helper partilhado getAdminUser (serverAuth):
// sessão→BD→expiração→isSiteAdmin. Os chamadores usam só o gate e
// admin.email, que é o que o helper devolve.
const adminUser = getAdminUser;

const CATEGORIES: readonly string[] = HISTORY_CATEGORIES;

function pendingSql() {
  return NextResponse.json(
    { ok: false, pendingSql: true, error: 'Database setup pending — run editorial-prod.sql (and history-fase1-prod.sql for the line/manufacturer columns, history-from-manual-prod.sql for the fromManual column) in Neon first.' },
    { status: 503 },
  );
}

/** Campo de imagem opcional: string vazia vira null (sem imagem). */
function imageField(v: unknown, max: number): string | null {
  const s = String(v ?? '').trim().slice(0, max);
  return s ? s : null;
}

/** "From the manual" opcional: vazio vira null (sem secção), teto 40000. */
function fromManualField(v: unknown): string | null {
  const s = String(v ?? '').trim().slice(0, 40000);
  return s ? s : null;
}

export async function GET() {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  try {
    const entries = await prisma.historyEntry.findMany({
      orderBy: [{ year: 'asc' }, { createdAt: 'asc' }],
    });
    return NextResponse.json({ ok: true, pendingSql: false, entries });
  } catch {
    return NextResponse.json({ ok: true, pendingSql: true, entries: [] });
  }
}

export async function POST(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const year = Number(body?.year);
  const title = String(body?.title ?? '').trim().slice(0, 200);
  const text = String(body?.body ?? '').trim().slice(0, 20000);
  const fromManual = fromManualField(body?.fromManual);
  const imageUrl = imageField(body?.imageUrl, 500);
  const imageCaption = imageField(body?.imageCaption, 1000);
  const category = CATEGORIES.includes(body?.category) ? body.category : 'event';
  const line = validHistoryLine(body?.line);
  const manufacturer = cleanManufacturer(body?.manufacturer);
  const published = !!body?.published;
  if (!Number.isInteger(year) || year < 0 || year > 3000) {
    return NextResponse.json({ ok: false, error: 'A valid year is required.' }, { status: 400 });
  }
  if (!title || !text) {
    return NextResponse.json({ ok: false, error: 'Title and body are required.' }, { status: 400 });
  }
  try {
    const entry = await prisma.historyEntry.create({
      data: { year, category, title, body: text, fromManual, imageUrl, imageCaption, line, manufacturer, published, authorEmail: admin.email.toLowerCase() },
    });
    return NextResponse.json({ ok: true, entry });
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
  if (body?.year !== undefined) {
    const year = Number(body.year);
    if (!Number.isInteger(year) || year < 0 || year > 3000) {
      return NextResponse.json({ ok: false, error: 'A valid year is required.' }, { status: 400 });
    }
    data.year = year;
  }
  if (body?.title !== undefined) data.title = String(body.title).trim().slice(0, 200);
  if (body?.body !== undefined) data.body = String(body.body).trim().slice(0, 20000);
  if (body?.fromManual !== undefined) data.fromManual = fromManualField(body.fromManual);
  if (body?.imageUrl !== undefined) data.imageUrl = imageField(body.imageUrl, 500);
  if (body?.imageCaption !== undefined) data.imageCaption = imageField(body.imageCaption, 1000);
  if (body?.category !== undefined && CATEGORIES.includes(body.category)) data.category = body.category;
  if (body?.line !== undefined) data.line = validHistoryLine(body.line);
  if (body?.manufacturer !== undefined) data.manufacturer = cleanManufacturer(body.manufacturer);
  if (body?.published !== undefined) data.published = !!body.published;
  if (Object.keys(data).length === 0) {
    return NextResponse.json({ ok: false, error: 'Nothing to update.' }, { status: 400 });
  }
  try {
    const entry = await prisma.historyEntry.update({ where: { id }, data });
    return NextResponse.json({ ok: true, entry });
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
    await prisma.historyEntry.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return pendingSql();
  }
}
