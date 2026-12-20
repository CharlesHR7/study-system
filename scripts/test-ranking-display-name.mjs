/* Ranking display name (Charles, Dec 19 2026): boards showed only
   the username ("AF"); the full name now appears ONLY with the
   student's explicit opt-in (MeritVisibility.showRealName, default
   false). The full name collected for certificates is never exposed
   retroactively. Run from repo root:
   node scripts/test-ranking-display-name.mjs */
import fs from 'node:fs';

let failures = 0;
function check(label, cond) {
  if (cond) console.log(`  ok  ${label}`);
  else { failures += 1; console.log(`FAIL  ${label}`); }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const server = read('src/lib/meritServer.ts');
check('display name requires explicit opt-in',
  server.includes('if (u.showRealName && u.fullName?.trim()) return u.fullName.trim();'));
check('fallback is username, never full name',
  server.includes("return u.username?.trim() || u.email.split('@')[0];"));
check('board rows carry displayName + showRealName',
  server.includes('displayName: displayName(s)') &&
  server.includes('showRealName: s.showRealName && !!s.fullName?.trim()'));
check('legacy fallback keeps board alive before prod SQL',
  server.includes('legacy.map((r) => ({ ...r, fullName: null, showRealName: false }))'));
check('setter upserts consent without touching hidden',
  server.includes('setRankingShowRealName') &&
  server.includes('SET "showRealName" = ${showRealName}'));

const schema = read('prisma/schema.prisma');
check('schema declares showRealName default false',
  /showRealName Boolean\s+@default\(false\)/.test(schema));

const sql = read('../ranking-display-name-prod.sql');
check('prod SQL adds showRealName default false, idempotent',
  sql.includes('ADD COLUMN IF NOT EXISTS "showRealName" BOOLEAN NOT NULL DEFAULT false'));

const api = read('src/app/api/merit/visibility/route.ts');
check('visibility API updates preferences partially',
  api.includes("typeof body?.hidden === 'boolean'") &&
  api.includes("typeof body?.showRealName === 'boolean'"));

const toggle = read('src/components/merit/RankingVisibilityToggle.tsx');
check('toggle reverts when server does not confirm saving',
  toggle.includes('j.saved !== true') && toggle.includes('setNameValue(!next)'));
check('toggle uses the opt-in label', toggle.includes("t('rkShowNameLabel')"));

const page = read('src/app/app/ranking/page.tsx');
check('ranking page shows displayName with @username beside it',
  page.includes('row.displayName || row.username') && page.includes('@{row.username}'));
check('ranking page reloads board after consent change',
  page.includes('onShowRealNameChange') && page.includes('loadBoard(world)'));

const mural = read('src/lib/courseMedalsServer.ts');
check('course mural uses the same consent rule',
  mural.includes('rankingDisplayName(u)') &&
  mural.includes('showRealName: !!r.showRealName && !!r.fullName?.trim()'));

const i18n = read('src/lib/i18n.tsx');
for (const key of ['rkShowNameLabel', 'rkShowNameHint', 'rkPrefSaveError']) {
  check(`i18n ${key} in 4 languages`,
    (i18n.match(new RegExp(`${key}:`, 'g')) ?? []).length === 4);
}
check('no stale "never real names" promise remains',
  !i18n.includes('never real names') && !i18n.includes('nunca o nome real') &&
  !i18n.includes('nunca el nombre real') && !i18n.includes('jamais les noms réels'));
check('instructions describe the opt-in in 4 languages',
  (i18n.match(/insMerit4:/g) ?? []).length === 4 &&
  i18n.includes('Show my full name on the rankings') &&
  i18n.includes('Mostrar meu nome completo nos rankings'));


const gate = read('src/components/merit/NameChoiceGate.tsx');
check('quick name-choice screen: one tap saves, not harsh blocking',
  gate.includes('onClick={() => pick(opt.value)}') &&
  gate.includes("t('ncLater')") && gate.includes('SNOOZE_KEY') &&
  gate.includes('j.required !== true') && gate.includes('j.saved !== true'));
check('full-name option needs the name; other options save in one tap',
  gate.includes("choice === 'full' && cleanName.length < 2"));
const layout = read('src/app/app/layout.tsx');
check('gate mounted in app shell (next login, every /app page)',
  layout.includes('<NameChoiceGate />'));
const choiceApi = read('src/app/api/merit/name-choice/route.ts');
check('name-choice API: required only when never chosen, fail-soft',
  choiceApi.includes('required: made === false') &&
  choiceApi.includes('saveRankingNameChoice'));
check('server: MeritVisibility row is the choice record, null = no lockout',
  server.includes('hasMadeRankingNameChoice') && server.includes('return null; // tabela ainda'));
for (const key of ['ncTitle', 'ncBody', 'ncChoiceFull', 'ncChoiceUsername', 'ncChoiceHidden', 'ncLater']) {
  check(`i18n ${key} in 4 languages`,
    (i18n.match(new RegExp(`${key}:`, 'g')) ?? []).length === 4);
}
check('instructions describe mandatory one-time choice',
  i18n.includes('At your next login you choose once') &&
  i18n.includes('No próximo login você escolhe uma vez'));

console.log(failures === 0 ? '\nAll ranking display-name checks passed.' : `\n${failures} failure(s).`);
process.exit(failures === 0 ? 0 : 1);
