import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/serverAuth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import {
  addCaseMessage,
  loadCase,
  setCaseStatus,
} from '@/lib/supportCases';
import { clientIp } from '@/lib/loginThrottle';
import { requestPasswordReset } from '@/lib/passwordReset';
import { buildRecoveryThreadNote } from '@/lib/authMailText';

// Disparo de recuperação pelo DONO a partir de um caso da caixa de
// suporte (23/dez/2026, desenho §2.4): POST admin-gated. Corre a
// MESMA maquinaria do forgot público para o e-mail do remetente do
// caso — o admin dispara o link, NUNCA vê nem define a senha do
// cliente. Ao contrário da rota pública (resposta sempre neutra),
// aqui o resultado é honesto para o admin: ele já vê o e-mail e se
// há conta no próprio caso. Sucesso deixa uma nota no fio (escrita
// como o cliente a lê, no idioma do caso) e marca o caso como
// respondido.

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const user = await getSessionUser().catch(() => null);
  if (!user || !(await isSiteAdmin(user.email))) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }
  const kase = await loadCase(id).catch(() => null);
  if (!kase) {
    return NextResponse.json({ ok: false, error: 'Case not found' }, { status: 404 });
  }

  const email = kase.userEmail ?? kase.contactEmail ?? null;
  if (!email) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'This case has no sender email — a recovery link can only be sent to an email address.',
      },
      { status: 400 },
    );
  }

  const { outcome } = await requestPasswordReset({
    email,
    lang: kase.lang,
    ip: clientIp(req),
    triggeredByAdmin: true,
  });

  if (outcome === 'no_account' || outcome === 'invalid_email') {
    return NextResponse.json(
      {
        ok: false,
        error: `There is no account with the email ${email} — a recovery link only works for an account email.`,
      },
      { status: 400 },
    );
  }
  if (outcome === 'throttled') {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Too many recovery emails for this account right now — sending is paused by the throttle. Try again in a few minutes.',
      },
      { status: 429 },
    );
  }
  if (outcome === 'mail_failed') {
    return NextResponse.json(
      {
        ok: false,
        error: 'The recovery email could not be sent (mail service error). The failure was logged.',
      },
      { status: 502 },
    );
  }

  const note = buildRecoveryThreadNote(kase.lang);
  const threadStored = await addCaseMessage(id, 'admin', note);
  await setCaseStatus(id, 'ANSWERED').catch(() => undefined);

  return NextResponse.json({ ok: true, sent: true, email, note, threadStored });
}
