import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({} as any));
  const licenceKey =
    String(body?.licenceKey ?? '').trim().toLowerCase() || null;

  // Resolve o usuário logado pela sessão assinada (mesmo padrão das rotas de entitlements)
  let userId: string | null = null;
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (sessionId) {
    const session = await prisma.session.findUnique({ where: { id: sessionId } });
    if (session && session.expiresAt.getTime() >= Date.now()) {
      userId = session.userId;
    }
  }

  // Logado + licença conhecida: um logbook por usuário/licença, pra sempre
  if (userId && licenceKey) {
    const existing = await prisma.logbook.findFirst({
      where: { userId, licenceKey },
    });
    if (existing) {
      return NextResponse.json({ logbookId: existing.id, bound: true });
    }
    const created = await prisma.logbook.create({ data: { userId, licenceKey } });
    return NextResponse.json({ logbookId: created.id, bound: true });
  }

  // Sem sessão (fluxo dev/legado): cria avulso
  const logbook = await prisma.logbook.create({ data: { licenceKey } });
  return NextResponse.json({ logbookId: logbook.id, bound: false });
}
