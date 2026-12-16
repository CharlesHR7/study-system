import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/serverAuth';
import {
  clientIp,
  recordThrottleFailure,
  throttleLockMinutes,
} from '@/lib/loginThrottle';
import { sendSiteMessageMail } from '@/lib/contactMail';
import { recordFunnelEvent } from '@/lib/funnel.server';

// Captura do Handbook Part-66 (item 4 do plano de ataque, 16/dez/2026).
//
// Infra-estrutura EXISTENTE, sem backend novo nem SQL novo — o mesmo
// desenho de /api/contact:
//  1. O pedido fica guardado na tabela Feedback (type='HANDBOOK_LEAD',
//     nome+email compostos na mensagem, como o contacto faz), visível
//     ao dono na caixa de feedback do admin;
//  2. O dono é avisado por email via Resend (sendSiteMessageMail);
//  3. Anti-abuso igual ao contacto: honeypot silencioso + throttle
//     durável por email+IP.
// Em troca do nome+email, a resposta devolve o URL de download do PDF
// (ficheiro estático em public/handbook/). Não cria conta nem
// subscrição: o registo é o pedido do guia, nada mais.

const HANDBOOK_MAX_REQUESTS = 5;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DOWNLOAD_URL = '/handbook/part66-handbook.pdf';

function clean(v: unknown, max: number): string {
  return String(v ?? '').trim().slice(0, max);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({} as any));

  // Honeypot: fingimos sucesso e não guardamos nada.
  if (clean(body?.website, 200)) {
    return NextResponse.json({ ok: true, downloadUrl: DOWNLOAD_URL });
  }

  const name = clean(body?.name, 120);
  const email = clean(body?.email, 200).toLowerCase();
  if (name.length < 2 || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: 'Please add your name and a valid email.' },
      { status: 400 },
    );
  }

  // Throttle por email+IP (fail-open, como as rotas de auth/contacto).
  const ip = clientIp(req);
  const throttleId = email || ip;
  if ((await throttleLockMinutes('handbook', throttleId, ip)) > 0) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please try again later.' },
      { status: 429 },
    );
  }
  await recordThrottleFailure('handbook', throttleId, ip, HANDBOOK_MAX_REQUESTS);

  const user = await getSessionUser().catch(() => null);

  const lines: string[] = ['Part-66 Handbook download request via /handbook'];
  lines.push(`Name: ${name}`);
  lines.push(`Email: ${email}`);
  if (user) lines.push(`Account: ${user.email}`);
  const fullText = lines.join('\n');

  // Camada 1 — gravação durável na caixa de feedback do admin.
  try {
    await prisma.feedback.create({
      data: {
        type: 'HANDBOOK_LEAD',
        userId: user?.id ?? null,
        message: fullText.slice(0, 10000),
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'The request could not be saved. Please try again.' },
      { status: 500 },
    );
  }

  // D6: o lead também entra no funil como evento (a linha Feedback
  // continua a ser o registo do pedido; o evento é só a contagem do
  // passo do funil). Fail-soft — nunca parte a captura.
  await recordFunnelEvent({
    name: 'handbook_lead',
    userId: user?.id ?? null,
    path: '/handbook',
  });

  // Camada 2 — notificação por email ao dono (nunca bloqueia).
  const mail = await sendSiteMessageMail({
    subject: '[Hangar 101 handbook] New Part-66 Handbook request',
    replyTo: email || undefined,
    text: fullText,
  });
  if (!mail.ok) {
    console.error('[api/handbook] mail notification failed:', mail.error);
  }

  return NextResponse.json({ ok: true, downloadUrl: DOWNLOAD_URL });
}
