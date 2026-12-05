/* CRIT-4 full fix (P0 Block 2, owner-approved 4 Dec 2026) — stored
   XSS via unsanitized signature SVGs.

   The fix: lib/signature-svg.ts canonicalizeSignatureSvg() performs
   a fail-closed canonical RECONSTRUCTION of any signature SVG; both
   acceptance routes (api/signatories/verify and api/signatory/verify)
   store ONLY its output; the verify page's last innerHTML render of
   a signature SVG became an <img> data URI; and lib/signature-scrub.ts
   + the admin vehicle classify / clean the existing stock.

   Method, in the house style (fabricated data only, no database):
   1. BEHAVIOUR: the REAL canonicalizer (transpiled from
      src/lib/signature-svg.ts) accepts faithful fixtures of the two
      legitimate producers, is idempotent on them, and its output
      matches a strict canonical grammar carrying the same path
      numbers as the input.
   2. HOSTILE SET: every mutation / attack shape must return null.
   3. SCRUB BEHAVIOUR: the REAL inventory/apply functions run against
      an in-memory fake Prisma seeded with a legit row, a hostile
      row, an already-canonical row and an empty row; apply rewrites
      / clears exactly the right rows, writes exactly the right audit
      events, and a second apply changes nothing.
   4. SOURCE assertions tie the behaviour to the real route files:
      both verify routes import + call the canonicalizer and store
      its result (route A has no isProbablySvg left; route B checks
      BEFORE the transaction), the verify page has no
      dangerouslySetInnerHTML, the scrub admin route carries the
      admin gate + both modes, and LogbookUI still renders stored
      SVGs as <img> (Block 0 containment not regressed).

   Run from the repo root:  node scripts/test-signature-svg.mjs
*/
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sigsvg-'));
for (const name of ['signature-svg', 'signature-scrub']) {
  const src = fs.readFileSync(`src/lib/${name}.ts`, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(path.join(tmpDir, `${name}.js`), out);
}
const { canonicalizeSignatureSvg } = require(path.join(tmpDir, 'signature-svg.js'));
const scrub = require(path.join(tmpDir, 'signature-scrub.js'));

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

/* ---- fixtures: faithful output of the two legitimate producers ---- */
// (1) src/components/SignaturePad.tsx — XML prolog, ONE M/L path,
// 700x180, stroke-width 2.2, numbers with 2 decimals, ` />` ending.
const PRODUCER_1 = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="700" height="180" viewBox="0 0 700 180">
  <path d="M 10.00 20.00 L 30.50 40.25 L 55.75 35.00 L 90.00 60.50" fill="none" stroke="#111827" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;

// (2) The pad in api/signatories/verify/[token]/page.tsx — no prolog,
// 520x180, ONE path PER STROKE, M/Q/L commands, 1-decimal numbers,
// stroke-width 2.6.
const PRODUCER_2 =
  '<svg xmlns="http://www.w3.org/2000/svg" width="520" height="180" viewBox="0 0 520 180">' +
  '<path d="M 10.0 20.0 Q 15.0 25.0 22.5 30.0 L 40.0 35.0" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />' +
  '<path d="M 100.0 50.0 Q 110.0 55.0 120.5 60.0 Q 130.0 65.0 140.5 62.5 L 160.0 70.0" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />' +
  '</svg>';

const CANONICAL_GRAMMAR =
  /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="[0-9]+(?:\.[0-9]+)?" height="[0-9]+(?:\.[0-9]+)?" viewBox="0 0 [0-9]+(?:\.[0-9]+)? [0-9]+(?:\.[0-9]+)?">(<path d="[MLQ0-9 .,-]+" fill="none" stroke="#111827" stroke-width="[0-9]+(?:\.[0-9]+)?" stroke-linecap="round" stroke-linejoin="round"\/>)+<\/svg>$/;

function numbersOf(svg) {
  const ds = [...svg.matchAll(/d="([^"]*)"/g)].map((m) => m[1]);
  const nums = [];
  for (const d of ds) {
    for (const tok of d.split(/\s+/)) {
      if (/^-?[0-9.]/.test(tok)) nums.push(tok);
    }
  }
  return nums;
}

/* ---- 1. BEHAVIOUR: producers accepted, canonical, idempotent ---- */
console.log('canonicalizer — legitimate producers:');
for (const [label, fixture] of [
  ['producer 1 (SignaturePad, prolog + M/L)', PRODUCER_1],
  ['producer 2 (verify-page pad, multi-path M/Q/L)', PRODUCER_2],
]) {
  const out = canonicalizeSignatureSvg(fixture);
  check(`${label}: accepted`, typeof out === 'string');
  if (typeof out === 'string') {
    check(`${label}: output matches the strict canonical grammar`, CANONICAL_GRAMMAR.test(out));
    check(
      `${label}: canonical output carries the same path numbers`,
      JSON.stringify(numbersOf(out)) === JSON.stringify(numbersOf(fixture)),
      `in=${numbersOf(fixture)} out=${numbersOf(out)}`,
    );
    check(`${label}: idempotent`, canonicalizeSignatureSvg(out) === out);
  }
}
{
  const out2 = canonicalizeSignatureSvg(PRODUCER_2);
  check(
    'producer 2: canonical form keeps both strokes and stroke-width 2.6',
    out2 !== null && (out2.match(/<path /g) ?? []).length === 2 && out2.includes('stroke-width="2.6"'),
  );
  const out1 = canonicalizeSignatureSvg(PRODUCER_1);
  check(
    'producer 1: prolog stripped, 700x180 kept, stroke-width 2.2',
    out1 !== null &&
      !out1.includes('<?xml') &&
      out1.includes('width="700" height="180" viewBox="0 0 700 180"') &&
      out1.includes('stroke-width="2.2"'),
  );
}

/* ---- 2. HOSTILE SET: every one must return null ---- */
console.log('canonicalizer — hostile set (all must be null):');
const P2_PATH =
  '<path d="M 10.0 20.0 L 40.0 35.0" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />';
const svgWrap = (inner, attrs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="180" viewBox="0 0 520 180"${attrs}>${inner}</svg>`;

const HOSTILE = [
  ['<script> child', svgWrap('<script>alert(1)</script>' + P2_PATH)],
  ['onload on <svg>', svgWrap(P2_PATH, ' onload="alert(1)"')],
  ['<foreignObject>', svgWrap('<foreignObject><body>boom</body></foreignObject>' + P2_PATH)],
  ['<animate onbegin>', svgWrap('<animate onbegin="alert(1)"/>' + P2_PATH)],
  ['<a href="javascript:…">', svgWrap('<a href="javascript:alert(1)">' + P2_PATH + '</a>')],
  ['path with onclick', svgWrap('<path d="M 10.0 20.0 L 40.0 35.0" onclick="alert(1)"/>')],
  ['<style> child', svgWrap('<style>*{fill:red}</style>' + P2_PATH)],
  [
    'DOCTYPE + ENTITY',
    '<!DOCTYPE svg [<!ENTITY xxe "boom">]>' + svgWrap(P2_PATH),
  ],
  ['HTML comment smuggling a script', '<!-- <script>alert(1)</script> -->' + svgWrap(P2_PATH)],
  ['entity-encoded payload (&lt;)', svgWrap('&lt;script&gt;alert(1)&lt;/script&gt;' + P2_PATH)],
  [
    'd-attribute breakout attempt',
    svgWrap('<path d="M 0 0" onload="alert(1)" fill="none"/>'),
  ],
  [
    'unquoted attribute',
    '<svg xmlns="http://www.w3.org/2000/svg" width=520 height="180" viewBox="0 0 520 180">' + P2_PATH + '</svg>',
  ],
  [
    'duplicate attribute',
    '<svg xmlns="http://www.w3.org/2000/svg" width="520" width="520" height="180" viewBox="0 0 520 180">' + P2_PATH + '</svg>',
  ],
  ['non-whitespace text node', svgWrap('hello' + P2_PATH)],
  ['nested <svg>', svgWrap(svgWrap(P2_PATH))],
  ['<use>', svgWrap('<use href="#x"/>' + P2_PATH)],
  ['<image>', svgWrap('<image href="https://evil.example/x.png"/>' + P2_PATH)],
  ["lowercase 'm' command in d", svgWrap('<path d="m 10.0 20.0 L 40.0 35.0"/>')],
  ["'Z' command in d", svgWrap('<path d="M 10.0 20.0 L 40.0 35.0 Z"/>')],
  ["'A' command in d", svgWrap('<path d="M 10.0 20.0 A 5 5 0 0 1 40.0 35.0"/>')],
  [
    'width/viewBox mismatch',
    '<svg xmlns="http://www.w3.org/2000/svg" width="700" height="180" viewBox="0 0 520 180">' + P2_PATH + '</svg>',
  ],
  ['zero paths', svgWrap('')],
  ['empty string', ''],
  ['non-string input (number)', 42],
  ['non-string input (null)', null],
  ['non-string input (object)', { svg: PRODUCER_2 }],
];
for (const [label, input] of HOSTILE) {
  check(`hostile: ${label} → null`, canonicalizeSignatureSvg(input) === null);
}

/* ---- 3. SCRUB BEHAVIOUR vs in-memory fake prisma ---- */
console.log('scrub — inventory + apply against a fake prisma:');
function makeFakePrisma(seed) {
  const rows = seed.map((r) => ({ ...r }));
  const auditEvents = [];
  return {
    rows,
    auditEvents,
    signatory: {
      async findMany() {
        return rows
          .filter((r) => r.signatureSvg !== '')
          .sort((a, b) => a.slotNumber - b.slotNumber);
      },
      async update({ where, data }) {
        const row = rows.find((r) => r.id === where.id);
        if (!row) throw new Error('not found');
        Object.assign(row, data);
        return row;
      },
    },
    auditEvent: {
      async create({ data }) {
        auditEvents.push({ ...data });
        return data;
      },
    },
  };
}

const canonicalSeed = canonicalizeSignatureSvg(PRODUCER_1);
const hostileSvg = svgWrap('<script>alert(1)</script>' + P2_PATH);
const fake = makeFakePrisma([
  { id: 'sig_legit', logbookId: 'lb_1', slotNumber: 1, status: 'VERIFIED', name: 'Legit Signer', signatureSvg: PRODUCER_2 },
  { id: 'sig_hostile', logbookId: 'lb_1', slotNumber: 2, status: 'VERIFIED', name: 'Hostile Row', signatureSvg: hostileSvg },
  { id: 'sig_canonical', logbookId: 'lb_1', slotNumber: 3, status: 'VERIFIED', name: 'Canonical Row', signatureSvg: canonicalSeed },
  { id: 'sig_empty', logbookId: 'lb_1', slotNumber: 4, status: 'DRAFT', name: 'Empty Row', signatureSvg: '' },
]);

{
  const inv = await scrub.inventorySignatureStock(fake);
  const byId = Object.fromEntries(inv.rows.map((r) => [r.id, r]));
  check('inventory: empty-signature row is skipped (total 3)', inv.counts.total === 3);
  check(
    'inventory: counts are 1 canonical / 1 canonicalizable / 1 invalid',
    inv.counts.alreadyCanonical === 1 && inv.counts.canonicalizable === 1 && inv.counts.invalid === 1,
  );
  check('inventory: legit producer-2 row is canonicalizable', byId.sig_legit?.verdict === 'canonicalizable');
  check('inventory: hostile row is invalid', byId.sig_hostile?.verdict === 'invalid');
  check('inventory: canonical row is already-canonical', byId.sig_canonical?.verdict === 'already-canonical');
  check('inventory: canonicalLength set for legit, null for hostile',
    byId.sig_legit?.canonicalLength === canonicalizeSignatureSvg(PRODUCER_2).length &&
      byId.sig_hostile?.canonicalLength === null);
  check('inventory: NO writes (no audit events, rows untouched)',
    fake.auditEvents.length === 0 && fake.rows.find((r) => r.id === 'sig_legit').signatureSvg === PRODUCER_2);

  const applied = await scrub.applySignatureScrub(fake);
  const legit = fake.rows.find((r) => r.id === 'sig_legit');
  const hostile = fake.rows.find((r) => r.id === 'sig_hostile');
  const canonicalRow = fake.rows.find((r) => r.id === 'sig_canonical');
  const empty = fake.rows.find((r) => r.id === 'sig_empty');
  check('apply: counts applied 1 canonicalized / 1 invalidated',
    applied.applied?.canonicalized === 1 && applied.applied?.invalidated === 1);
  check('apply: legit row now stores the canonical form',
    legit.signatureSvg === canonicalizeSignatureSvg(PRODUCER_2) && legit.status === 'VERIFIED');
  check('apply: hostile row cleared AND status VERIFIED → DRAFT',
    hostile.signatureSvg === '' && hostile.status === 'DRAFT');
  check('apply: already-canonical row untouched', canonicalRow.signatureSvg === canonicalSeed && canonicalRow.status === 'VERIFIED');
  check('apply: empty row skipped/untouched', empty.signatureSvg === '' && empty.status === 'DRAFT');
  check('apply: exactly 2 audit events, one per changed row',
    fake.auditEvents.length === 2 &&
      fake.auditEvents.some((e) => e.type === 'SIGNATURE_SVG_SCRUBBED' && e.logbookId === 'lb_1') &&
      fake.auditEvents.some((e) => e.type === 'SIGNATURE_SVG_INVALIDATED' && e.logbookId === 'lb_1'));

  const second = await scrub.applySignatureScrub(fake);
  check('second apply: zero changes', second.applied?.canonicalized === 0 && second.applied?.invalidated === 0);
  check('second apply: no new audit events', fake.auditEvents.length === 2);
}

/* ---- 4. SOURCE assertions ---- */
console.log('source — routes, verify page, scrub vehicle, render guard:');
{
  const routeA = fs.readFileSync('src/app/api/signatories/verify/route.ts', 'utf8');
  const routeB = fs.readFileSync('src/app/api/signatory/verify/route.ts', 'utf8');
  for (const [label, route] of [['route A (signatories/verify)', routeA], ['route B (signatory/verify)', routeB]]) {
    check(`${label}: imports canonicalizeSignatureSvg from @/lib/signature-svg`,
      route.includes("from '@/lib/signature-svg'") && route.includes('canonicalizeSignatureSvg'));
    check(`${label}: computes the canonical form`,
      route.includes('const canonical = canonicalizeSignatureSvg(signatureSvg)'));
    check(`${label}: stores the canonical form, never the raw input`,
      route.includes('signatureSvg: canonical'));
    check(`${label}: rejects with 400 when canonicalization fails`,
      route.includes('if (!canonical)') && route.includes('status: 400'));
  }
  check('route A: isProbablySvg is gone', !routeA.includes('isProbablySvg'));
  check('route B: canonicalization happens BEFORE the transaction opens',
    routeB.indexOf('canonicalizeSignatureSvg(signatureSvg)') > 0 &&
      routeB.indexOf('canonicalizeSignatureSvg(signatureSvg)') < routeB.indexOf('prisma.$transaction'));

  const verifyPage = fs.readFileSync('src/app/api/signatories/verify/[token]/page.tsx', 'utf8');
  check('verify page: no dangerouslySetInnerHTML anywhere', !verifyPage.includes('dangerouslySetInnerHTML'));
  check('verify page: live preview renders as an <img> data URI',
    verifyPage.includes('<img') && verifyPage.includes('data:image/svg+xml;utf8,${encodeURIComponent(liveSvg)}'));

  const scrubRoute = fs.readFileSync('src/app/api/admin/signature-svg-scrub/route.ts', 'utf8');
  check('scrub route: admin gate uses verifySignedSession + isSiteAdmin',
    scrubRoute.includes('verifySignedSession') && scrubRoute.includes('isSiteAdmin'));
  check('scrub route: distinguishes 401 session from 403 forbidden',
    scrubRoute.includes('status: 401') && scrubRoute.includes('status: 403'));
  check('scrub route: both modes wired to the real lib functions',
    scrubRoute.includes("mode === 'apply'") &&
      scrubRoute.includes('applySignatureScrub(prisma)') &&
      scrubRoute.includes('inventorySignatureStock(prisma)'));

  const logbookUi = fs.readFileSync('src/app/app/m/logbook/LogbookUI.tsx', 'utf8');
  check('LogbookUI: stored SVGs still render as <img> data URIs (Block 0 intact)',
    logbookUi.includes('<img') &&
      logbookUi.includes('data:image/svg+xml;utf8,${encodeURIComponent(s.signatureSvg)}'));
}

if (failures > 0) {
  console.log(`\n${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('\nAll signature-SVG (CRIT-4 Block 2) checks passed.');
