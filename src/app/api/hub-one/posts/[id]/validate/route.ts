import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

import {
  canValidatePost,
  getHubProfile,
  getHubUser,
  hubSolutionAuthorFromQuestion,
  hubValidationAwards,
} from '@/lib/hub/server';
import { clearQueueNotifications } from '@/lib/hub/queue';
import { HUB_MONTHLY_POINTED_CAP } from '@/lib/hub/constants';

// POST /api/hub-one/posts/[id]/validate — VALIDAÇÃO FINAL de um post.
// Só moderador (fundador/grant ou admin) ou Aircraft Specialist daquela
// aeronave. Anti-esquema: autor não se valida; quem respondeu não valida;
// quem relatou o caso não valida a solução convertida; teto de 5 eventos
// pontuados por recebedor por mês; tudo fica no ledger.
// SOLUÇÃO: valida direto (direta: 5 pro autor; convertida: 4+1).
// PERGUNTA com a resposta marcada por quem perguntou é só uma NOMEAÇÃO
// (Charles, 2026-11-29: "na hora que eu marquei já foi direto" era o
// defeito) — validar a pergunta É o crédito do especialista: converte
// em solução publicada E valida na mesma transação (prêmio 4+1). Sem
// esse ato, a pergunta marcada não vira solução nem gera ponto.
// Trilha de auditoria: uma validação ANULADA nunca é apagada — ela fica
// no histórico do post (e não conta pro teto); revalidar cria uma linha
// NOVA ao lado dela.
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getHubUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const post = await prisma.hubPost.findUnique({
    where: { id },
    include: {
      validations: true,
      replies: { select: { authorId: true } },
      convertedSolution: { select: { id: true, aircraft: true } },
    },
  });
  if (!post) return NextResponse.json({ ok: false, error: 'Post not found' }, { status: 404 });

  const body = await req.json().catch(() => ({} as any));
  const note = String(body?.note ?? '').trim().slice(0, 500) || null;
  const profile = await getHubProfile(user);
  const replierIds = [...new Set(post.replies.map((r) => r.authorId))];

  if (post.kind === 'question') {
    return creditQuestion({ user, profile, post, replierIds, note });
  }
  const activeValidation = post.validations.find((v) => !v.annulledAt);
  if (activeValidation) {
    return NextResponse.json({ ok: false, error: 'This post is already validated.' }, { status: 409 });
  }

  const check = await canValidatePost(
    user,
    profile,
    { authorId: post.authorId, aircraft: post.aircraft, reporterId: post.reporterId },
    replierIds,
  );
  if (!check.ok) {
    return NextResponse.json({ ok: false, error: check.reason }, { status: 403 });
  }

  // Teto mensal POR RECEBEDOR: quantos eventos DESTE recebedor já
  // geraram pontos neste mês (autor: validações nos posts dele;
  // relator: validações de soluções convertidas dos casos dele).
  // Validações anuladas NÃO contam (o prêmio foi revertido no ledger).
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const isConverted = !!post.sourceQuestionId && !!post.reporterId;
  const [authorPointedThisMonth, reporterPointedThisMonth] = await Promise.all([
    prisma.hubValidation.count({
      where: {
        post: { authorId: post.authorId },
        pointsAwarded: { gt: 0 },
        annulledAt: null,
        createdAt: { gte: monthStart },
      },
    }),
    isConverted
      ? prisma.hubValidation.count({
          where: {
            post: { reporterId: post.reporterId! },
            reporterPointsAwarded: { gt: 0 },
            annulledAt: null,
            createdAt: { gte: monthStart },
          },
        })
      : Promise.resolve(0),
  ]);
  const { authorPoints, reporterPoints } = hubValidationAwards({
    isConverted,
    authorPointedThisMonth,
    reporterPointedThisMonth,
    monthlyCap: HUB_MONTHLY_POINTED_CAP,
  });

  const result = await prisma.$transaction(async (tx) => {
    // A validação anulada (se houver) PERMANECE no histórico — nunca se
    // apaga a trilha; a nova validação é uma linha nova.
    const validation = await tx.hubValidation.create({
      data: {
        postId: post.id,
        validatorId: user.id,
        note,
        pointsAwarded: authorPoints,
        reporterPointsAwarded: reporterPoints,
      },
    });
    if (authorPoints > 0) {
      await tx.hubPointsLedger.create({
        data: {
          userId: post.authorId,
          delta: authorPoints,
          reason: 'VALIDATION_AWARD',
          postId: post.id,
          validationId: validation.id,
          createdBy: user.id,
        },
      });
    }
    if (reporterPoints > 0 && post.reporterId) {
      await tx.hubPointsLedger.create({
        data: {
          userId: post.reporterId,
          delta: reporterPoints,
          reason: 'VALIDATION_AWARD_REPORTER',
          postId: post.id,
          validationId: validation.id,
          createdBy: user.id,
        },
      });
    }
    return validation;
  });

  await clearQueueNotifications(post.id);
  return NextResponse.json({
    ok: true,
    validationId: result.id,
    pointsAwarded: authorPoints,
    reporterPointsAwarded: reporterPoints,
    capped: authorPoints === 0,
  });
}

// ── CRÉDITO DO ESPECIALISTA numa PERGUNTA nomeada ────────────────────
// A marca de quem perguntou é só a nomeação. Este é o ÚNICO caminho que
// converte a pergunta em solução publicada — e já nasce validada, com
// o prêmio 4+1 no ledger, na mesma transação. Elegibilidade: a MESMA
// canValidatePost, aplicada à autoria que a solução TERIA (autor =
// quem respondeu com o conserto; relator = quem perguntou) — quem
// perguntou, quem respondeu ou o autor da resposta não creditam.
async function creditQuestion(args: {
  user: { id: string; email: string; username: string | null };
  profile: Awaited<ReturnType<typeof getHubProfile>>;
  post: {
    id: string;
    aircraft: string;
    status: string;
    winningReplyId: string | null;
    title: string;
    ataChapter: string | null;
    symptom: string;
    investigation: string | null;
    reference: string | null;
    authorId: string;
    convertedSolution: { id: string; aircraft: string } | null;
  };
  replierIds: string[];
  note: string | null;
}) {
  const { user, profile, post, replierIds, note } = args;
  if (post.convertedSolution) {
    return NextResponse.json(
      { ok: false, error: 'This question was already published as a solution.', id: post.convertedSolution.id, aircraft: post.convertedSolution.aircraft },
      { status: 409 },
    );
  }
  if (post.status !== 'resolved' || !post.winningReplyId) {
    return NextResponse.json(
      { ok: false, error: 'This question is not awaiting specialist validation — the person who asked has not marked the answer that worked.' },
      { status: 400 },
    );
  }
  const winningReply = await prisma.hubReply.findUnique({ where: { id: post.winningReplyId } });
  if (!winningReply || winningReply.postId !== post.id) {
    return NextResponse.json({ ok: false, error: 'The winning answer is missing.' }, { status: 400 });
  }
  const { authorId, reporterId } = hubSolutionAuthorFromQuestion(post, winningReply);
  const check = await canValidatePost(
    user,
    profile,
    { authorId, aircraft: post.aircraft, reporterId },
    replierIds,
  );
  if (!check.ok) {
    return NextResponse.json({ ok: false, error: check.reason }, { status: 403 });
  }

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const [authorPointedThisMonth, reporterPointedThisMonth] = await Promise.all([
    prisma.hubValidation.count({
      where: {
        post: { authorId },
        pointsAwarded: { gt: 0 },
        annulledAt: null,
        createdAt: { gte: monthStart },
      },
    }),
    prisma.hubValidation.count({
      where: {
        post: { reporterId },
        reporterPointsAwarded: { gt: 0 },
        annulledAt: null,
        createdAt: { gte: monthStart },
      },
    }),
  ]);
  const { authorPoints, reporterPoints } = hubValidationAwards({
    isConverted: true,
    authorPointedThisMonth,
    reporterPointedThisMonth,
    monthlyCap: HUB_MONTHLY_POINTED_CAP,
  });

  const result = await prisma.$transaction(async (tx) => {
    const solution = await tx.hubPost.create({
      data: {
        aircraft: post.aircraft,
        kind: 'solution',
        status: 'open',
        title: post.title,
        ataChapter: post.ataChapter,
        symptom: post.symptom,
        investigation: post.investigation,
        rootCause: null,
        fix: winningReply.body,
        reference: post.reference,
        authorId,
        reporterId,
        sourceQuestionId: post.id,
      },
    });
    const validation = await tx.hubValidation.create({
      data: {
        postId: solution.id,
        validatorId: user.id,
        note,
        pointsAwarded: authorPoints,
        reporterPointsAwarded: reporterPoints,
      },
    });
    if (authorPoints > 0) {
      await tx.hubPointsLedger.create({
        data: {
          userId: authorId,
          delta: authorPoints,
          reason: 'VALIDATION_AWARD',
          postId: solution.id,
          validationId: validation.id,
          createdBy: user.id,
        },
      });
    }
    if (reporterPoints > 0) {
      await tx.hubPointsLedger.create({
        data: {
          userId: reporterId,
          delta: reporterPoints,
          reason: 'VALIDATION_AWARD_REPORTER',
          postId: solution.id,
          validationId: validation.id,
          createdBy: user.id,
        },
      });
    }
    return { solution, validation };
  });

  await clearQueueNotifications(post.id);
  return NextResponse.json({
    ok: true,
    validationId: result.validation.id,
    solutionId: result.solution.id,
    aircraft: result.solution.aircraft,
    pointsAwarded: authorPoints,
    reporterPointsAwarded: reporterPoints,
    capped: authorPoints === 0,
  });
}
