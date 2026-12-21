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
   é da guarda test-i18n-parity);
   (7) barra recolhível (16/dez/2026): botão no cabeçalho sempre
   visível, persistência no aparelho, barra fechada inert — a
   paridade de (3) continua a medir-se sobre a barra aberta.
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
const families = read('src/lib/families.ts');
const i18n = read('src/lib/i18n.tsx');
const routesSrc = read('src/lib/routes.ts');

/* (1) ordem das prateleiras + My Hangar na sidebar */
const groupOrder = ["id: 'exams'", "id: 'fam'", "id: 'training'", "id: 'career'", "id: 'magazine'", "id: 'house'"].map(
  (s) => sidebar.indexOf(s),
);
check(
  'sidebar: 6 prateleiras presentes e na ordem aprovada (divisão 19/dez/2026)',
  groupOrder.every((i) => i >= 0) && groupOrder.every((v, i, a) => i === 0 || v > a[i - 1]),
  JSON.stringify(groupOrder),
);
check(
  'sidebar: My Hangar depois das prateleiras',
  sidebar.indexOf('sbMyHangar') > groupOrder[5],
);
check(
  "sidebar: prateleira 5 Aviation Magazine + prateleira 6 The House (19/dez/2026)",
  sidebar.includes("titleKey: 'shMagazine'") && sidebar.includes("titleKey: 'shHouseTitle'"),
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
// CONTRATO ACTUALIZADO — Etapa 2 do redesign (16/dez/2026, aprovação
// do dono; veredicto §10 "uma função, uma casa principal"; guarda
// própria em test-redesign-stage2.mjs): a zona My Hangar deixou de ser
// uma lista de duplicados pessoais. Agora: rota real My Hangar
// (ROUTES.myHangar + sbMySpaces) + espaços activos via /api/me/spaces;
// Ranking na Shelf 05; Instruções/Ajuda no grupo final da casa;
// Logbook continua na Shelf 04 (ROUTES.logbook). Medalhas/planos/conta
// NÃO estão na sidebar — a casa deles é a página da conta e o painel
// do avatar (Etapa 1). Nada foi apagado em silêncio: cada destino
// continua alcançável (paridade na secção (3)).
const myHangarBits = [
  'ROUTES.myHangar',
  "'sbMySpaces'",
  "fetch('/api/me/spaces')",
  'ROUTES.ranking',
  'ROUTES.logbook',
  'ROUTES.instructions',
  'ROUTES.help',
];
check(
  'My Hangar (Etapa 2): rota real + espaços activos; ranking/logbook/instruções/ajuda nas suas prateleiras',
  myHangarBits.every((b) => sidebar.includes(b)),
  myHangarBits.filter((b) => !sidebar.includes(b)).join(', '),
);
check(
  'My Hangar (Etapa 2): SEM duplicados pessoais na sidebar (medalhas/planos/conta são da conta/avatar)',
  !sidebar.includes("'sbMedals'") && !sidebar.includes('ROUTES.plans') && !sidebar.includes('ROUTES.account'),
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
// Etapa 2: o ChooserDoors já NÃO é renderizado em /app (a Student
// Home substituiu o Lobby) — saiu da união. A paridade mede-se agora
// em layout + sidebar + Student Home + registo de famílias. Uma
// excepção justificada e verificada abaixo: /app/hub-one/queue
// (ligada a partir da página Hub One, ROUTES.hubQueue). A antiga
// excepção /app/compass saiu do inventário: a família legada da
// Bússola foi aposentada (ordem do dono, 21/dez/2026) e o URL antigo
// redireciona no middleware para o índice de folhas — verificado
// abaixo.
const union = new Set([
  ...destinationsOf(layout),
  ...destinationsOf(sidebar),
  ...destinationsOf(lobby),
  // destinos servidos pela sidebar a partir do registo de famílias
  ...destinationsOf(families),
]);
check(
  'paridade (Etapa 2): fila do Hub ligada a partir da página Hub One',
  read('src/app/app/hub-one/page.tsx').includes('ROUTES.hubQueue'),
);
check(
  'aposentação da Bússola: /app/compass redireciona no middleware para o índice de folhas (caminho novo /app/sheets)',
  read('src/middleware.ts').includes("pathname === '/app/compass'") &&
    read('src/middleware.ts').includes("url.pathname = '/app/sheets'"),
);
check(
  'leitor das folhas no caminho novo: /app/compass/sheets/* redireciona 308 para /app/sheets/* no middleware',
  read('src/middleware.ts').includes("pathname === '/app/compass/sheets'") &&
    read('src/middleware.ts').includes("pathname.startsWith('/app/compass/sheets/')") &&
    read('src/lib/routes.ts').includes("compassSheets: '/app/sheets'"),
);
const BEFORE = [
  // cabeçalho do app
  '/app', '/app/hub', '/app/faa', '/app/anac', '/app/fam', '/app/hub-one',
  '/app/notifications', '/app/ranking', '/app/account',
  // portas do Lobby
  '/app/easa', '/app/training', '/app/hub-one/queue', '/app/logbook',
  // editorial do Lobby
  '/app/news', '/app/history', '/app/cases', '/app/library',
  // recursos (rodapé do Lobby)
  '/instructions', '/become-ame', '/become-ap', '/become-mma',
  '/help', '/feedback', '/about', '/terms', '/privacy',
];
const missing = BEFORE.filter(
  (d) => !union.has(d) && d !== '/app/hub-one/queue',
);
check(
  'paridade: todos os destinos do inventário ANTES continuam ligados',
  missing.length === 0,
  `em falta: ${missing.join(', ')}`,
);

/* (4) hrefs da sidebar só de rotas conhecidas */
const KNOWN_ROUTE_KEYS = new Set([
  'appHome', 'notifications', 'ranking', 'plans', 'logbook', 'account',
  'instructions', 'help', 'feedback', 'becomeAme', 'becomeAp', 'becomeMma',
  'hubOne', 'english', 'math', 'metrology', 'forum', 'history', 'news', 'cases', 'library', 'training', 'fam', 'myHangar',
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
const KNOWN_LITERALS = new Set(['/app/easa/readiness', '/api/notifications', '/api/auth/logout', '/api/me/spaces']);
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
  // Contrato actualizado (16/dez/2026, barra recolhível — pedido do
  // dono): o layout monta a AppSidebar COM a prop do estado de
  // recolha; a montagem e o max-w-7xl (AD-02) mantêm-se.
  'layout: contentor mantém max-w-7xl (AD-02) e monta a AppSidebar (com a prop collapsed)',
  layout.includes('max-w-7xl') && layout.includes('<AppSidebar collapsed={sidebarCollapsed} />'),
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
for (const key of ['sbHome', 'sbMyHangar', 'sbMedals', 'sbSheets', 'sbForum', 'sbSignOut', 'sbSigningOut', 'sbMenu', 'sbCollapse', 'sbExpand']) {
  const count = (i18n.match(new RegExp(`    ${key}:`, 'g')) ?? []).length;
  check(`i18n: ${key} presente ×4`, count === 4, `encontrado ×${count}`);
}

/* (7) barra lateral recolhível (pedido do dono, 16/dez/2026 — abrir e
   fechar para o lado, como na aba da conversa, para estudar sem
   distrações). Contrato ORIGINAL: botão no cabeçalho, sempre visível.
   REFINAMENTO do dono (16/dez/2026, 17:47 — "esse icone nao ficou tao
   intuitivo" + "devíamos mover ele pra perto da barra lateral"), que
   SUPERSEDE os dois primeiros checks desta secção: o botão sai do
   cabeçalho e vive no TOPO DA ZONA DA BARRA, colado por cima do
   cartão da AppSidebar, num invólucro sticky que acompanha a barra
   (sempre visível, nos dois estados, nunca dentro do elemento que
   recolhe); ícone ÚNICO PanelLeft (sem troca de glifo por estado) +
   rótulo visível "Menu" (sbMenu) + tratamento de botão (borda/fundo/
   sombra). O resto do contrato mantém-se: só desktop, fora de
   /app/admin; o estado persiste no aparelho (localStorage); a barra
   fechada anima para largura 0 e fica inert; aberta, a paridade da
   secção (3) mede-se sobre o mesmo SidebarNav de sempre; o móvel
   (botão Menu + painel) não muda. */
check(
  'recolhível: botão SidebarToggle com ícone único PanelLeft, rótulo visível Menu, tratamento de botão e aria',
  layout.includes('function SidebarToggle') &&
    layout.includes("t('sbCollapse')") &&
    layout.includes("t('sbExpand')") &&
    layout.includes('aria-expanded') &&
    layout.includes('<PanelLeft className="h-5 w-5" />') &&
    !layout.includes('PanelLeftClose,') &&
    !layout.includes('<PanelLeftClose') &&
    !layout.includes('<PanelLeftOpen') &&
    layout.includes("<span>{t('sbMenu')}</span>") &&
    layout.includes('border border-[#d7dee8] bg-white'),
);
check(
  'recolhível: botão montado UMA vez, DEPOIS do cabeçalho, colado à barra (invólucro sticky da zona)',
  (layout.match(/<SidebarToggle/g) ?? []).length === 1 &&
    layout.indexOf('<SidebarToggle') > layout.indexOf('</header>') &&
    layout.indexOf('<SidebarToggle') < layout.indexOf('<AppSidebar') &&
    layout.includes('lg:sticky lg:top-24 lg:shrink-0'),
);
check(
  'recolhível: botão só em desktop (invólucro hidden lg:block) e só onde a barra existe (fora de /app/admin)',
  layout.includes('mb-3 hidden lg:block') &&
    layout.includes('!isAdminArea &&') &&
    layout.includes("startsWith('/app/admin')"),
);
check(
  'recolhível: estado persiste no aparelho (localStorage h101.sidebar.collapsed), aberta por omissão',
  layout.includes("SIDEBAR_STORAGE_KEY = 'h101.sidebar.collapsed'") &&
    layout.includes('localStorage.getItem(SIDEBAR_STORAGE_KEY)') &&
    layout.includes('localStorage.setItem(SIDEBAR_STORAGE_KEY') &&
    layout.includes('useState(false)'),
);
check(
  'recolhível: o contentor devolve o espaço à coluna de conteúdo (gap 0 quando fechada)',
  layout.includes("sidebarCollapsed ? 'lg:gap-0' : 'lg:gap-6'"),
);
check(
  'recolhível: a barra aceita a prop e anima (w-0 + deslize) ficando inert; aberta mantém os 264px',
  sidebar.includes('{ collapsed = false }') &&
    sidebar.includes("collapsed ? 'w-0 opacity-0' : 'w-[264px] opacity-100'") &&
    sidebar.includes('inert={collapsed}') &&
    sidebar.includes('transition-all duration-300'),
);
check(
  'recolhível: móvel intacto (botão Menu + painel recolhível próprios, sem a prop)',
  sidebar.includes('lg:hidden') && sidebar.includes('setMobileOpen') && sidebar.includes('aria-expanded={mobileOpen}'),
);

console.log(failures === 0 ? '\nPHASE2 GUARD: ALL PASS' : `\nPHASE2 GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
