/* Mission 4 · F11 (safe pieces only) — deck cache bounds + no HTTP
   caching of the per-user deck response.
   (a) decks.server.ts: the in-memory JSON cache must stay BOUNDED
       (entry cap with FIFO eviction through cacheSet) and fail-soft
       (a miss re-reads from disk; readJson still reads via fs).
   (b) /api/study/deck: the response carries the bank WITH answers and
       is gated per user (entitlement + F1 usage gate, re-evaluated on
       every request). It must NEVER gain a positive HTTP cache header
       (public / s-maxage / max-age>0 / stale-*) that could keep serving
       the deck after free usage is exhausted or an entitlement is
       revoked; the only allowed Cache-Control is `private, no-store`.
   The bigger F11 pieces (build-time question index for
   question-by-id, DB-backed forum search) are DESIGN-REGISTERED in
   the Mission 4 register, not implemented — this guard also pins
   that question-by-id still uses its in-process index (i.e. nobody
   silently half-migrated it).
   Run from the repo root:  node scripts/test-f11-deck-cache.mjs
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

const decks = fs.readFileSync('src/lib/study/decks.server.ts', 'utf8');
const route = fs.readFileSync('src/app/api/study/deck/route.ts', 'utf8');
const byId = fs.readFileSync('src/app/api/question-by-id/route.ts', 'utf8');

// (a) bounded in-memory cache
check('cache cap constant exists', /const CACHE_MAX_ENTRIES = \d+;/.test(decks));
check('cacheSet enforces the cap before inserting', /function cacheSet\(rel: string, parsed: unknown\) \{[^}]*cache\.size >= CACHE_MAX_ENTRIES[^}]*cache\.delete\(oldest\)/.test(decks));
check('readJson inserts through cacheSet (single cache.set, inside cacheSet)', decks.includes('cacheSet(rel, parsed);') && (decks.match(/cache\.set\(/g) ?? []).length === 1);
check('readJson still re-reads from disk on a miss (fail-soft)', decks.includes('await fs.readFile(path.join(DATA_DIR, rel)'));
check('cache Map still keyed by relative path', decks.includes('const cache = new Map<string, unknown>();'));

// (b) no positive HTTP caching on the deck route
check('deck route sets Cache-Control: private, no-store', route.includes("'Cache-Control': 'private, no-store'"));
check('deck route has no public/s-maxage caching', !/s-maxage|Cache-Control': 'public/.test(route));
check('deck route has no positive max-age', !/max-age=[1-9]/.test(route));

// design-registered pieces stay untouched in this round
check('question-by-id still uses its in-process index (redesign registered, not half-done)', byId.includes('getQuestionIndex') || byId.includes('INDEX_TTL_MS') || byId.includes('buildIndex'));

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
