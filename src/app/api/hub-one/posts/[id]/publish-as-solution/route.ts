import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import { getHubUser } from '@/lib/hub/server';

// POST /api/hub-one/posts/[id]/publish-as-solution — FECHADO como ação
// direta (Charles, 2026-11-29). A marca de quem perguntou virou só uma
// NOMEAÇÃO: a conversão em solução publicada acontece EXCLUSIVAMENTE
// no crédito do especialista (POST .../validate numa pergunta marcada
// converte + valida na mesma transação). Esta rota permanece só pra
// responder com verdade a clientes antigos: se já houve conversão,
// devolve o destino; senão, explica o fluxo novo.
export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const question = await prisma.hubPost.findUnique({
    where: { id },
    include: { convertedSolution: { select: { id: true, aircraft: true } } },
  });
  if (!question) return NextResponse.json({ ok: false, error: 'Post not found' }, { status: 404 });
  if (question.kind !== 'question') {
    return NextResponse.json({ ok: false, error: 'Only questions can be published as solutions.' }, { status: 400 });
  }
  if (question.convertedSolution) {
    return NextResponse.json(
      {
        ok: false,
        error: 'This question was already published as a solution.',
        id: question.convertedSolution.id,
        aircraft: question.convertedSolution.aircraft,
      },
      { status: 409 },
    );
  }
  return NextResponse.json(
    {
      ok: false,
      error: 'Publishing now happens through specialist validation: when the answer is marked, the question waits in the validation queue, and the specialist credit publishes it as a validated solution.',
    },
    { status: 403 },
  );
}
