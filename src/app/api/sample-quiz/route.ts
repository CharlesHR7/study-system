import { NextRequest, NextResponse } from 'next/server';

import { checkSampleAnswer, getSampleQuestions } from '@/lib/sampleQuiz.server';

// Quiz público de amostra AME (sem registo, sem sessão):
//  - GET  → 10 questões sorteadas do banco próprio da amostra (30),
//           SEM respostas nem explicações. Sem cache: cada tentativa
//           é um sorteio novo.
//  - POST → verifica UMA resposta no servidor e devolve o feedback
//           (certo/errado + explicação + refutação da opção escolhida).
// As respostas do banco nunca são servidas em bloco ao cliente.

export async function GET() {
  const questions = await getSampleQuestions();
  return NextResponse.json(
    { ok: true, questions },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({} as any));
  const questionId = String(body?.questionId ?? '').trim();
  const optionId = String(body?.optionId ?? '').trim().toUpperCase();

  if (!questionId || !['A', 'B', 'C', 'D'].includes(optionId)) {
    return NextResponse.json({ ok: false, error: 'Invalid answer' }, { status: 400 });
  }

  const result = await checkSampleAnswer(questionId, optionId);
  if (!result) {
    return NextResponse.json({ ok: false, error: 'Unknown question' }, { status: 404 });
  }

  return NextResponse.json({ ok: true, ...result });
}
