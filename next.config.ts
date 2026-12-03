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
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
