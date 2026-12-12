import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/serverAuth';

// Pre-launch audit A3: a logbook is always bound to the session user.
// The old unauthenticated branch minted orphan logbooks (userId = null)
// that the signatory routes then treated as anyone's — it is gone.
//
// Modelo do dono (correção 12/dez/2026): criar o logbook e REGISTAR
// tarefas é do GRATUITO — qualquer conta registada cria o seu, sem
// passe. Isto substitui o gate F5 (Missão 4), que exigia o
// entitlement de logbook na criação e trancava o basic fora do módulo
// inteiro. O que continua a exigir passe é só: imprimir, adicionar o
// mecânico signatário e pedir assinaturas — gated nas rotas próprias
// (signatories/*, signatory/*, sign-request/create) via
// canUseLogbookFeatures. Um logbook JÁ existente do próprio
// utilizador é devolvido como antes (regras de propriedade
// preservadas) — quem cancelou mantém o logbook visível e os registos.
export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => ({} as any));
  const licenceKey =
    String(body?.licenceKey ?? '').trim().toLowerCase() || null;

  // Um logbook por usuário/licença, pra sempre
  if (licenceKey) {
    const existing = await prisma.logbook.findFirst({
      where: { userId: user.id, licenceKey },
    });
    if (existing) {
      return NextResponse.json({ logbookId: existing.id, bound: true });
    }
    const created = await prisma.logbook.create({
      data: { userId: user.id, licenceKey },
    });
    return NextResponse.json({ logbookId: created.id, bound: true });
  }

  const logbook = await prisma.logbook.create({
    data: { userId: user.id, licenceKey: null },
  });
  return NextResponse.json({ logbookId: logbook.id, bound: true });
}
