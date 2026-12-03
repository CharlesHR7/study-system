import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { getSessionUserId } from '@/lib/serverAuth';

// F9 (Missão 4): getUserIdOrThrow() era uma cópia inline da resolução de
// sessão (e nunca lançava — devolvia null) — substituído pelo helper
// partilhado getSessionUserId.
const getUserIdOrThrow = getSessionUserId;

export async function GET() {
  const userId = await getUserIdOrThrow();
  if (!userId) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  // Somente colunas que existem no schema (id/email/username/createdAt).
  // A versão anterior selecionava termsAcceptedAt/termsVersion/
  // lastPasswordChangeAt — colunas inexistentes que faziam a rota
  // falhar em runtime (o build ignora erros de tipo).
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      username: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ ok: true, user });
}

export async function PATCH(req: Request) {
  const userId = await getUserIdOrThrow();
  if (!userId) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const { username } = await req.json().catch(() => ({}));

  const clean = username ? String(username).trim() : '';
  if (clean && clean.length > 40) {
    return NextResponse.json({ message: 'Username is too long.' }, { status: 400 });
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: { username: clean || null },
    select: {
      id: true,
      email: true,
      username: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ ok: true, user });
}
