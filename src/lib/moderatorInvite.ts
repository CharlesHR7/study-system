import { resend } from '@/lib/resend';

// Convite de moderador fundador/validador — enviado quando o admin concede
// um ReviewerGrant (e reenviado manualmente pela página de admin).
// Nunca lança exceção: uma falha de e-mail não pode quebrar a concessão.
export async function sendModeratorInvite(
  email: string,
  expiresAt: Date,
): Promise<{ ok: boolean; error?: string }> {
  try {
    const from = process.env.MAIL_FROM || 'Hangar 101 <no-reply@hangar101.app>';
    const validUntil = expiresAt.toLocaleDateString('en-CA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const subject = 'Você é um moderador fundador do Hangar 101 ✈️';
    const text = [
      'Olá!',
      '',
      'O Charles, administrador do Hangar 101, concedeu a você o acesso de MODERADOR FUNDADOR (validador) da plataforma.',
      '',
      'O que isso significa:',
      '• Acesso premium a TODAS as licenças (M, E, S, Balloons e REGS) e ao logbook eletrônico;',
      `• Válido até ${validUntil}, sem custo nenhum;`,
      '• Quando o Hub One (a comunidade por aeronave) for lançado, você já entra como moderador fundador da sua área.',
      '',
      'O que você precisa fazer:',
      '1. Crie sua conta em https://hangar101.app usando ESTE e-mail — o acesso premium é ativado automaticamente no cadastro. (Se você já tem conta com este e-mail, o acesso já está ativo.)',
      '2. Estude normalmente pelas licenças. Quando encontrar uma questão errada, confusa ou mal formulada, use o link "Report a problem with this question" que aparece junto da explicação — é assim que o banco de questões é validado, por dentro do app.',
      '',
      'Obrigado por fazer parte do time fundador.',
      '',
      '— Equipe Hangar 101',
      'https://hangar101.app',
    ].join('\n');

    const html = `
      <div style="font-family:Inter,Arial,sans-serif;color:#0d213f;max-width:560px;margin:0 auto;padding:24px">
        <div style="background:#0b1e3a;border-radius:16px;padding:28px;color:#ffffff">
          <div style="font-size:13px;letter-spacing:2px;color:#fbbf24;font-weight:700">HANGAR 101</div>
          <h1 style="margin:10px 0 0;font-size:24px;line-height:1.3">Você é um moderador fundador ✈️</h1>
        </div>
        <p>Olá!</p>
        <p>O <strong>Charles</strong>, administrador do Hangar 101, concedeu a você o acesso de <strong>moderador fundador (validador)</strong> da plataforma.</p>
        <p><strong>O que isso significa:</strong></p>
        <ul>
          <li>Acesso premium a <strong>todas as licenças</strong> (M, E, S, Balloons e REGS) e ao <strong>logbook eletrônico</strong>;</li>
          <li>Válido até <strong>${validUntil}</strong>, sem custo nenhum;</li>
          <li>Quando o <strong>Hub One</strong> (a comunidade por aeronave) for lançado, você já entra como moderador fundador da sua área.</li>
        </ul>
        <p><strong>O que você precisa fazer:</strong></p>
        <ol>
          <li>Crie sua conta em <a href="https://hangar101.app" style="color:#1d4ed8">hangar101.app</a> usando <strong>este e-mail</strong> — o acesso premium é ativado automaticamente no cadastro. (Se já tem conta com este e-mail, o acesso já está ativo.)</li>
          <li>Estude normalmente pelas licenças. Quando encontrar uma questão errada, confusa ou mal formulada, use o link <em>"Report a problem with this question"</em>, junto da explicação — é assim que o banco de questões é validado, por dentro do app.</li>
        </ol>
        <p style="text-align:center;margin:28px 0">
          <a href="https://hangar101.app" style="background:#f59e0b;color:#0b1e3a;font-weight:700;padding:12px 28px;border-radius:999px;text-decoration:none">Criar minha conta</a>
        </p>
        <p>Obrigado por fazer parte do time fundador.</p>
        <p style="color:#64748b">— Equipe Hangar 101</p>
      </div>`;

    const { error } = await resend.emails.send({
      from,
      to: email,
      subject,
      text,
      html,
    });
    if (error) return { ok: false, error: String((error as any)?.message ?? error) };
    return { ok: true };
  } catch (e: any) {
    return { ok: false, error: String(e?.message ?? e) };
  }
}
