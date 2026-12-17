import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { getSessionUserId } from '@/lib/serverAuth';
import { getUserFullName, setUserFullName } from '@/lib/userNameServer';

// F9 (Missão 4): getUserIdOrThrow() era uma cópia inline da resolução de
// sessão (e nunca lançava — devolvia null) — substituído pelo helper
// partilhado getSessionUserId.
const getUserIdOrThrow = getSessionUserId;

const USER_SELECT = {
  id: true,
  email: true,
  username: true,
  createdAt: true,
} as const;

export async function GET() {
  const userId = await getUserIdOrThrow();
  if (!userId) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  // Somente colunas que existem no schema (id/email/username/createdAt).
  // A versão anterior selecionava termsAcceptedAt/termsVersion/
  // lastPasswordChangeAt — colunas inexistentes que faziam a rota
  // falhar em runtime (o build ignora erros de tipo).
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: USER_SELECT,
  });

  // fullName (Fase 1 FAA, 16/dez/2026): coluna nova, lida por RAW SQL
  // fail-soft — sem a coluna em produção, volta null e nada parte.
  const fullName = await getUserFullName(userId);

  return NextResponse.json({ ok: true, user: { ...user, fullName } });
}

export async function PATCH(req: Request) {
  const userId = await getUserIdOrThrow();
  if (!userId) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as {
    username?: unknown;
    fullName?: unknown;
  };
  const touchesUsername = Object.prototype.hasOwnProperty.call(body, 'username');
  const touchesFullName = Object.prototype.hasOwnProperty.call(body, 'fullName');

  // fullName: o nome legal que o certificado de conclusão imprime.
  // Escrita RAW SQL fail-soft — sem a coluna, responde 503 e a UI
  // avisa; o username (abaixo) não é tocado nesse caso.
  if (touchesFullName) {
    const cleanFull = body.fullName ? String(body.fullName).trim() : '';
    if (cleanFull.length > 120) {
      return NextResponse.json({ message: 'Name is too long.' }, { status: 400 });
    }
    const ok = await setUserFullName(userId, cleanFull || null);
    if (!ok) {
      return NextResponse.json(
        { message: 'Name could not be saved yet.' },
        { status: 503 },
      );
    }
  }

  // username: comportamento de sempre, mas só quando a chave vem no
  // pedido — um PATCH só de fullName não apaga o username.
  let user = await prisma.user.findUnique({
    where: { id: userId },
    select: USER_SELECT,
  });
  if (touchesUsername) {
    const clean = body.username ? String(body.username).trim() : '';
    if (clean && clean.length > 40) {
      return NextResponse.json({ message: 'Username is too long.' }, { status: 400 });
    }
    user = await prisma.user.update({
      where: { id: userId },
      data: { username: clean || null },
      select: USER_SELECT,
    });
  }

  const fullName = await getUserFullName(userId);

  return NextResponse.json({ ok: true, user: { ...user, fullName } });
}
