import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser, getUserAccess, canAccessModule } from '@/lib/serverAuth';

// Pre-launch audit A3: a logbook is always bound to the session user.
// The old unauthenticated branch minted orphan logbooks (userId = null)
// that the signatory routes then treated as anyone's — it is gone.
//
// Missão 4 · F5: criar um logbook exige o entitlement de logbook NO
// SERVIDOR (antes o gate era só o EntitlementGuard no cliente e um
// basic criava logbook chamando a API directamente). A régua é a
// mesma da entrada transversal /app/logbook: com licenceKey, vale o
// logbook DAQUELA licença (canAccessModule '<lic>.logbook' — passe da
// licença ou avulso, que liga a flag em todas); sem licenceKey, vale
// o logbook em QUALQUER licença. Um logbook JÁ existente do próprio
// utilizador é devolvido como antes (regras de propriedade
// preservadas — a criação é o que fica gated, não a leitura do id).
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
    const access = await getUserAccess(user);
    if (!canAccessModule(access, `${licenceKey}.logbook`)) {
      return NextResponse.json(
        { error: 'Logbook is not included in your current plan' },
        { status: 403 },
      );
    }
    const created = await prisma.logbook.create({
      data: { userId: user.id, licenceKey },
    });
    return NextResponse.json({ logbookId: created.id, bound: true });
  }

  const access = await getUserAccess(user);
  const anyLogbook = Object.values(access.licenseEntitlements).some((e) => e.logbook);
  if (!anyLogbook) {
    return NextResponse.json(
      { error: 'Logbook is not included in your current plan' },
      { status: 403 },
    );
  }

  const logbook = await prisma.logbook.create({
    data: { userId: user.id, licenceKey: null },
  });
  return NextResponse.json({ logbookId: logbook.id, bound: true });
}
