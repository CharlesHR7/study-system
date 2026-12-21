/* Etapa B (Fase 1) — salas de membros do Hub One + guarda-chuva.
   Testa a lógica pura (src/lib/rooms/core.ts) contra os critérios de
   aceitação do pacote (A1, A2, matriz de permissões, marca >24h) e
   faz as verificações de FONTE dos critérios estruturais:
     A4 — nenhum caminho das salas escreve em HubPointsLedger /
          HubValidation (duas vias por construção);
     A5 — a denúncia de sala é objecto próprio (HubRoomFlag), porque
          HubModerationFlag.postId é FK obrigatória para HubPost;
     A6 — os poderes da casa escrevem HubRoomHouseAction (AuditEvent
          não serve: logbookId é FK obrigatória);
     A7 — as listagens por aeronave não conhecem salas; o directório
          filtra estado/listagem/visibilidade;
     guarda-chuva — o Lobby tem UMA porta (Hub One) e a página do
          Hub tem as três áreas ancoradas.
   Dados fabricados apenas; nenhuma base é tocada.
   Run from the repo root:  node scripts/test-member-rooms.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const src = fs.readFileSync('src/lib/rooms/core.ts', 'utf8');
const out = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
fs.writeFileSync('/tmp/roomsCore.cjs', out);
const lib = require('/tmp/roomsCore.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`  FAIL ${label} ${extra}`);
  }
}

const read = (p) => fs.readFileSync(p, 'utf8');

// ─── Normalização e slugs ────────────────────────────────────────────
check('normalize tira acentos e baixa', lib.normalizeRoomName('AME - Canadá') === 'ame canada');
check('normalize colapsa espaços', lib.normalizeRoomName('  Sala   dos  Mecânicos ') === 'sala dos mecanicos');
check('slug da ponte', lib.roomSlugFromName('AME - Canadá') === 'ame-canada');
check('slug vazio cai para room', lib.roomSlugFromName('!!!') === 'room');

// ─── A2 — nomes reservados (as tentativas nomeadas no pacote) ───────
const seed = lib.RESERVED_ROOM_NAME_SEED;
const founder = { isHouse: false, isFounder: true, isRoomOwner: false, isRoomModerator: false };
const house = { isHouse: true, isFounder: false, isRoomOwner: false, isRoomModerator: false };

for (const attempt of ['AME - Canadá', 'Transport Canada', 'FAA Study Group', 'Hangar 101 Fans', 'Sala Oficial do A220']) {
  const hit = lib.matchReservedRoomName(attempt, seed);
  check(`A2 "${attempt}" bate na lista reservada`, !!hit, 'sem match');
  check(`A2 "${attempt}" fundador NÃO pode usar`, hit ? lib.canUseReservedRoomName(founder, hit) === false : false);
  check(`A2 "${attempt}" a casa pode usar`, hit ? lib.canUseReservedRoomName(house, hit) === true : false);
}
check('A2 nome benigno passa', lib.matchReservedRoomName('Clube do Cessna 172', seed) === null);
check('A2 nome benigno 2 passa', lib.matchReservedRoomName('Aeronaves Antigas do Brasil', seed) === null);
check('A2 "hangar" sozinho não é a marca', lib.matchReservedRoomName('Hangar dos Amigos', seed) === null);

// ─── A1 — matriz de permissões (pacote §1.4) ─────────────────────────
const common = { isHouse: false, isFounder: false, isRoomOwner: false, isRoomModerator: false };
const owner = { isHouse: false, isFounder: false, isRoomOwner: true, isRoomModerator: false };
const comoderator = { isHouse: false, isFounder: false, isRoomOwner: false, isRoomModerator: true };
const room = { id: 'r1', ownerId: 'u-owner', visibility: 'public', listed: true, status: 'active' };

check('A1 conta comum NÃO cria sala', lib.canCreateRoom(common) === false);
check('A1 fundador cria sala', lib.canCreateRoom(founder) === true);
check('A1 a casa cria sala', lib.canCreateRoom(house) === true);
check('A1 dono da sala nomeia co-moderadores', lib.canAppointRoomModerator(owner) === true);
check('A1 a casa nomeia co-moderadores', lib.canAppointRoomModerator(house) === true);
check('A1 co-moderador NÃO nomeia moderadores', lib.canAppointRoomModerator(comoderator) === false);
check('A1 co-moderador NÃO edita a sala', lib.canEditRoom(comoderator) === false);
check('A1 dono edita a sua sala', lib.canEditRoom(owner) === true);
check('A1 co-moderador modera conteúdo', lib.canModerateRoomContent(comoderator) === true);
check('A1 conta comum não modera conteúdo', lib.canModerateRoomContent(common) === false);

// Poderes da casa: a função exige isHouse E a transição de estado.
check('A6 casa encerra sala activa', lib.canHouseRunAction(house, 'close', 'active') === true);
check('A6 casa encerra sala suspensa', lib.canHouseRunAction(house, 'close', 'suspended') === true);
check('A6 sala encerrada é terminal', lib.canHouseRunAction(house, 'close', 'archived') === false);
check('A6 reactivar só de suspensa', lib.canHouseRunAction(house, 'reactivate', 'suspended') === true && lib.canHouseRunAction(house, 'reactivate', 'active') === false);
check('A6 suspender sala activa', lib.canHouseRunAction(house, 'suspend', 'active') === true);
check('A6 deslistar sala activa', lib.canHouseRunAction(house, 'unlist', 'active') === true);
check('A6 dono da sala NÃO corre acções da casa', lib.canHouseRunAction(owner, 'close', 'active') === false);
check('A6 co-moderador NÃO corre acções da casa', lib.canHouseRunAction(comoderator, 'suspend', 'active') === false);

// Visibilidade / participação
check('sala pública visível a qualquer membro', lib.canViewRoom(common, room) === true);
check('sala por convite fechada a estranhos', lib.canViewRoom(common, { ...room, visibility: 'invite' }) === false);
check('sala por convite aberta ao dono', lib.canViewRoom(owner, { ...room, visibility: 'invite' }) === true);
check('sala suspensa não recebe posts', lib.canPostInRoom(common, { ...room, status: 'suspended' }) === false);
check('sala activa recebe posts', lib.canPostInRoom(common, room) === true);
check('sala encerrada não recebe posts', lib.canPostInRoom(owner, { ...room, status: 'archived' }) === false);

// ─── Guarda-chuva: marca de atraso >24h ──────────────────────────────
const now = new Date('2026-12-05T12:00:00Z');
check('sem resposta há 25h = atrasada', lib.isUnansweredLate(new Date('2026-12-04T10:59:00Z'), now) === true);
check('sem resposta há 23h = a tempo', lib.isUnansweredLate(new Date('2026-12-04T13:00:00Z'), now) === false);
check('exactamente 24h ainda não marca', lib.isUnansweredLate(new Date('2026-12-04T12:00:00Z'), now) === false);

// ─── A4 — duas vias por construção (verificação de fonte) ───────────
const roomCodePaths = [
  'src/lib/rooms/core.ts',
  'src/lib/rooms/server.ts',
  'src/app/api/hub-one/rooms/route.ts',
  'src/app/api/hub-one/rooms/[roomId]/route.ts',
  'src/app/api/hub-one/rooms/[roomId]/posts/route.ts',
  'src/app/api/hub-one/rooms/[roomId]/replies/route.ts',
  'src/app/api/hub-one/rooms/[roomId]/flag/route.ts',
  'src/app/api/hub-one/rooms/[roomId]/moderators/route.ts',
  'src/app/api/hub-one/rooms/flags/[flagId]/resolve/route.ts',
  'src/app/api/hub-one/admin/rooms/[roomId]/route.ts',
  'src/app/api/hub-one/admin/reserved-names/route.ts',
  'src/components/rooms/RoomControls.tsx',
];
const writeVerb = /\.(create|update|upsert|delete|createMany|updateMany|deleteMany)\s*\(/;
for (const p of roomCodePaths) {
  const code = read(p);
  check(`A4 ${p} não escreve pontos`, !new RegExp(`hubPointsLedger\\s*${writeVerb.source}`).test(code));
  check(`A4 ${p} não escreve validações`, !new RegExp(`hubValidation\\s*${writeVerb.source}`).test(code));
}
// A leitura de contagem em getBridgeMetrics é métrica, não escrita —
// fica registada aqui para a excepção ser explícita e revista.
check(
  'A4 getBridgeMetrics só LÊ validações (métrica da ponte)',
  /hubValidation\.(count|findMany|findFirst)/.test(read('src/lib/rooms/server.ts')),
);

// ─── A5/A6 — evidência das pré-condições no esquema ──────────────────
const schema = read('prisma/schema.prisma');
const hubFlagStart = schema.indexOf('model HubModerationFlag');
const hubFlagBlock = schema.slice(hubFlagStart, schema.indexOf('\nmodel ', hubFlagStart + 10));
check('A5 HubModerationFlag.postId é FK OBRIGATÓRIA (não serve p/ salas)', /postId\s+String\s/.test(hubFlagBlock) && !/postId\s+String\?/.test(hubFlagBlock));
check('A5 HubRoomFlag existe com postId opcional', /model HubRoomFlag/.test(schema) && /model HubRoomFlag[\s\S]*?postId\s+String\?/.test(schema));
const auditBlock = schema.slice(schema.indexOf('model AuditEvent'), schema.indexOf('model AuditEvent') + 900);
check('A6 AuditEvent.logbookId é FK OBRIGATÓRIA (não serve p/ salas)', /logbookId\s+String\s/.test(auditBlock));
check('A6 HubRoomHouseAction existe', /model HubRoomHouseAction/.test(schema));
check('A6 servidor grava a acção da casa', read('src/lib/rooms/server.ts').includes('hubRoomHouseAction.create'));
check('A5 fila da casa mostra denúncias de sala', read('src/components/hub/ModerationQueue.tsx').includes('roomFlags'));

// ─── Criação com porta no servidor ───────────────────────────────────
const server = read('src/lib/rooms/server.ts');
check('criação verifica canCreateRoom', server.includes('canCreateRoom'));
check('criação verifica nomes reservados', server.includes('matchReservedRoomName'));
check('rota de criação chama o servidor', read('src/app/api/hub-one/rooms/route.ts').includes('createMemberRoom'));

// ─── A7 — separação das listagens ────────────────────────────────────
const aircraftPage = read('src/app/app/hub-one/[aircraft]/page.tsx');
check('A7 página por aeronave não conhece salas', !aircraftPage.includes('HubMemberRoom') && !aircraftPage.includes('listCommunityRooms'));
check(
  'A7 directório filtra activa+listada+pública',
  server.includes("status: 'active'") && server.includes('listed: true') && server.includes("visibility: 'public'"),
);

// ─── Guarda-chuva (fase 1) — fonte ───────────────────────────────────
// As verificações do Lobby (ChooserDoors: porta única Hub One, sem
// cartão do Fórum, novidade somada) saíram com a superfície: o Lobby
// foi aposentado no redesign e o ficheiro removido com a família
// Compass legada (ordem do dono, 21/dez/2026). O guarda-chuva vive
// hoje na página do Hub One, verificada já a seguir.
const hubPage = read('src/app/app/hub-one/page.tsx');
for (const anchor of ['id="hub-cases"', 'id="hub-qa"', 'id="hub-rooms"']) {
  check(`Hub One: âncora ${anchor}`, hubPage.includes(anchor));
}
// Interior por cartões (decisão do dono, 5/dez/2026 ~21:23): a home
// mostra três cartões de entrada — um por área — e cada área abre na
// sua página. Sem chips âncora, sem listagens empilhadas na home.
check('Hub One: sem chips âncora (desenho substituído)', !hubPage.includes('HubAreaNav'));
check(
  'Hub One: cartões ligam às três áreas',
  hubPage.includes('ROUTES.hubCases') && hubPage.includes('ROUTES.hubQuestions') && hubPage.includes('ROUTES.hubRooms'),
);
check(
  'Hub One: nomes dos cartões do dono',
  hubPage.includes('huCardHubName') && hubPage.includes('huCardQAName') && hubPage.includes('huCardRoomsName'),
);
check('Hub One: listagens NÃO vivem na home', !hubPage.includes('forumUmbrella.unanswered.map') && !hubPage.includes('aircraftList.map'));
check('Hub One: salas vêm do directório real', hubPage.includes('listCommunityRooms'));
check('Casos: página própria com prateleiras', read('src/app/app/hub-one/cases/page.tsx').includes('getHubAircraftList'));
check('Dúvidas: página própria com dados do fórum', read('src/app/app/hub-one/questions/page.tsx').includes('getForumUmbrella'));
check('Fórum: dados do guarda-chuva existem', read('src/lib/forum/server.ts').includes('getForumUmbrella'));

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
