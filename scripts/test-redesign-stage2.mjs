/* Etapa 2 do redesign (16/dez/2026, aprovação do dono — "Manda ver" /
   "Aprovado"; mocks auditoria/mock-limpeza-2026-12-16 home*.html +
   my-hangar.html; veredicto §2, §6, §8, §10; checklist (ii), (iii),
   (v), (vii)). Guarda no código + JORNADAS executáveis:
   (1) taxonomia canónica em lib/spaces.ts (AME por licença + REGS
       próprio; FAA UM espaço A&P; ANAC Básico base partilhada; EASA
       por trilha sem worlds de progresso; Logbook NUNCA espaço;
       bundles nunca são produtos-espaço);
   (2) regras puras executadas com contas-fixture (transpilação de
       lib/spaces.ts com o compilador TS da casa): estados A/B/C/D,
       basic sintético não activa, expirado, bundle → membros;
   (3) read-model no servidor deriva de acesso efectivo + actividade
       (getUserAccess + getProgressSummary), NUNCA de Purchase;
   (4) Student Home em /app: SEM CommunityStats/ChooserDoors, com os
       quatro estados, Sample Quiz primário no A, retoma no D a partir
       da última posição, conquistas em DOIS cartões separados e
       nenhum "overall";
   (5) My Hangar rota real com os três estados + nota de ferramentas;
   (6) sidebar: My Hangar = rota + espaços activos via /api/me/spaces,
       SEM duplicados pessoais; Ranking na Shelf 05; Instruções+Ajuda
       no grupo final.
   Run from the repo root:  node scripts/test-redesign-stage2.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(new URL('../package.json', import.meta.url));
const ts = require('typescript');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const spaces = read('src/lib/spaces.ts');
const spacesServer = read('src/lib/spacesServer.ts');
const home = read('src/app/app/page.tsx');
const myHangar = read('src/app/app/my-hangar/page.tsx');
const sidebar = read('src/components/layout/AppSidebar.tsx');
const api = read('src/app/api/me/spaces/route.ts');

/* (1) taxonomia */
for (const frag of [
  "'ame-m'", "'ame-e'", "'ame-s'", "'ame-balloons'", "'ame-regs'",
  "'faa-ap'", "'anac-basico'", "'anac-cel'", "'anac-gmp'", "'anac-avi'",
  "'easa-a'", "'easa-b1'", "'easa-b2'", "'easa-b3'",
]) check(`taxonomia: espaço ${frag}`, spaces.includes(frag));
check('taxonomia: FAA é UM espaço com os 3 produtos',
  /'faa-ap'[\s\S]{0,300}'faa-general', 'faa-airframe', 'faa-powerplant'/.test(spaces));
check('taxonomia: CEL/GMP/AVI ligam à base partilhada anac-basico',
  (spaces.match(/'anac-basico'\)/g) || []).length >= 3);
check('taxonomia: EASA sem worlds de progresso (actividade honesta null)',
  /'easa-b1'[\s\S]{0,200}\[\]/.test(spaces));
check('taxonomia: Logbook nunca é produto-espaço (isSpaceProduct)',
  spaces.includes("k !== 'logbook'") && !/productKeys: \[[^\]]*'logbook'/.test(spaces));
check('taxonomia: bundles nunca são produtos-espaço',
  spaces.includes("!k.endsWith('-bundle')") && spaces.includes("k !== 'bundle'"));

/* (2) jornadas executáveis sobre as regras puras */
const js = ts.transpileModule(spaces, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const mod = { exports: {} };
new Function('module', 'exports', js)(mod, mod.exports);
const { classifySpaceState, deriveHomeState, LICENCE_SPACE_DEFS, courseSpaceDef } = mod.exports;
const DAY = 24 * 60 * 60 * 1000;
const now = 1_800_000_000_000;

// Jornada 1 — conta nova, só basic sintético → nenhum espaço activo → A
check('J1 estado A: basic sintético NÃO activa espaço',
  classifySpaceState({ premiumValid: false, premiumExpired: false, started: false }) === 'available');
check('J1 estado A: deriveHomeState(0) = A',
  deriveHomeState({ activeCount: 0, lastActivityAt: null, now }) === 'A');
// Jornada 2 — uma compra (EASA B1 premium, sem actividade) → B
check('J2 estado B: premium válido activa',
  classifySpaceState({ premiumValid: true, premiumExpired: false, started: false }) === 'active');
check('J2 estado B: 1 activo sem actividade = B',
  deriveHomeState({ activeCount: 1, lastActivityAt: null, now }) === 'B');
// Jornada 3 — várias compras + actividade recente → C; foco = mais recente (ordenado no servidor)
check('J3 estado C: ≥2 activos + actividade <30d = C',
  deriveHomeState({ activeCount: 3, lastActivityAt: now - 2 * DAY, now }) === 'C');
check('J3: bundle explode — defs não contêm nenhum produto bundle',
  LICENCE_SPACE_DEFS.every((d) => d.productKeys.every((k) => !k.includes('bundle'))));
// Jornada 4 — regresso após inactividade → D
check('J4 estado D: activo com actividade >30d = D',
  deriveHomeState({ activeCount: 1, lastActivityAt: now - 40 * DAY, now }) === 'D');
check('J4 estado D: ≥2 activos parados >30d também é D (não C)',
  deriveHomeState({ activeCount: 4, lastActivityAt: now - 31 * DAY, now }) === 'D');
// Expirado + free iniciado
check('expirado: premium caducado sem actividade = expired',
  classifySpaceState({ premiumValid: false, premiumExpired: true, started: false }) === 'expired');
check('free iniciado: actividade real activa mesmo sem premium',
  classifySpaceState({ premiumValid: false, premiumExpired: false, started: true }) === 'active');
check('curso = um espaço (courseSpaceDef, world fam + prefixo)',
  (() => { const d = courseSpaceDef({ slug: 'a220', product: 'fam-a220', title: 'A220', aircraft: 'A220', category: 'fam', home: '/app/fam/a220' }); return d.progressWorlds[0] === 'fam' && d.modulePrefix === 'fam-a220-'; })());

/* (3) read-model */
check('read-model: deriva de getUserAccess + getProgressSummary',
  spacesServer.includes('getUserAccess') && spacesServer.includes('getProgressSummary'));
check('read-model: NUNCA lê Purchase',
  !spacesServer.includes('prisma.purchase') && !spacesServer.includes('.purchase.findMany'));
check('read-model: exame qualificante vem de examSeries (deck inteiro)',
  spacesServer.includes('examSeries'));
check('read-model: EASA progressTracked=false (sem zeros inventados)',
  spacesServer.includes('progressTracked: tracked') && spaces.includes('progressWorlds: string[]'));

/* (4) Student Home */
check('home: SEM contadores crus (CommunityStats fora) e SEM ChooserDoors',
  !home.includes('<CommunityStats') && !home.includes('<ChooserDoors') && !home.includes('components/chooser/ChooserDoors'));
check('home: quatro estados renderizados (A/B/C/D)',
  ['homeState === \'A\'', 'homeState === \'B\'', 'homeState === \'C\'', 'homeState === \'D\''].every((f) => home.includes(f)));
check('home A: Sample Quiz é a acção primária (ROUTES.sampleQuiz)',
  home.includes('ROUTES.sampleQuiz') && home.includes('stTakeSample'));
check('home A: linha de acesso (stFreeLimits) + handbooks + compass',
  home.includes('stFreeLimits') && home.includes('ROUTES.handbook') && home.includes('ROUTES.compassSheets'));
check('home D: retoma da última posição (stPickUpT + stLastActPre + ContentLine)',
  home.includes('stPickUpT') && home.includes('stLastActPre'));
check('home: conquistas em DOIS cartões separados; nenhum overall',
  home.includes('stLatestExamT') && home.includes('stContentTPre') && !/overall/i.test(home));
// CONTRATO ACTUALIZADO — encolhimento do Around the Hangar
// (16/dez/2026, decisão do dono na revisão da página ao vivo: os três
// cartões com itens recentes incomodavam; oferecido remover vs
// encolher, ele escolheu ENCOLHER). A verificação original (cartões
// alimentados por getForumLobbyActivity/getHistoryLobbyActivity/
// getLatestNews) foi substituída: agora é UMA linha — rótulo
// stAroundT + ligações de texto para os mesmos três destinos — sem
// cartões, sem títulos/manchetes e sem as buscas de actividade.
check('home: Around the Hangar ENCOLHIDO a uma linha de ligações (fórum/history/news)',
  home.includes('stAroundT') && home.includes('ROUTES.forum') && home.includes('ROUTES.history') && home.includes('ROUTES.news'));
check('home: Around SEM cartões nem buscas de actividade (fetches removidos da home)',
  !home.includes('getForumLobbyActivity') && !home.includes('getHistoryLobbyActivity') &&
  !home.includes('getLatestNews') && !home.includes('getHubLobbyActivity') && !home.includes('stAroundD'));
check('home: conquistas escondidas no estado A',
  home.includes("homeState !== 'A' && focus"));
// REGRA DO DONO (21/dez/2026): a secção de espaços da home mostra o
// conjunto COMPLETO com acesso, na ordem fixa (activeOrdered) — a
// prévia slice(0,3) ordenada por actividade escondia a Licence S.
// REFINAMENTO DO DONO (21/dez/2026): agrupado POR CASA
// (SpaceGroups sobre activeOrdered) — cada casa com o seu nome como
// título e tudo o que ela oferece, nunca uma lista corrida.
check('home: espaços = conjunto completo na ordem fixa, agrupados por casa (SEM slice)',
  myHangar.includes('activeOrdered') && !home.includes('active.slice(0, 3)') && !home.includes('active.slice(0,3)'));
check('home: as CASAS são a entrada (getHousesOverview + HouseCard, hierarquia 21/dez 01:23)',
  home.includes('getHousesOverview') && home.includes('HouseCard') && home.includes('hsHousesT'));
check('read-model: activeOrdered existe (licenças → FAM → Training)',
  spacesServer.includes('activeOrdered') && spacesServer.includes('byCanonicalOrder'));
check('casas: SPACE_HOUSES + groupSpacesByHouse registados em lib/spaces (6 casas, ordem fixa)',
  spaces.includes('SPACE_HOUSES') && spaces.includes('groupSpacesByHouse') &&
  spaces.includes("family: 'ame'") && spaces.includes("family: 'training'"));

/* (5) My Hangar */
check('my-hangar: três secções (active/expired/available)',
  myHangar.includes('mhActiveT') && myHangar.includes('mhExpiredT') && myHangar.includes('mhAvailableT'));
check('my-hangar: expirado discreto (quiet) + renovação via SpaceCard → /pricing',
  myHangar.includes('quiet') && read('src/components/student-home/SpaceBits.tsx').includes("'/pricing'"));
check('my-hangar: nota de fecho — ferramentas não são espaços',
  myHangar.includes('mhToolsNote'));
check('my-hangar: base partilhada ANAC como ligação (mhSharedBasePre)',
  myHangar.includes('mhSharedBasePre'));
check('my-hangar: Active na ordem fixa, agrupado por casa (SpaceGroups sobre activeOrdered)',
  myHangar.includes('spaces={model.activeOrdered}') && myHangar.includes('spaces={model.expired}') &&
  myHangar.includes('spaces={model.available}'));

/* (6) sidebar */
check('sidebar: My Hangar → rota real + espaços via /api/me/spaces',
  sidebar.includes('ROUTES.myHangar') && sidebar.includes("fetch('/api/me/spaces')"));
check('sidebar: SEM duplicados pessoais na zona (medals/plans/account)',
  !sidebar.includes("t('sbMedals')") && !sidebar.includes("t('myPlans')") && !sidebar.includes("t('myAccount')"));
check('sidebar: Ranking na Shelf 05 (depois do grupo house, com Hub One)',
  sidebar.indexOf("t('rkTitle')") > sidebar.indexOf("id: 'house'"));
check('sidebar: grupo final Instruções + Ajuda',
  sidebar.includes('houseHelp') && sidebar.includes('ROUTES.instructions') && sidebar.includes('ROUTES.help'));
check('api /api/me/spaces usa a mesma read-model (sidebarSpaces)',
  api.includes('getUserSpaces') && api.includes('sidebarSpaces'));

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
