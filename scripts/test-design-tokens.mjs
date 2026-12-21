/* Mission 4 · AD-08 + AD-07 (first surface) — design-token truth guard.
   AD-08: the radius/shadow tokens in globals.css must SAY the approved
   practice — --h101-radius-card: 30px (dominant content-card practice),
   --h101-radius-door: 26px (DoorShell practice) — while .card-std and
   .page-header keep their own explicit 28px (registered divergence,
   zero served-value change) and --h101-shadow-card keeps the soft
   shadow those global classes actually serve.
   AD-07: the chooser family (DoorCard.tsx + ChooserDoors.tsx) was the
   first migrated surface. The family was RETIRED with the Lobby in
   the Compass-family cleanup (owner's order, 2026-12-21), so the
   surface checks are gone with it; what remains guarded here is the
   token side of the equivalence — each migrated token must still be
   defined in globals.css with exactly its registered hex, so the
   computed colour cannot drift on the surfaces that use the tokens.
   Run from the repo root:  node scripts/test-design-tokens.mjs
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

const globals = fs.readFileSync('src/app/globals.css', 'utf8');

// Token definitions in globals.css: name -> raw value.
const defs = new Map();
for (const m of globals.matchAll(/(--h101-[a-z-]+):\s*([^;]+);/g)) {
  if (!defs.has(m[1])) defs.set(m[1], m[2].trim());
}

// --- AD-08: tokens tell the approved practice ---
check('AD-08 radius-card token = 30px (dominant content practice)', defs.get('--h101-radius-card') === '30px', `got ${defs.get('--h101-radius-card')}`);
check('AD-08 radius-door token = 26px (DoorShell practice)', defs.get('--h101-radius-door') === '26px', `got ${defs.get('--h101-radius-door')}`);
check('AD-08 shadow-card token keeps the served soft shadow', defs.get('--h101-shadow-card') === '0 8px 28px rgba(13, 33, 63, 0.08)', `got ${defs.get('--h101-shadow-card')}`);
check('AD-08 .card-std pins its own explicit 28px', /\.card-std \{[^}]*border-radius: 28px;/.test(globals));
check('AD-08 .page-header pins its own explicit 28px', /\.page-header \{[^}]*border-radius: 28px;/.test(globals));
check('AD-08 .card-link-focus follows the door radius token', /\.card-link-focus \{[^}]*border-radius: var\(--h101-radius-door\);/.test(globals));

// --- AD-07: exact token <-> hex equivalence for the migrated surface ---
const MIGRATED = {
  '--h101-ink': '#0d213f',
  '--h101-line': '#d7dee8',
  '--h101-bg': '#eef1f5',
  '--h101-faint': '#94a3b8',
  '--h101-on-navy-soft': '#cbd5e1',
  '--h101-amber': '#f59e0b',
  '--h101-amber-soft': '#fef3c7',
  '--h101-amber-ink': '#92400e',
};
for (const [token, hex] of Object.entries(MIGRATED)) {
  check(`AD-07 ${token} is defined as exactly ${hex}`, (defs.get(token) ?? '').toLowerCase() === hex, `got ${defs.get(token)}`);
}

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
