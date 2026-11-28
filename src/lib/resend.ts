import { Resend } from 'resend';

// Lazy client: constructing Resend at module load crashes the build when
// RESEND_API_KEY is not set (e.g. during Next.js page-data collection on
// Vercel). The real client is created on first actual use (sending email).
let client: Resend | null = null;

function getClient(): Resend {
  if (!client) {
    const key = process.env.RESEND_API_KEY;
    if (!key) throw new Error('RESEND_API_KEY is not configured');
    client = new Resend(key);
  }
  return client;
}

export const resend = new Proxy({} as Resend, {
  get(_target, prop) {
    const c = getClient() as unknown as Record<string | symbol, unknown>;
    const v = c[prop];
    return typeof v === 'function' ? (v as (...a: unknown[]) => unknown).bind(c) : v;
  },
});
