import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/serverAuth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { notifyFeedbackHandled } from '@/lib/notifications';
import {
  caseRef,
  defaultCategoryForFeedbackType,
  normalizeCaseStatus,
  supportCategoryOrNull,
} from '@/lib/feedbackAdmin';
import { normalizeMailLang } from '@/lib/supportMailText';
import { sendCaseConfirmationMail, sendOwnerCaseAlertMail } from '@/lib/supportMail';
import { bindCaseBySenderEmail, getCaseMetaMap, setCaseMeta } from '@/lib/supportCases';

const TYPES = ['QUESTION_REPORT', 'EXAM_REPORT', 'GENERAL'];

// F9 (Missão 4): resolução de sessão partilhada (getSessionUser) — os
// chamadores usam só id/email. (Antes: currentUser() inline idêntico.)
const currentUser = getSessionUser;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({} as any));
  const type = String(body?.type ?? '');
  if (!TYPES.includes(type)) {
    return NextResponse.json({ ok: false, error: 'Invalid type' }, { status: 400 });
  }
  const message = String(body?.message ?? '').trim();
  const topicsSeen = String(body?.topicsSeen ?? '').trim();
  const missingTopics = String(body?.missingTopics ?? '').trim();
  if (!message && !topicsSeen && !missingTopics) {
    return NextResponse.json({ ok: false, error: 'Message is required' }, { status: 400 });
  }

  const user = await currentUser();

  const fb = await prisma.feedback.create({
    data: {
      type,
      userId: user?.id ?? null,
      questionId: body?.questionId ? String(body.questionId).slice(0, 80) : null,
      licence: body?.licence ? String(body.licence).slice(0, 20) : null,
      examDate: body?.examDate ? String(body.examDate).slice(0, 20) : null,
      passed: typeof body?.passed === 'boolean' ? body.passed : null,
      score: body?.score ? String(body.score).slice(0, 20) : null,
      topicsSeen: topicsSeen || null,
      missingTopics: missingTopics || null,
      message: message || '(exam report)',
    },
  });

  // Caixa de suporte (22/dez/2026): o envio interno também é um
  // CASO — categoria (a do formulário; sem ela, a da natureza do
  // envio: report de questão nasce 'conteudo'), meta gravada
  // fail-soft, confirmação escrita ao cliente e alerta ao dono,
  // como nos formulários públicos. Tudo fail-soft depois da
  // gravação: o envio nunca parte por causa dos e-mails.
  const ref = caseRef(fb.id);
  const lang = normalizeMailLang(body?.lang);
  const category =
    supportCategoryOrNull(body?.category) ??
    defaultCategoryForFeedbackType(type, !!fb.questionId);
  // Remetente: a conta da sessão quando existe; sem sessão, o e-mail
  // que o corpo traga (chamadores públicos desta rota). Ligação à
  // conta (23/dez/2026): sem sessão, um e-mail que coincida com uma
  // conta existente liga o caso a essa conta à nascença — com
  // sessão, a conta da sessão já é o dono e manda ela.
  const bodyEmail =
    typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const senderEmail = user?.email ?? (bodyEmail || null);
  await setCaseMeta(fb.id, { category, email: senderEmail, lang });
  if (!user && senderEmail) {
    await bindCaseBySenderEmail(fb.id, senderEmail);
  }
  if (user) {
    const confirm = await sendCaseConfirmationMail({
      to: user.email,
      ref,
      category,
      message: fb.message,
      lang,
    });
    if (!confirm.ok) console.error('[api/feedback] confirmation mail failed:', confirm.error);
    const base = process.env.NEXT_PUBLIC_APP_URL || 'https://hangar101.app';
    const alert = await sendOwnerCaseAlertMail({
      ref,
      category,
      fromEmail: user.email,
      message: fb.message,
      caseUrl: `${base}/app/admin/feedback`,
    });
    if (!alert.ok) console.error('[api/feedback] owner alert failed:', alert.error);
  }

  return NextResponse.json({ ok: true, id: fb.id, ref });
}

export async function GET() {
  const user = await currentUser();
  if (!user || !(await isSiteAdmin(user.email))) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }
  // NF-01: a página /app/admin/feedback consome esta lista — inclui o
  // autor (email/username da conta, quando o envio foi feito logado)
  // para o admin saber quem reportou sem cruzar userId à mão.
  // Caixa de suporte: cada item leva também a referência humana e a
  // meta do caso (categoria/e-mail/idioma; default 'outro' enquanto
  // o SQL de produção não corre).
  const rows = await prisma.feedback.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: { user: { select: { email: true, username: true } } },
  });
  const meta = await getCaseMetaMap(rows.map((r) => r.id));
  const items = rows.map((r) => {
    const m = meta.get(r.id);
    return {
      ...r,
      ref: caseRef(r.id),
      category: m?.category ?? 'outro',
      contactEmail: m?.email ?? r.user?.email ?? null,
      lang: m?.lang ?? 'en',
    };
  });
  return NextResponse.json({ ok: true, items });
}

// NF-01: marcar um feedback como tratado (NEW → DONE) ou reabri-lo
// (DONE → NEW). Vive NESTA rota (e não em /api/admin/*) porque é a
// mesma recurso/colecção do GET admin acima e reutiliza o mesmo gate
// (sessão-BD + isSiteAdmin); as rotas /api/admin/* são colecções
// próprias sem GET público irmão. Sem migração: Feedback.status já
// existe com default "NEW".
// Aviso ao autor (dono, 3/dez/2026): na transição para DONE, quem
// reportou recebe uma nota na própria caixa (kind feedback_handled)
// com a resolução opcional escrita por quem tratou — campo
// `resolution` do corpo (trim, máx. 300). Fail-soft: a nota nunca
// quebra a marcação; reabrir não apaga nem reenvia nada.
export async function PATCH(req: NextRequest) {
  const user = await currentUser();
  if (!user || !(await isSiteAdmin(user.email))) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }
  const body = await req.json().catch(() => ({} as any));
  const id = String(body?.id ?? '').trim();
  const requested = String(body?.status ?? '');
  const resolution =
    typeof body?.resolution === 'string' ? body.resolution.trim().slice(0, 300) : '';
  if (!id) {
    return NextResponse.json({ ok: false, error: 'id is required' }, { status: 400 });
  }
  // Estados da caixa: NEW (novo) / ANSWERED (respondido) / CLOSED
  // (fechado). 'DONE' continua aceite como o nome antigo de fechar e
  // grava-se CLOSED daqui em diante; linhas antigas DONE lêem-se
  // como CLOSED (normalizeCaseStatus).
  if (requested !== 'NEW' && requested !== 'ANSWERED' && requested !== 'CLOSED' && requested !== 'DONE') {
    return NextResponse.json(
      { ok: false, error: 'status must be NEW, ANSWERED, CLOSED or DONE' },
      { status: 400 },
    );
  }
  const status = requested === 'DONE' ? 'CLOSED' : requested;
  const existing = await prisma.feedback.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: 'Feedback not found' }, { status: 404 });
  }
  const item = await prisma.feedback.update({
    where: { id },
    data: { status },
    include: { user: { select: { email: true, username: true } } },
  });
  // Fechar mantém o aviso histórico ao autor (nota feedback_handled
  // com a resolução opcional) — uma só vez por caso (id determinístico
  // na nota) e só na transição para fechado.
  if (
    status === 'CLOSED' &&
    normalizeCaseStatus(existing.status) !== 'CLOSED' &&
    existing.userId
  ) {
    await notifyFeedbackHandled({
      id: existing.id,
      userId: existing.userId,
      questionId: existing.questionId,
      resolution: resolution || undefined,
    });
  }
  return NextResponse.json({ ok: true, item });
}
