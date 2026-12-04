import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminUser } from '@/lib/serverAuth';

export const runtime = 'nodejs';

// Admin: lista de disputas bancárias (chargebacks) — política do
// dono, 4/dez/2026. SOMENTE LEITURA: quem apresenta provas e decide é
// o dono no dashboard do Stripe; esta rota só expõe o registo que o
// webhook mantém (tabela Dispute) pra página /app/admin/disputes.
// O produto vem da compra casada (Dispute.purchaseId é campo simples,
// sem relação no schema — a junção é feita aqui pelos ids).
// Defensivo como o resto da casa: enquanto o SQL da tabela Dispute
// não for colado no Neon, devolve { ok:false, pending:true } e a
// página mostra o aviso de setup em vez de uma lista vazia falsa.
export async function GET() {
  const user = await getAdminUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }
  try {
    const disputes = await prisma.dispute.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: { user: { select: { email: true, username: true } } },
    });
    const purchaseIds = [...new Set(disputes.map((d) => d.purchaseId).filter(Boolean))] as string[];
    const purchases =
      purchaseIds.length > 0
        ? await prisma.purchase.findMany({
            where: { id: { in: purchaseIds } },
            select: { id: true, productKey: true, planType: true },
          })
        : [];
    const productById = new Map(purchases.map((p) => [p.id, p]));
    const items = disputes.map((d) => ({
      id: d.id,
      stripeDisputeId: d.stripeDisputeId,
      status: d.status,
      reason: d.reason,
      amountCents: d.amountCents,
      currency: d.currency,
      stripeChargeId: d.stripeChargeId,
      suspendedAt: d.suspendedAt,
      resolvedAt: d.resolvedAt,
      createdAt: d.createdAt,
      user: d.user,
      productKey: d.purchaseId ? (productById.get(d.purchaseId)?.productKey ?? null) : null,
      planType: d.purchaseId ? (productById.get(d.purchaseId)?.planType ?? null) : null,
    }));
    return NextResponse.json({ ok: true, items });
  } catch {
    return NextResponse.json({ ok: false, pending: true, items: [] });
  }
}
