/* Mission 4 · F8 regression guard: next.config.ts must emit the
   security headers on every route, with a CSP that keeps the app's
   known externals working (Stripe.js, Google Fonts, Vercel Blob),
   and must NOT open CORS (APIs are same-origin by design).
   Source-level guard; the headers actually served in production
   remain to be confirmed against the deployed site.
   Run from the repo root:  node scripts/test-security-headers.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const cfg = fs.readFileSync('next.config.ts', 'utf8');

check('headers() is defined and applies to all routes', /async headers\(\)/.test(cfg) && /source: '\/:path\*'/.test(cfg));
for (const [label, needle] of [
  ['CSP present', 'Content-Security-Policy'],
  ["CSP frame-ancestors 'none'", "frame-ancestors 'none'"],
  ["CSP base-uri 'self'", "base-uri 'self'"],
  ["CSP form-action 'self'", "form-action 'self'"],
  ["CSP default-src 'self'", "default-src 'self'"],
  ["CSP object-src 'none'", "object-src 'none'"],
  ['CSP allows Stripe.js', 'https://js.stripe.com'],
  ['CSP allows Google Fonts CSS', 'https://fonts.googleapis.com'],
  ['CSP allows gstatic fonts', 'https://fonts.gstatic.com'],
  ['X-Frame-Options DENY', "key: 'X-Frame-Options', value: 'DENY'"],
  ['X-Content-Type-Options nosniff', "value: 'nosniff'"],
  ['Referrer-Policy strict-origin-when-cross-origin', "value: 'strict-origin-when-cross-origin'"],
  ['Permissions-Policy restrictive (camera/geo off, mic so o proprio site p/ English voz)', 'camera=(), microphone=(self), geolocation=()'],
  ['HSTS present', 'Strict-Transport-Security'],
]) {
  check(label, cfg.includes(needle));
}
// Strip line comments before the negative checks (the config's own
// comments mention what is NOT emitted).
const code = cfg.replace(/\/\/[^\n]*/g, '');
check("CSP does NOT allow 'unsafe-eval'", !code.includes("'unsafe-eval'"));
check('no CORS headers are emitted anywhere in config', !/Access-Control-Allow/.test(code));

// No route may quietly open CORS either.
import { execSync } from 'node:child_process';
const cors = execSync("grep -rn 'Access-Control-Allow' src || true", { encoding: 'utf8' }).trim();
check('no Access-Control-Allow-* anywhere in src/', cors === '', cors.slice(0, 200));

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll F8 checks passed.');
