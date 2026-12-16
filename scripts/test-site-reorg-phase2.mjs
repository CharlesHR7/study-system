/* Fase 2 da reorganização do site (despacho do proprietário,
   16/dez/2026 — "Despacha a Fase 2 (área interna)"; autorização
   expressa de execução no repositório, 14:07 CST). Guarda no código:
   (1) a barra lateral do aluno (AppSidebar) segue o MESMO mapa da
   Fase 1 — 5 prateleiras na ordem aprovada + a zona "My Hangar";
   (2) os itens de família/curso saem dos REGISTOS (FAMILIES /
   FAM_COURSES), nunca de listas escritas à mão;
   (3) PARIDADE DE DESTINOS: cada destino do inventário ANTES
   (cabeçalho do app + Lobby + ChooserDoors, plano de execução em
   auditoria/plano-fase2-area-interna-2026-12-16.md) continua ligado
   a partir de layout+sidebar+Lobby+ChooserDoors — nenhum destino
   removido;
   (4) os hrefs da sidebar saem SÓ de rotas conhecidas (ROUTES /
   registos / literais da lista branca) — nenhum URL inventado;
   (5) sessão preservada: cabeçalho, guarda /api/auth/me, caixa de
   correspondência e LogoutButton do layout INTOCADOS; a sidebar
   omite-se em /app/admin;
   (6) família i18n sb* presente nos 4 dicionários (a paridade total
   é da guarda test-i18n-parity).
   Run from the repo root:  node scripts/test-site-reorg-phase2.mjs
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
const read = (p) => fs.readFileSync(p, 'utf8');

const sidebar = read('src/components/layout/AppSidebar.tsx');
const layout = read('src/app/app/layout.tsx');
const lobby = read('src/app/app/page.tsx');
const chooser = read('src/components/chooser/ChooserDoors.tsx');
const families = read('src/lib/families.ts');
const i18n = read('src/lib/i18n.tsx');
const routesSrc = read('src/lib/routes.ts');

/* (1) ordem das prateleiras + My Hangar na sidebar */
const groupOrder = ["id: 'exams'", "id: 'fam'", "id: 'training'", "id: 'career'", "id: 'house'"].map(
  (s) => sidebar.indexOf(s),
);
check(
  'sidebar: 5 prateleiras presentes e na ordem aprovada',
  groupOrder.every((i) => i >= 0) && groupOrder.every((v, i, a) => i === 0 || v > a[i - 1]),
  JSON.stringify(groupOrder),
);
check(
  'sidebar: My Hangar depois das prateleiras',
  sidebar.indexOf('sbMyHangar') > groupOrder[4],
);
check(
  "sidebar: prateleira 5 com o título editorial 'The House' (shHouseTitle)",
  sidebar.includes("titleKey: 'shHouseTitle'"),
);
check(
  'sidebar: títulos das prateleiras reutilizam as chaves sh* da Fase 1',
  ['shExams', 'shFam', 'shTraining', 'shCareer'].every((k) => sidebar.includes(`'${k}'`)),
);

/* (2) itens vindos dos registos */
check(
  'sidebar: famílias de licença derivadas de FAMILIES (homeRoute)',
  sidebar.includes('FAMILIES.filter') && sidebar.includes('f.homeRoute'),
);
check(
  'sidebar: cursos FAM derivados de FAM_COURSES (category fam)',
  sidebar.includes('FAM_COURSES.filter') && sidebar.includes("c.category === 'fam'"),
);
check(
  'sidebar: cursos Training derivados de FAM_COURSES (category training)',
  sidebar.includes("c.category === 'training'") && sidebar.includes('/app/training/${c.slug}'),
);

/* (2b) conteúdos de My Hangar */
/* CONTRATO NOVO — Etapa 1 do redesign (16/dez/2026, "uma função, uma
   casa principal"): a caixa de correspondência e o Sign out SAÍRAM da
   zona My Hangar da sidebar — a caixa vive SÓ no envelope do
   cabeçalho e o Sign out SÓ no painel do avatar. Os restantes itens
   da zona ficam até à Etapa 2. As verificações originais (caixa +
   sign out na sidebar) foram substituídas por estas. */
const myHangarBits = [
  'ROUTES.ranking',
  "'sbMedals'",
  'ROUTES.plans',
  'ROUTES.logbook',
  'ROUTES.account',
  'ROUTES.instructions',
  'ROUTES.help',
];
check(
  'My Hangar: ranking, medalhas/progresso, planos, logbook, conta, instruções e ajuda continuam',
  myHangarBits.every((b) => sidebar.includes(b)),
  myHangarBits.filter((b) => !sidebar.includes(b)).join(', '),
);
check(
  'My Hangar (Etapa 1): SEM caixa de correspondência e SEM sign out na sidebar',
  !sidebar.includes('ROUTES.notifications') &&
    !sidebar.includes('sbSignOut') &&
    !sidebar.includes('/api/auth/logout') &&
    !sidebar.includes("fetch('/api/notifications'"),
);
check(
  'cabeçalho (Etapa 1): a caixa vive no envelope do header (fetch /api/notifications)',
  layout.includes("fetch('/api/notifications'"),
);

/* (3) paridade de destinos — resolver ROUTES.* e literais nas fontes */
const routeMap = {};
for (const m of routesSrc.matchAll(/(\w+):\s*'(\/[^']*)'/g)) routeMap[m[1]] = m[2];
function destinationsOf(src) {
  const out = new Set();
  for (const m of src.matchAll(/'(\/app[^']*|\/(?:instructions|help|feedback|about|terms|privacy|become-[a-z]+))'/g))
    out.add(m[1].split('#')[0]);
  for (const m of src.matchAll(/ROUTES\.(\w+)/g)) {
    const p = routeMap[m[1]];
    if (p) out.add(p.split('#')[0]);
  }
  return out;
}
const union = new Set([
  ...destinationsOf(layout),
  ...destinationsOf(sidebar),
  ...destinationsOf(lobby),
  ...destinationsOf(chooser),
  // destinos servidos pela sidebar a partir do registo de famílias
  ...destinationsOf(families),
]);
const BEFORE = [
  // cabeçalho do app
  '/app', '/app/hub', '/app/faa', '/app/anac', '/app/fam', '/app/hub-one',
  '/app/notifications', '/app/ranking', '/app/account',
  // portas do Lobby
  '/app/easa', '/app/training', '/app/hub-one/queue', '/app/logbook',
  '/app/compass',
  // editorial do Lobby
  '/app/news', '/app/history', '/app/library',
  // recursos (rodapé do Lobby)
  '/instructions', '/become-ame', '/become-ap', '/become-mma',
  '/help', '/feedback', '/about', '/terms', '/privacy',
];
const missing = BEFORE.filter((d) => !union.has(d));
check(
  'paridade: todos os destinos do inventário ANTES continuam ligados',
  missing.length === 0,
  `em falta: ${missing.join(', ')}`,
);

/* (4) hrefs da sidebar só de rotas conhecidas */
const KNOWN_ROUTE_KEYS = new Set([
  'appHome', 'notifications', 'ranking', 'plans', 'logbook', 'account',
  'instructions', 'help', 'feedback', 'becomeAme', 'becomeAp', 'becomeMma',
  'hubOne', 'forum', 'history', 'news', 'library', 'training', 'fam',
  'compassSheets', 'famCourse', 'landing',
]);
const usedKeys = [...sidebar.matchAll(/ROUTES\.(\w+)/g)].map((m) => m[1]);
const unknownKeys = [...new Set(usedKeys)].filter((k) => !KNOWN_ROUTE_KEYS.has(k));
check(
  'sidebar: só usa chaves ROUTES da lista de rotas conhecidas',
  unknownKeys.length === 0,
  unknownKeys.join(', '),
);
const literalHrefs = [...sidebar.matchAll(/'(\/[^']*)'/g)]
  .map((m) => m[1])
  .filter((s) => s.startsWith('/app/') || s.startsWith('/api/'));
const KNOWN_LITERALS = new Set(['/app/easa/readiness', '/api/notifications', '/api/auth/logout']);
const unknownLiterals = literalHrefs.filter(
  (s) => !KNOWN_LITERALS.has(s) && !s.startsWith('/app/admin'),
);
check(
  'sidebar: literais de rota só da lista branca (readiness + APIs + omissão admin)',
  unknownLiterals.length === 0,
  unknownLiterals.join(', '),
);

/* (5) sessão e casca preservadas */
check(
  'layout: guarda de sessão /api/auth/me intacta',
  layout.includes("fetch('/api/auth/me'"),
);
check(
  'layout: cabeçalho enxuto da Etapa 1 (caixa + idioma compacto + avatar; SEM Worlds, SEM LogoutButton, SEM troféu)',
  layout.includes('NotificationMailbox') &&
    layout.includes('CompactLanguageMenu') &&
    layout.includes('AvatarMenu') &&
    !layout.includes('WorldsMenu') &&
    !layout.includes('<LogoutButton />') &&
    !layout.includes('LanguageSwitcher') &&
    !layout.includes('Trophy'),
);
check(
  'layout: contentor mantém max-w-7xl (AD-02) e monta a AppSidebar',
  layout.includes('max-w-7xl') && layout.includes('<AppSidebar />'),
);
check(
  'sidebar: omitida em /app/admin',
  sidebar.includes("startsWith('/app/admin')"),
);
check(
  'sidebar: painel móvel recolhível (lg:hidden) + aside sticky desktop',
  sidebar.includes('lg:hidden') && sidebar.includes('sticky top-24'),
);

/* (6) família sb* nos 4 dicionários */
for (const key of ['sbHome', 'sbMyHangar', 'sbMedals', 'sbSheets', 'sbForum', 'sbSignOut', 'sbSigningOut', 'sbMenu']) {
  const count = (i18n.match(new RegExp(`    ${key}:`, 'g')) ?? []).length;
  check(`i18n: ${key} presente ×4`, count === 4, `encontrado ×${count}`);
}

console.log(failures === 0 ? '\nPHASE2 GUARD: ALL PASS' : `\nPHASE2 GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
