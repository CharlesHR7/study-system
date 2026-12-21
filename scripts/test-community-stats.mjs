/* Mission 4 · NF-02 — tests for the pure community-stats logic
   (src/lib/communityStats.ts): payload validation, plural choice,
   {n} filling with locale grouping, and the TTL cache used by the
   public endpoint. Honesty rule under test: anything that is not a
   pair of real non-negative integer counts is rejected (the client
   hides the block instead of showing a doubtful number).
   Run from the repo root:  node scripts/test-community-stats.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const src = fs.readFileSync('src/lib/communityStats.ts', 'utf8');
const out = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
fs.writeFileSync('/tmp/communityStats.cjs', out);
const lib = require('/tmp/communityStats.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`  FAIL ${label} ${extra}`);
  }
}

// --- payload validation -------------------------------------------------
check('valid payload accepted', lib.isCommunityStats({ registered: 12, online: 3 }) === true);
check('zeros accepted (real counts can be 0)', lib.isCommunityStats({ registered: 0, online: 0 }) === true);
check('null rejected', lib.isCommunityStats(null) === false);
check('string rejected', lib.isCommunityStats('12') === false);
check('missing field rejected', lib.isCommunityStats({ registered: 12 }) === false);
check('negative rejected', lib.isCommunityStats({ registered: -1, online: 0 }) === false);
check('decimal rejected', lib.isCommunityStats({ registered: 1.5, online: 0 }) === false);
check('numeric string rejected', lib.isCommunityStats({ registered: '12', online: 3 }) === false);
check('NaN rejected', lib.isCommunityStats({ registered: NaN, online: 0 }) === false);
check('error payload rejected', lib.isCommunityStats({ ok: false, error: 'x' }) === false);

// --- plural -------------------------------------------------------------
check('pluralForm(1) = One', lib.pluralForm(1) === 'One');
check('pluralForm(0) = Many', lib.pluralForm(0) === 'Many');
check('pluralForm(2) = Many', lib.pluralForm(2) === 'Many');
check('registeredKey(1)', lib.registeredKey(1) === 'cmRegisteredOne');
check('registeredKey(7)', lib.registeredKey(7) === 'cmRegisteredMany');
check('onlineKey(1)', lib.onlineKey(1) === 'cmOnlineOne');
check('onlineKey(0)', lib.onlineKey(0) === 'cmOnlineMany');

// --- {n} filling / locale grouping (number itself never altered) -------
check('fillCount en grouping', lib.fillCount('{n} aviators registered', 1234, 'en') === '1,234 aviators registered');
check('fillCount pt grouping', lib.fillCount('{n} aviadores registados', 1234, 'pt') === '1.234 aviadores registados');
check('fillCount es grouping', lib.fillCount('{n} sesión activa', 1234, 'es') === '1234 sesión activa');
check('fillCount small number untouched', lib.fillCount('{n} active session', 1, 'en') === '1 active session');
check('fillCount unknown lang falls back', lib.fillCount('{n} x', 5, 'fr') === '5 x');

// --- TTL cache ------------------------------------------------------------
const cache = lib.createTtlCache(60_000);
check('cache empty → null', cache.get(1_000) === null);
cache.set({ registered: 1, online: 1 }, 1_000);
check('cache hit within TTL', cache.get(1_000 + 59_999)?.registered === 1);
check('cache expired at TTL boundary', cache.get(1_000 + 60_000) === null);
cache.set({ registered: 2, online: 0 }, 5_000);
check('cache overwritten value served', cache.get(5_001)?.registered === 2);
cache.clear();
check('cache cleared → null', cache.get(5_002) === null);
check('TTL constant is 60s', lib.COMMUNITY_STATS_TTL_MS === 60_000);

// --- i18n keys exist in all four languages -------------------------------
const i18n = fs.readFileSync('src/lib/i18n.tsx', 'utf8');
for (const key of ['cmRegisteredOne', 'cmRegisteredMany', 'cmOnlineOne', 'cmOnlineMany']) {
  const count = (i18n.match(new RegExp(`${key}:`, 'g')) || []).length;
  check(`i18n key ${key} present ×4 (en/pt/es/fr)`, count === 4, `found ${count}`);
}
for (const text of [
  '{n} aviator registered', '{n} aviators registered', '{n} active session',
  '{n} aviador registado', '{n} aviadores registados', '{n} sessão activa',
  '{n} aviador registrado', '{n} aviadores registrados', '{n} sesión activa',
]) {
  check(`i18n text "${text}"`, i18n.includes(text));
}

// --- endpoint/route wiring (source-level) --------------------------------
const route = fs.readFileSync('src/app/api/community/stats/route.ts', 'utf8');
check('route has no auth import (public by design)', !route.includes('serverAuth') && !route.includes('getSessionUser'));
check('route sets s-maxage=60 cache header', route.includes('s-maxage=60'));
check('route returns 503 on failure (no fabricated numbers)', route.includes('status: 503'));
const server = fs.readFileSync('src/lib/communityStatsServer.ts', 'utf8');
check('server counts users', server.includes('prisma.user.count()'));
check('server counts non-expired sessions by distinct user', server.includes("groupBy") && server.includes('expiresAt'));
const comp = fs.readFileSync('src/components/community/CommunityStats.tsx', 'utf8');
check('component fetches the endpoint', comp.includes("fetch('/api/community/stats')"));
check('component validates payload before showing', comp.includes('isCommunityStats'));
// A landing vive desde a Fase 1 (16/dez/2026) em
// components/home/HomePage.tsx — src/app/page.tsx é o wrapper de
// servidor da metadata.
check('landing nova: faixa de números com factos verificados (sem CommunityStats)', !fs.readFileSync('src/components/home/HomePage.tsx', 'utf8').includes('CommunityStats'));
// Etapa 2 do redesign (16/dez/2026, veredicto §6 + mock): os
// contadores crus registered/online SAÍRAM da Student Home — o bloco
// "Around the Hangar" mostrava itens reais como portas, não
// contadores; a 16/dez/2026 o dono encolheu-o a uma linha de
// ligações. O componente vivia na landing até 21/dez/2026; a
// landing nova (mock aprovado) usa factos verificados na faixa de
// números — o componente e a API pública continuam a existir.
check('student home NÃO renders CommunityStats (contadores fora da home — Etapa 2)',
  !fs.readFileSync('src/app/app/page.tsx', 'utf8').includes('<CommunityStats'));

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
