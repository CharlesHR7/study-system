import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { sendModeratorInvite } from '@/lib/moderatorInvite';
import { GRANT_PRODUCT_KEYS, parseGrantProducts } from '@/lib/grants';

export const runtime = 'nodejs';

// Admin: concede, lista e revoga acessos de validador — agora com ESCOPO
// por produto (extensão 3 do painel) e visibilidade de atividade por
// pessoa (extensão 4). products NULL = concessão plena (legado).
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

export async function GET() {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  let grants: any[];
  let pendingSql = false;
  try {
    grants = await prisma.reviewerGrant.findMany({ orderBy: { createdAt: 'desc' } });
  } catch {
    // Coluna products ainda não existe (SQL pendente): lista sem o escopo.
    pendingSql = true;
    const rows = await prisma.$queryRaw<any[]>`
      SELECT "id","email","userId","note","grantedBy","expiresAt","revokedAt","createdAt"
      FROM "ReviewerGrant" ORDER BY "createdAt" DESC`;
    grants = rows.map((r) => ({ ...r, products: null }));
  }

  // Atividade por pessoa (extensão 4): conta (criação) + último login
  // (sessão mais recente). NÃO existe atividade de estudo no servidor —
  // o progresso de estudo é local ao aparelho; a lista mostra criação da
  // conta e idade da concessão, e o front diz isso com todas as letras.
  const emails = [...new Set(grants.map((g) => g.email.toLowerCase()))];
  const people = new Map<string, { username: string | null; accountCreatedAt: string; lastLoginAt: string | null }>();
  for (const email of emails) {
    const u = await prisma.user.findUnique({
      where: { email },
      select: { id: true, username: true, createdAt: true },
    });
    if (!u) continue;
    const last = await prisma.session.findFirst({
      where: { userId: u.id },
      orderBy: { createdAt: 'desc' },
      select: { createdAt: true },
    });
    people.set(email, {
      username: u.username,
      accountCreatedAt: u.createdAt.toISOString(),
      lastLoginAt: last?.createdAt.toISOString() ?? null,
    });
  }

  return NextResponse.json({
    ok: true,
    pendingSql,
    productKeys: GRANT_PRODUCT_KEYS,
    grants: grants.map((g) => ({
      ...g,
      productsList: parseGrantProducts(g.products ?? null),
      person: people.get(g.email.toLowerCase()) ?? null,
    })),
  });
}

export async function POST(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

  const body = await req.json().catch(() => ({} as any));
  const email = String(body?.email ?? '').trim().toLowerCase();
  if (!email || !email.includes('@')) {
    return NextResponse.json({ ok: false, error: 'Valid email is required' }, { status: 400 });
  }
  const days = Math.min(365, Math.max(1, Number(body?.days ?? 30) || 30));
  const note = body?.note ? String(body.note).slice(0, 200) : null;

  // Escopo: body.products ausente/null = plena (legado). Array = escopo —
  // precisa de ≥1 chave válida; qualquer chave desconhecida é rejeitada.
  let productsJson: string | null = null;
  if (body?.products != null) {
    if (!Array.isArray(body.products)) {
      return NextResponse.json({ ok: false, error: 'products must be an array or null' }, { status: 400 });
    }
    const keys: string[] = Array.from(new Set<string>(body.products.map((k: unknown) => String(k))));
    const invalid = keys.filter((k) => !GRANT_PRODUCT_KEYS.includes(k));
    if (invalid.length > 0) {
      return NextResponse.json({ ok: false, error: `Unknown product keys: ${invalid.join(', ')}` }, { status: 400 });
    }
    if (keys.length === 0) {
      return NextResponse.json({ ok: false, error: 'Pick at least one product, or grant full access.' }, { status: 400 });
    }
    productsJson = JSON.stringify(keys);
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  let grant: any;
  try {
    grant = await prisma.reviewerGrant.create({
      data: {
        email,
        userId: existing?.id ?? null,
        note,
        grantedBy: admin.email,
        expiresAt: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
        products: productsJson,
      },
    });
  } catch {
    // Sem a coluna products (SQL pendente), só a concessão plena grava.
    if (productsJson != null) {
      return NextResponse.json(
        { ok: false, error: 'Scoped grants need the database step first (products column pending). Full-access grants still work.' },
        { status: 503 },
      );
    }
    const rows = await prisma.$queryRaw<any[]>`
      INSERT INTO "ReviewerGrant" ("id","email","userId","note","grantedBy","expiresAt","createdAt")
      VALUES (${'rg' + Math.random().toString(36).slice(2, 12)}, ${email}, ${existing?.id ?? null}, ${note}, ${admin.email}, ${new Date(Date.now() + days * 24 * 60 * 60 * 1000)}, ${new Date()})
      RETURNING *`;
    grant = rows[0];
  }

  // O convite de moderador é a mensagem da concessão PLENA (fundador).
  // Concessão com escopo é acesso a produto — sem convite de moderador.
  if (productsJson == null) {
    const invite = await sendModeratorInvite(grant.email, grant.expiresAt);
    return NextResponse.json({ ok: true, grant, inviteSent: invite.ok, inviteError: invite.ok ? undefined : invite.error });
  }
  return NextResponse.json({ ok: true, grant, inviteSent: false });
}

export async function DELETE(req: NextRequest) {
  const admin = await adminUser();
  if (!admin) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  const id = req.nextUrl.searchParams.get('id');
  const email = req.nextUrl.searchParams.get('email')?.trim().toLowerCase();
  if (id) {
    await prisma.reviewerGrant.update({ where: { id }, data: { revokedAt: new Date() } });
    return NextResponse.json({ ok: true });
  }
  if (email) {
    // Revogação por PESSOA (extensão 4): derruba todas as concessões
    // ativas daquele e-mail de uma vez — é a poda de quem não está ativo.
    const res = await prisma.reviewerGrant.updateMany({
      where: { email, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return NextResponse.json({ ok: true, revoked: res.count });
  }
  return NextResponse.json({ ok: false, error: 'id or email is required' }, { status: 400 });
}
