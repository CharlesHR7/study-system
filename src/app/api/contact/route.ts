import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import {
  clientIp,
  recordThrottleFailure,
  throttleLockMinutes,
} from '@/lib/loginThrottle';
import { sendSiteMessageMail } from '@/lib/contactMail';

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

async function currentUser() {
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return null;
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return null;
  return prisma.user.findUnique({ where: { id: session.userId } });
}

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

  const user = await currentUser().catch(() => null);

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
    const category = clean(body?.category, 40);
    const exam = clean(body?.exam, 200);
    if (category === 'exam') type = 'EXAM_REPORT';
    if (category === 'question') type = 'QUESTION_REPORT';
    subjectLine = `[Hangar 101 feedback] ${exam || 'Public feedback form'}`;
    lines.push(`Public feedback via /feedback`);
    if (category) lines.push(`Category: ${category}`);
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

  // Camada 2 — notificação por e-mail ao dono (não bloqueia o sucesso:
  // a mensagem já está na caixa que o formulário interno também usa).
  const mail = await sendSiteMessageMail({
    subject: subjectLine,
    replyTo: email || undefined,
    text: fullText,
  });
  if (!mail.ok) {
    console.error('[api/contact] mail notification failed:', mail.error);
  }

  return NextResponse.json({ ok: true, id: fb.id });
}
