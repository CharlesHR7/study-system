/** @type {import('next').NextConfig} */

// Mission 4 · F8 — security headers for every response.
// Deliberately conservative CSP: it must not break the app.
// - script-src keeps 'unsafe-inline' (Next.js inline bootstrap + the
//   app's inline snippets; no nonce pipeline exists yet) and allows
//   Stripe.js. 'unsafe-eval' is NOT allowed.
// - style-src keeps 'unsafe-inline' (the app uses inline styles and
//   <style> blocks, e.g. the Compass reader) + Google Fonts CSS.
// - img/media-src allow https: (library files live on Vercel Blob,
//   editorial images are remote) plus data:/blob: for local previews.
// - frame-src allows only Stripe's frames; framing OF this app is
//   denied (frame-ancestors 'none' + X-Frame-Options: DENY).
// - form-action 'self' is safe: Stripe Checkout/Billing Portal are
//   reached by navigation (window.location), never by form posts.
// CORS: none, by design — the APIs are same-origin only (session
// cookie is sameSite 'lax'); no Access-Control-* header is emitted.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://js.stripe.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "connect-src 'self' https://api.stripe.com https://*.blob.vercel-storage.com",
  "frame-src https://js.stripe.com https://hooks.stripe.com https://checkout.stripe.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    // microphone=(self): o English for Mechanics grava a voz do aluno
    // (drill + missão). Com microphone=() o navegador bloqueava o
    // microfone no site inteiro e o reconhecimento morria no toque
    // (Charles, 19/dez/2026). Só o próprio site, nunca terceiros.
    value: 'camera=(), microphone=(self), geolocation=(), payment=(), usb=(), interest-cohort=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

const nextConfig = {
  // Mission 4 · F7 (partial): TypeScript validation is RESTORED —
  // `npx tsc --noEmit` is clean (was 38 errors) and the build now
  // type-checks for real; do not re-add typescript.ignoreBuildErrors.
  // ESLint still runs outside the build: 98 errors remain, ALL of
  // them documented debt — 94× no-explicit-any across the codebase
  // and 4× no-assign-module-variable (the study routes' `module`
  // query-param local; renaming is a dedicated sweep, not a config
  // change) — plus 22 warnings. The mechanically safe subset
  // (9× unused-vars + 1× unescaped-entities) was cleared in Mission 4
  // lote 12 (108 → 98 measured with `npx eslint src scripts`).
  // Until the `any` sweep happens, the build keeps
  // ignoreDuringBuilds so deploys stay green.
  eslint: {
    ignoreDuringBuilds: true,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
