import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { isBlobConfigured } from '@/lib/blob';

export const runtime = 'nodejs';

// Admin: CRUD da Biblioteca de Referências (Hangar 101, 2026-11-29).
// A gestão mora no painel admin (/app/admin/library); os PDFs moram
// no Vercel Blob (o upload é client-side, via /upload-token — esta
// rota só guarda os metadados). REGRA DURA do dono: só documento de
// domínio público ou oficialmente redistribuível, sempre a edição
// atual — e a FONTE OFICIAL (sourceUrl) é obrigatória em toda
// entrada, validada aqui no servidor.
// Enquanto o SQL de produção não roda, GET devolve pendingSql e as
// escritas respondem 503 — a página mostra o aviso em vez de quebrar.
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
    { ok: false, pendingSql: true, error: 'Database table pending — run library-prod.sql in Neon first.' },
    { status: 503 },
  );
}

function str(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

function isHttpUrl(s: string): boolean {
  try {
    const u = new URL(s);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

/** URL aponta pra um PDF? (.pdf no caminho, caixa-insensível, query string ok) */
function isPdfUrl(s: string): boolean {
  try {
    return new URL(s).pathname.toLowerCase().endsWith('.pdf');
  } catch {
    return false;
  }
}

/** Nome do arquivo a partir da URL (último segmento do caminho). */
function urlBasename(s: string): string {
  try {
    const parts = new URL(s).pathname.split('/').filter(Boolean);
    if (!parts.length) return '';
    return decodeURIComponent(parts[parts.length - 1]).slice(0, 300);
  } catch {
    return '';
  }
}

function parseDate(v: unknown): Date | null {
  const s = String(v ?? '').trim();
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

function parseIntField(v: unknown, fallback: number): number {
  const n = Number(v);
  return Number.isFinite(n) ? Math.trunc(n) : fallback;
}

/** Valida os campos obrigatórios de uma entrada da biblioteca. */
function validateDoc(body: any, partial: boolean): { error?: string; data?: Record<string, unknown> } {
  const data: Record<string, unknown> = {};

  const assign = (key: string, value: unknown) => {
    if (value !== undefined) data[key] = value;
  };

  if (!partial || body?.title !== undefined) {
    const title = str(body?.title, 300);
    if (!title) return { error: 'Title is required.' };
    data.title = title;
  }
  if (!partial || body?.publisher !== undefined) {
    const publisher = str(body?.publisher, 120);
    if (!publisher) return { error: 'Publisher (regulator) is required.' };
    data.publisher = publisher;
  }
  assign('category', body?.category !== undefined ? str(body.category, 120) : undefined);
  if (!partial || body?.editionLabel !== undefined) {
    const editionLabel = str(body?.editionLabel, 120);
    if (!editionLabel) return { error: 'Edition/version label is required.' };
    data.editionLabel = editionLabel;
  }
  if (!partial || body?.docDate !== undefined) {
    const docDate = parseDate(body?.docDate);
    if (!docDate) return { error: 'Document date is required (YYYY-MM-DD).' };
    data.docDate = docDate;
  }
  assign('description', body?.description !== undefined ? str(body.description, 2000) : undefined);
  if (!partial || body?.fileUrl !== undefined) {
    const fileUrl = str(body?.fileUrl, 1000);
    if (!fileUrl || !isHttpUrl(fileUrl)) {
      return { error: 'A PDF file is required — upload the file first, then save.' };
    }
    // Entrada por LINK DIRETO (decisão do dono, 2026-11-29): a URL tem
    // que apontar pra um PDF de verdade (.pdf no caminho, query string
    // ok). As URLs do Blob também terminam em .pdf (o upload só aceita
    // PDF), então a checagem vale pros dois caminhos.
    if (!isPdfUrl(fileUrl)) {
      return { error: 'The file URL must point to a PDF (.pdf).' };
    }
    data.fileUrl = fileUrl;
  }
  if (!partial || body?.fileName !== undefined) {
    let fileName = str(body?.fileName, 300);
    // Sem nome conhecido (caso típico do link direto), deriva da URL.
    if (!fileName && typeof data.fileUrl === 'string') {
      fileName = urlBasename(data.fileUrl);
    }
    if (!fileName) return { error: 'File name is required (set by the upload).' };
    data.fileName = fileName;
  }
  if (body?.fileSizeBytes !== undefined) {
    data.fileSizeBytes = Math.max(0, parseIntField(body.fileSizeBytes, 0));
  }
  // A fonte oficial é OBRIGATÓRIA — é ela que prova a edição atual e a
  // redistribuição permitida (regra de direitos autorais do dono).
  if (!partial || body?.sourceUrl !== undefined) {
    const sourceUrl = str(body?.sourceUrl, 1000);
    if (!sourceUrl || !isHttpUrl(sourceUrl)) {
      return { error: 'The official source URL is required for every document.' };
    }
    data.sourceUrl = sourceUrl;
  }
  if (body?.verifiedCurrentOn !== undefined) {
    const v = parseDate(body.verifiedCurrentOn);
    if (!v) return { error: 'Verified-current date is invalid.' };
    data.verifiedCurrentOn = v;
  }
  if (body?.sortOrder !== undefined) data.sortOrder = parseIntField(body.sortOrder, 0);
  if (body?.published !== undefined) data.published = !!body.published;

  return { data };
}

export async function GET() {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  const storageConfigured = isBlobConfigured();
  try {
    const docs = await prisma.referenceDoc.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
    return NextResponse.json({ ok: true, pendingSql: false, storageConfigured, docs });
  } catch {
    return NextResponse.json({ ok: true, pendingSql: true, storageConfigured, docs: [] });
  }
}

export async function POST(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const { error, data } = validateDoc(body, false);
  if (error || !data) return NextResponse.json({ ok: false, error: error ?? 'Invalid data.' }, { status: 400 });
  if (data.verifiedCurrentOn === undefined) data.verifiedCurrentOn = new Date();

  try {
    const doc = await prisma.referenceDoc.create({
      data: { ...(data as any), authorEmail: admin.email.toLowerCase() },
    });
    return NextResponse.json({ ok: true, doc });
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

  const { error, data } = validateDoc(body, true);
  if (error || !data) return NextResponse.json({ ok: false, error: error ?? 'Invalid data.' }, { status: 400 });
  if (Object.keys(data).length === 0) {
    return NextResponse.json({ ok: false, error: 'Nothing to update.' }, { status: 400 });
  }
  try {
    const doc = await prisma.referenceDoc.update({ where: { id }, data: data as any });
    return NextResponse.json({ ok: true, doc });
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
    const doc = await prisma.referenceDoc.findUnique({ where: { id }, select: { fileUrl: true } });
    await prisma.referenceDoc.delete({ where: { id } });
    // Limpa o PDF do Blob quando é um arquivo hospedado — entrada por
    // link direto aponta pra editora oficial e não tem o que apagar.
    // Uma falha aqui não pode desfazer a exclusão do cadastro.
    if (doc?.fileUrl && doc.fileUrl.includes('blob.vercel-storage.com') && isBlobConfigured()) {
      try {
        const { del } = await import('@vercel/blob');
        await del(doc.fileUrl);
      } catch {
        /* arquivo órfão no Blob — aceitável */
      }
    }
    return NextResponse.json({ ok: true });
  } catch {
    return pendingSql();
  }
}
