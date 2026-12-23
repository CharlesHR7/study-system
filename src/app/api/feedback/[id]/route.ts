import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/serverAuth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import {
  addCaseMessage,
  claimUnboundCasesForUser,
  listCaseMessages,
  loadCase,
  setCaseStatus,
} from '@/lib/supportCases';
import { sendOwnerCaseAlertMail } from '@/lib/supportMail';

// Um caso da caixa de suporte (22/dez/2026):
//  GET  — o fio completo (mensagem original + respostas). Admin vê
//         qualquer caso; o cliente vê SÓ os seus (userId da sessão).
//  POST — resposta DO CLIENTE no próprio caso: entra no fio, o caso
//         volta a NEW (precisa de atenção outra vez) e o dono é
//         avisado por e-mail, como num caso novo.

async function canSee(user: { id: string; email: string } | null, caseUserId: string | null) {
  if (!user) return false;
  if (caseUserId && caseUserId === user.id) return true;
  return isSiteAdmin(user.email);
}

export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const user = await getSessionUser().catch(() => null);
  // Reclamação (23/dez/2026): uma ligação directa ao caso (do e-mail
  // de confirmação, p.ex.) também reclama os casos sem dono com o
  // e-mail desta conta ANTES da verificação de propriedade — um caso
  // público antigo do próprio cliente abre em vez de dar 403.
  if (user) await claimUnboundCasesForUser(user);
  const kase = await loadCase(id).catch(() => null);
  if (!kase) {
    return NextResponse.json({ ok: false, error: 'Case not found' }, { status: 404 });
  }
  if (!(await canSee(user, kase.userId))) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }
  const messages = await listCaseMessages(id);
  return NextResponse.json({
    ok: true,
    case: {
      id: kase.id,
      ref: kase.ref,
      createdAt: kase.createdAt,
      type: kase.type,
      status: kase.status,
      userId: kase.userId,
      userEmail: kase.userEmail,
      username: kase.username,
      questionId: kase.questionId,
      licence: kase.licence,
      examDate: kase.examDate,
      passed: kase.passed,
      score: kase.score,
      topicsSeen: kase.topicsSeen,
      missingTopics: kase.missingTopics,
      message: kase.message,
      category: kase.category,
      contactEmail: kase.contactEmail,
      lang: kase.lang,
    },
    messages,
  });
}

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const user = await getSessionUser().catch(() => null);
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Login required' }, { status: 401 });
  }
  const body = await req.json().catch(() => ({} as any));
  const text = String(body?.message ?? '').trim().slice(0, 10000);
  if (text.length < 1) {
    return NextResponse.json({ ok: false, error: 'Message is required' }, { status: 400 });
  }
  // Reclamação (23/dez/2026): como no GET — responder a um caso
  // público antigo com o e-mail desta conta liga-o primeiro, e a
  // verificação de propriedade abaixo já o vê como do cliente.
  await claimUnboundCasesForUser(user);
  const existing = await prisma.feedback.findUnique({
    where: { id },
    select: { id: true, userId: true },
  });
  if (!existing) {
    return NextResponse.json({ ok: false, error: 'Case not found' }, { status: 404 });
  }
  if (existing.userId !== user.id) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }
  const stored = await addCaseMessage(id, 'customer', text);
  // A resposta do cliente faz o caso ressurgir como novo.
  await setCaseStatus(id, 'NEW').catch(() => undefined);
  const kase = await loadCase(id).catch(() => null);
  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://hangar101.app';
  const alert = await sendOwnerCaseAlertMail({
    ref: kase?.ref ?? id,
    category: kase?.category ?? 'outro',
    fromEmail: user.email,
    message: text,
    caseUrl: `${base}/app/admin/feedback`,
    customerReply: true,
  });
  if (!alert.ok) console.error('[api/feedback/[id]] owner alert failed:', alert.error);
  const messages = await listCaseMessages(id);
  return NextResponse.json({ ok: true, stored, status: 'NEW', messages });
}
