import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import { hashPassword, verifyPassword } from '@/lib/auth';
import { getSessionUserId } from '@/lib/serverAuth';

// F9 (Missão 4): getUserIdOrNull() era uma cópia inline da resolução de
// sessão — substituído pelo helper partilhado getSessionUserId.
const getUserIdOrNull = getSessionUserId;

export async function POST(req: Request) {
  const userId = await getUserIdOrNull();
  if (!userId) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const { currentPassword, newPassword } = await req.json().catch(() => ({}));

  if (!currentPassword || !newPassword) {
    return NextResponse.json({ message: 'Missing payload.' }, { status: 400 });
  }

  const newPass = String(newPassword);
  if (newPass.length < 8) {
    return NextResponse.json(
      { message: 'Password must be at least 8 characters.' },
      { status: 400 },
    );
  }

  const user = await prisma.user.findUnique({ where: { id: userId }, select: { passwordHash: true } });
  if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const ok = verifyPassword(String(currentPassword), user.passwordHash);
  if (!ok) {
    return NextResponse.json({ message: 'Current password is incorrect.' }, { status: 400 });
  }

  const passwordHash = hashPassword(newPass);
  // NOTE: só passwordHash — o schema não tem coluna de "última troca"
  // (o update com lastPasswordChangeAt lançava erro de validação do
  // Prisma em runtime e a troca de senha falhava com 500).
  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash },
  });

  return NextResponse.json({ ok: true });
}
