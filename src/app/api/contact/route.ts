import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/serverAuth';
import {
  clientIp,
  recordThrottleFailure,
  throttleLockMinutes,
} from '@/lib/loginThrottle';
import {
  caseRef,
  legacyPublicCategory,
  supportCategoryOrNull,
  type SupportCategory,
} from '@/lib/feedbackAdmin';
import { normalizeMailLang } from '@/lib/supportMailText';
import { sendCaseConfirmationMail, sendOwnerCaseAlertMail } from '@/lib/supportMail';
import { bindCaseBySenderEmail, setCaseMeta } from '@/lib/supportCases';

// Endpoint público (sem login) dos formulários de contacto:
//  - /help     → kind 'support'
//  - /feedback → kind 'feedback'
//
// Entrega real, em duas camadas (correção de 2026-12-01 — antes os dois
// formulários eram simulações de UI que descartavam a mensagem):
//  1. A mensagem é guardada na tabela Feedback — a MESMA caixa que o
//     formulário interno /app/feedback usa e que o admin lê em
//     GET /api/feedback. Sem esta gravação, a resposta é erro e a
//     página NÃO mostra sucesso.
//  2. Um e-mail de notificação é enviado via Resend para os endereços
//     do dono (ADMIN_EMAILS), com reply-to do remetente quando existe.
//     Uma falha de e-mail não desfaz a entrega da camada 1.
//
// Anti-abuso: honeypot silencioso + throttle durável por e-mail+IP
// (mesmo padrão do forgot-password: no máximo 5 submissões por janela).

const CONTACT_MAX_REQUESTS = 5;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// F9 (Missão 4): a resolução de sessão é a partilhada (getSessionUser);
// os chamadores usam só id/email, que é exactamente o que ela devolve.
// (Antes: cópia inline que devolvia a linha User inteira.)

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({} as any));

  // Honeypot: bots preenchem o campo invisível; fingimos sucesso e não
  // entregamos nada.
  if (clean(body?.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const kind = body?.kind === 'feedback' ? 'feedback' : 'support';
  const email = clean(body?.email, 200).toLowerCase();
  const name = clean(body?.name, 120);
  const message = clean(body?.message, 5000);
  // Caixa de suporte (22/dez/2026): categoria escolhida por quem
  // envia (os valores novos passam; os antigos do /feedback mapeiam;
  // sem valor, suporte nasce 'suporte' e feedback 'outro') + idioma
  // do envio, para a confirmação e as respostas saírem nessa língua.
  const lang = normalizeMailLang(body?.lang);
  const category: SupportCategory =
    supportCategoryOrNull(body?.category) ??
    legacyPublicCategory(body?.category) ??
    (kind === 'support' ? 'suporte' : 'outro');

  if (!message || message.length < 10) {
    return NextResponse.json(
      { ok: false, error: 'Message is too short' },
      { status: 400 },
    );
  }
  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid email' },
      { status: 400 },
    );
  }
  if (kind === 'support' && !email) {
    // O suporte precisa de um endereço para responder.
    return NextResponse.json(
      { ok: false, error: 'Email is required' },
      { status: 400 },
    );
  }

  // Throttle por e-mail+IP (fail-open, como as rotas de auth).
  const ip = clientIp(req);
  const throttleId = email || ip;
  if ((await throttleLockMinutes('contact', throttleId, ip)) > 0) {
    return NextResponse.json(
      { ok: false, error: 'Too many messages. Please try again later.' },
      { status: 429 },
    );
  }
  await recordThrottleFailure('contact', throttleId, ip, CONTACT_MAX_REQUESTS);

  const user = await getSessionUser().catch(() => null);

  // Compor o registo + o e-mail a partir dos campos do formulário.
  let type = 'GENERAL';
  let subjectLine: string;
  const lines: string[] = [];

  if (kind === 'support') {
    const subject = clean(body?.subject, 200);
    const module = clean(body?.module, 80);
    subjectLine = `[Hangar 101 support] ${subject || 'Contact form'}`;
    lines.push(`Support contact via /help`);
    if (subject) lines.push(`Subject: ${subject}`);
    if (module) lines.push(`Module: ${module}`);
  } else {
    const exam = clean(body?.exam, 200);
    // Tipos antigos a partir da categoria da caixa: um erro de
    // questão/conteúdo é um QUESTION_REPORT; o resto é GENERAL.
    if (category === 'conteudo') type = 'QUESTION_REPORT';
    subjectLine = `[Hangar 101 feedback] ${exam || 'Public feedback form'}`;
    lines.push(`Public feedback via /feedback`);
    lines.push(`Category: ${category}`);
    if (exam) lines.push(`Exam / module: ${exam}`);
  }

  if (name) lines.push(`Name: ${name}`);
  lines.push(`Email: ${email || '(not provided)'}`);
  if (user) lines.push(`Account: ${user.email}`);
  lines.push('', message);
  const fullText = lines.join('\n');

  // Camada 1 — gravação durável na caixa de feedback do admin.
  let fb;
  try {
    fb = await prisma.feedback.create({
      data: {
        type,
        userId: user?.id ?? null,
        message: fullText.slice(0, 10000),
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Could not send. Please try again.' },
      { status: 500 },
    );
  }

  // Caixa de suporte: grava a meta do caso (categoria / e-mail /
  // idioma) — fail-soft enquanto o SQL de produção não corre.
  const ref = caseRef(fb.id);
  await setCaseMeta(fb.id, { category, email: email || null, lang });

  // Ligação à conta (dono, 23/dez/2026): SEM sessão, se o e-mail do
  // formulário coincide com uma conta existente, o caso nasce ligado
  // a essa conta — aparece em /app/support do cliente em vez de
  // ficar órfão no e-mail ("(no account)"). COM sessão, a conta da
  // sessão já é o dono (userId gravado na criação) e manda ela.
  if (!user && email) {
    await bindCaseBySenderEmail(fb.id, email);
  }

  // Camada 2 — alerta por e-mail ao dono (não bloqueia o sucesso: a
  // mensagem já está na caixa). Assunto com a referência e a
  // categoria, e ligação directa para o caso no painel.
  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://hangar101.app';
  const mail = await sendOwnerCaseAlertMail({
    ref,
    category,
    fromEmail: email || null,
    fromName: name || null,
    message: `${subjectLine}\n\n${fullText}`,
    caseUrl: `${base}/app/admin/feedback`,
  });
  if (!mail.ok) {
    console.error('[api/contact] mail notification failed:', mail.error);
  }

  // Camada 3 — confirmação escrita ao cliente (referência, categoria
  // e a própria mensagem, no idioma do envio). Fail-soft como as
  // outras camadas de e-mail. Sem e-mail (feedback anónimo), não há
  // confirmação possível — a referência vai na resposta à página.
  if (email) {
    const confirm = await sendCaseConfirmationMail({
      to: email,
      ref,
      category,
      message,
      lang,
    });
    if (!confirm.ok) {
      console.error('[api/contact] confirmation mail failed:', confirm.error);
    }
  }

  return NextResponse.json({ ok: true, id: fb.id, ref });
}
