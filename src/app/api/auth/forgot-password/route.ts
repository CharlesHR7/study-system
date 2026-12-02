import { NextResponse } from 'next/server';

import { prisma } from '@/lib/prisma';
import {
  FORGOT_MAX_REQUESTS,
  clientIp,
  recordThrottleFailure,
  throttleLockMinutes,
} from '@/lib/loginThrottle';
import { generateRawToken, hashToken } from '@/lib/token';
import { Resend } from 'resend';

// Pre-launch audit B3: the reset token is stored HASHED (the raw token
// exists only in the emailed link) and the reset URL is NEVER returned
// in the API response — the old code handed it to anyone who asked
// whenever Resend or NEXT_PUBLIC_APP_URL was unset, which is a full
// account-takeover primitive.
export async function POST(req: Request) {
  const { email } = await req.json().catch(() => ({}));
  const normalizedEmail = String(email || '').trim().toLowerCase();

  // Always return success (avoid account enumeration)
  if (!normalizedEmail) {
    return NextResponse.json({ ok: true });
  }

  const user = await prisma.user.findUnique({ where: { email: normalizedEmail }, select: { id: true } });
  if (!user) {
    return NextResponse.json({ ok: true });
  }

  // Throttle (anti mail-bomb / enumeration noise): at most 5 reset emails
  // per account+IP inside the window; past that, sends pause silently —
  // the response stays { ok: true } either way.
  const ip = clientIp(req);
  if ((await throttleLockMinutes('forgot', normalizedEmail, ip)) > 0) {
    return NextResponse.json({ ok: true });
  }
  await recordThrottleFailure('forgot', normalizedEmail, ip, FORGOT_MAX_REQUESTS);

  const token = generateRawToken();
  const expiresAt = new Date(Date.now() + 1000 * 60 * 30); // 30 minutes

  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      token: hashToken(token),
      expiresAt,
    },
  });

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || '';
  const resetUrl = `${baseUrl || ''}/auth/reset-password?token=${token}`;

  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM || 'Hangar 101 <no-reply@hangar101.app>';
  if (resendKey && baseUrl) {
    try {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from,
        to: normalizedEmail,
        subject: 'Reset your AME ONE password',
        html: `
          <p>We received a request to reset your password.</p>
          <p><a href="${resetUrl}">Click here to reset your password</a> (valid for 30 minutes).</p>
          <p>If you didn’t request this, you can ignore this email.</p>
        `,
      });
    } catch (e) {
      // Don’t block user flow if mail fails.
    }
  }

  return NextResponse.json({ ok: true });
}
