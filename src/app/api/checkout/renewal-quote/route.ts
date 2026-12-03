import { NextRequest, NextResponse } from 'next/server';
import { getSessionUserId } from '@/lib/serverAuth';
import { getStripe, LICENCE_PRICE_ENV } from '@/lib/stripe';
import { resolveRenewal } from '@/lib/upgradeServer';

// RENOVAÇÃO SOMA TEMPO, COM AVISO (correcção do dono, 3/dez/2026,
// 16:00): as datas do aviso, ANTES de pagar. A revisão de compra
// mostra ao utilizador, por licença coberta com passe activo: activo
// até <fim actual>; esta compra soma a duração; novo fim <novo fim>.
// Tudo calculado AQUI, no servidor, das linhas reais — e com a mesma
// função pura que a concessão do webhook usa, para o aviso ser
// exactamente o que vai ser gravado. Sem aviso, sem venda: a página
// exige a confirmação do utilizador quando este quote diz isRenewal.
export async function GET(req: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ ok: false, error: 'Payments are not configured yet' }, { status: 501 });
  }

  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const product = String(req.nextUrl.searchParams.get('product') ?? '');
  const envName = LICENCE_PRICE_ENV[product];
  const priceId = envName ? process.env[envName] : undefined;
  if (!priceId || product === 'logbook') {
    return NextResponse.json({ ok: false, error: 'Invalid product' }, { status: 400 });
  }

  const renewal = await resolveRenewal(userId, product);
  if (!renewal.isRenewal) {
    return NextResponse.json({ ok: true, isRenewal: false });
  }

  return NextResponse.json({
    ok: true,
    isRenewal: true,
    months: renewal.months,
    items: renewal.items.map((i) => ({
      licence: i.licence,
      currentEnd: new Date(i.currentEndMs).toISOString(),
      newEnd: new Date(i.newEndMs).toISOString(),
    })),
  });
}
