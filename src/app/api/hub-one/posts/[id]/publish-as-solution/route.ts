import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import {
  canPublishAsSolution,
  getHubProfile,
  getHubUser,
  hubSolutionAuthorFromQuestion,
} from '@/lib/hub/server';

// POST /api/hub-one/posts/[id]/publish-as-solution — converte uma
// Pergunta RESOLVIDA em post de SOLUÇÃO, que entra no fluxo normal de
// validação. Autoria e prêmio: ver o PONTO DE DECISÃO em
// lib/hub/server.ts (autor = quem respondeu com o conserto; relator =
// quem perguntou; validação da convertida divide 5 pontos em 4+1).
// Quem pode: quem perguntou ou moderador. Uma pergunta gera no máximo
// UMA solução convertida (sourceQuestionId é único).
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
  if (question.status !== 'resolved' || !question.winningReplyId) {
    return NextResponse.json(
      { ok: false, error: 'Resolve the question first — mark the answer that worked.' },
      { status: 400 },
    );
  }

  const profile = await getHubProfile(user);
  if (!canPublishAsSolution(user, profile, question)) {
    return NextResponse.json(
      { ok: false, error: 'Only the person who asked, or a moderator, can publish this as a solution.' },
      { status: 403 },
    );
  }

  const winningReply = await prisma.hubReply.findUnique({
    where: { id: question.winningReplyId },
  });
  if (!winningReply || winningReply.postId !== question.id) {
    return NextResponse.json({ ok: false, error: 'The winning answer is missing.' }, { status: 400 });
  }

  const { authorId, reporterId } = hubSolutionAuthorFromQuestion(question, winningReply);
  const solution = await prisma.hubPost.create({
    data: {
      aircraft: question.aircraft,
      kind: 'solution',
      status: 'open',
      title: question.title,
      ataChapter: question.ataChapter,
      symptom: question.symptom,
      investigation: question.investigation,
      // A resposta vencedora É o conserto; a causa raiz, quando não
      // estiver separada, fica nula (a página da solução só mostra a
      // seção quando há texto) e o caso completo mora na pergunta.
      rootCause: null,
      fix: winningReply.body,
      reference: question.reference,
      authorId,
      reporterId,
      sourceQuestionId: question.id,
    },
  });
  return NextResponse.json({ ok: true, id: solution.id, aircraft: solution.aircraft });
}
