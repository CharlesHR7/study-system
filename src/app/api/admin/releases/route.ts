import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySignedSession } from '@/lib/auth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { prisma } from '@/lib/prisma';
import {
  broadcastReleaseNotice,
  countAllUsers,
  isValidReleaseSlug,
  isValidReleaseTarget,
  listReleaseBroadcasts,
} from '@/lib/notifications';

export const runtime = 'nodejs';

// Admin: avisos de novidade (broadcast) pra caixa de correspondência de
// TODOS os usuários — canal pré-autorizado pelo dono (Charles,
// 2/dez/2026, 23:42): deploy com mudança visível publica sozinho o
// aviso. A gestão mora no painel admin (/app/admin/releases); o disparo
// em si é o helper broadcastReleaseNotice (ids determinísticos
// release_<slug>_<userId> — re-disparar nunca duplica). Conteúdo do
// aviso SEMPRE em inglês, como os demais snapshots da caixa.
// Distingue as causas de recusa (antes tudo virava o mesmo 403
// 'Forbidden', sem caminho de recuperação): sessão ausente, inválida,
// inexistente ou expirada — inclusive apagada pela SESSÃO ÚNICA quando
// o dono entra em outro aparelho — é 401 com mensagem acionável;
// sessão válida sem privilégio de admin continua 403.
type AdminCheck = { kind: 'ok' } | { kind: 'session' } | { kind: 'forbidden' };

// F9 (Missão 4): variante LEGÍTIMA, mantida de propósito — distingue
// sessão inválida/expirada (401 accionável) de falta de privilégio
// (403); getAdminUser devolveria null para os dois casos e perderia
// essa distinção, que é a semântica desta rota.
async function adminCheck(): Promise<AdminCheck> {
  const raw = (await cookies()).get('ameone_session')?.value;
  const sessionId = verifySignedSession(raw);
  if (!sessionId) return { kind: 'session' };
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session || session.expiresAt.getTime() < Date.now()) return { kind: 'session' };
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user) return { kind: 'session' };
  if (!(await isSiteAdmin(user.email))) return { kind: 'forbidden' };
  return { kind: 'ok' };
}

function gateResponse(check: AdminCheck) {
  if (check.kind === 'session') {
    return NextResponse.json(
      { ok: false, error: 'Session expired — please sign in again.' },
      { status: 401 },
    );
  }
  return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
}

function pendingSql() {
  return NextResponse.json(
    { ok: false, pendingSql: true, error: 'Database table pending — the AppNotification table does not exist yet.' },
    { status: 503 },
  );
}

export async function GET() {
  const check = await adminCheck();
  if (check.kind !== 'ok') return gateResponse(check);
  try {
    const [userCount, releases] = await Promise.all([countAllUsers(), listReleaseBroadcasts()]);
    return NextResponse.json({
      ok: true,
      pendingSql: false,
      userCount,
      releases: releases.map((r) => ({
        slug: r.slug,
        title: r.title,
        recipients: r.recipients,
        firstSentAt: r.firstSentAt.toISOString(),
      })),
    });
  } catch {
    return NextResponse.json({ ok: true, pendingSql: true, userCount: 0, releases: [] });
  }
}

export async function POST(req: NextRequest) {
  const check = await adminCheck();
  if (check.kind !== 'ok') return gateResponse(check);

  const body = await req.json().catch(() => ({} as any));
  const slug = String(body?.slug ?? '').trim().toLowerCase();
  const title = String(body?.title ?? '').trim().slice(0, 160);
  const text = String(body?.body ?? '').trim().slice(0, 600);
  // Destino OPCIONAL do botão no fim da mensagem: vazio = o habitual
  // (Hub One); preenchido tem de ser um destino interno válido — um
  // caminho /app/... ou uma das páginas públicas da lista branca
  // (a mesma régua de isValidReleaseTarget usada na leitura).
  const rawTarget = typeof body?.target === 'string' ? body.target.trim() : '';
  const target = rawTarget ? rawTarget : undefined;

  if (!isValidReleaseSlug(slug)) {
    return NextResponse.json(
      { ok: false, error: 'Slug must be lowercase letters, digits and hyphens (max 64).' },
      { status: 400 },
    );
  }
  if (!title || !text) {
    return NextResponse.json({ ok: false, error: 'Title and body are required.' }, { status: 400 });
  }
  if (target !== undefined && !isValidReleaseTarget(target)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Destination must be an internal /app path (e.g. /app or /app/history) or a whitelisted public page (e.g. /pricing or /instructions).',
      },
      { status: 400 },
    );
  }
  try {
    const result = await broadcastReleaseNotice({ slug, title, body: text, target });
    // NB: result.target is the recipient COUNT (ReleaseBroadcastResult),
    // not the destination path — the explicit path prop used to be
    // silently overwritten by this spread; keep the spread last so the
    // response shape is unchanged.
    return NextResponse.json({ ok: true, slug, ...result });
  } catch {
    return pendingSql();
  }
}
