/* Páginas de módulo EASA no modelo das AME (dono, 21/dez/2026
   19:15–19:16: "Ele nao ta funcionando nos botoes em baixo" +
   "Alinha as páginas da EASA ao modelo das outras").
   O diagnóstico: a casca dos botões (f319f12) é partilhada, mas a
   EASA estava fora do REGISTO de progresso — a agência 'easa'
   comentada e nenhum mundo easa-* em PROGRESS_WORLDS. Sem
   contexto, progressContextFor devolvia null e: os botões
   Prática/Exame iam sem contadores, a Visão geral dizia "resumo
   indisponível", os registos de tentativas nunca apareciam, o
   Progresso nascia vazio e nenhuma sessão/score EASA subia pro
   servidor. E o curso M10 vivia como cartão solto POR CIMA do
   motor, com o separador Curso a dizer "sem folhas ligadas".
   Esta guarda fixa as duas correcções:
   1. registo: agência easa + os 4 mundos gerados da matriz
      lib/easa.ts, módulo a módulo (deck, testQuestions = prova
      real), e progressContextFor/isProgressTarget a resolver
      para as 4 trilhas;
   2. curso no separador: AdvancedEngine aceita courseSlot e
      renderiza-o no separador Curso (suprimindo o cartão de
      folhas vazias quando há curso e não há folhas); as 4
      páginas M10 passam o cartão por courseSlot e já não o
      renderizam solto por cima do motor.
   Run from the repo root:  node scripts/test-easa-module-model.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

let failures = 0;
let checks = 0;
function check(label, cond, extra = '') {
  checks += 1;
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');

function loadTs(rel, out, rewrites = {}) {
  let src = read(rel);
  for (const [from, to] of Object.entries(rewrites)) src = src.split(from).join(to);
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(out, js);
  return require(out);
}

loadTs('src/lib/moduleFlags.ts', '/tmp/h101-easa-model-flags.cjs');
const easa = loadTs('src/lib/easa.ts', '/tmp/h101-easa-model-easa.cjs', {
  './moduleFlags': '/tmp/h101-easa-model-flags.cjs',
});
const progress = loadTs('src/lib/progress.ts', '/tmp/h101-easa-model-progress.cjs', {
  '@/lib/easa': '/tmp/h101-easa-model-easa.cjs',
});
const { PROGRESS_AGENCIES, PROGRESS_WORLDS, progressContextFor, progressModule, isProgressTarget } = progress;
const { EASA_TRACKS } = easa;

/* ---- 1. o registo EASA ---- */
console.log('registo de progresso EASA:');
check(
  "a agência 'easa' está registada (pgAgencyEasa + emblema)",
  PROGRESS_AGENCIES.some((a) => a.key === 'easa' && a.nameKey === 'pgAgencyEasa' && a.emblem === '/emblems/easa.png'),
);
for (const track of EASA_TRACKS) {
  const world = PROGRESS_WORLDS.find((w) => w.key === track.licenceId);
  check(
    `mundo ${track.licenceId} existe na agência easa`,
    !!world && world.agency === 'easa',
  );
  if (!world) continue;
  check(
    `${track.licenceId}: os ${track.modules.length} módulos da matriz estão no mundo`,
    world.modules.length === track.modules.length,
    `got ${world.modules.length}`,
  );
  for (const m of track.modules) {
    const reg = world.modules.find((x) => x.moduleId === m.id);
    check(
      `${track.licenceId}/${m.id}: deck ${track.licenceId}/${m.id} e prova de ${m.examQuestions} questões`,
      !!reg &&
        reg.deckLicense === track.licenceId &&
        reg.deckModule === m.id &&
        reg.testQuestions === m.examQuestions &&
        reg.nameKey === `pgModEasa${m.id.toUpperCase()}`,
      reg ? `got ${JSON.stringify(reg)}` : 'missing',
    );
  }
  check(
    `progressContextFor('${track.licenceId}') resolve (agency easa, world ${track.licenceId})`,
    (() => {
      const ctx = progressContextFor(track.licenceId, track.modules[0].id);
      return !!ctx && ctx.agency === 'easa' && ctx.world === track.licenceId;
    })(),
  );
  check(
    `isProgressTarget('easa', '${track.licenceId}') é verdadeiro (reports/sessões sobem)`,
    isProgressTarget('easa', track.licenceId) === true,
  );
  check(
    `progressModule('${track.licenceId}', 'm10') encontra o M10`,
    !!progressModule(track.licenceId, 'm10'),
  );
}
check(
  'os mundos antigos não mexeram (12 mundos não-EASA)',
  PROGRESS_WORLDS.filter((w) => w.agency !== 'easa').length === 12,
  `got ${PROGRESS_WORLDS.filter((w) => w.agency !== 'easa').length}`,
);

/* ---- 2. o curso dentro do separador Curso ---- */
console.log('curso M10 dentro do separador Curso:');
const engine = read('src/components/study/AdvancedEngine.tsx');
check(
  'AdvancedEngine aceita courseSlot e destrutura-o',
  engine.includes('courseSlot?: React.ReactNode') && engine.includes('courseSlot,\n}: AdvancedEngineProps'),
);
check(
  'o separador Curso renderiza o courseSlot e suprime o cartão vazio quando há curso sem folhas',
  engine.includes('{courseSlot}') &&
    engine.includes('(moduleSheets.length > 0 || !courseSlot)'),
);
for (const lic of ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3']) {
  const page = read(`src/app/app/${lic}/m10/page.tsx`);
  check(
    `${lic}/m10: o cartão vai por courseSlot (bare) dentro do motor`,
    page.includes(`courseSlot={<EasaM10CourseCard licenceId="${lic}" bare />}`),
  );
  check(
    `${lic}/m10: já não há cartão solto por cima do motor`,
    !page.includes(`<EasaM10CourseCard licenceId="${lic}" />`),
  );
}
const card = read('src/components/spaces/EasaM10CourseCard.tsx');
check(
  'EasaM10CourseCard tem o modo bare (sem moldura de página)',
  card.includes('bare = false') && card.includes("bare ? 'w-full'"),
);

/* ---- 3. abertura total (22/dez/2026) ----
   Decisão do proprietário ("Sobe os cursos todos que fizestes"):
   com os cursos desenhados dos 17 módulos ao vivo, NENHUM módulo
   EASA pode ficar coming_soon — todos 'active' nas 4 trilhas,
   incluindo M12–M17 (ainda sem banco; estado vazio honesto). */
console.log('abertura total EASA (22/dez/2026):');
const flagsLib = require('/tmp/h101-easa-model-flags.cjs');
for (const track of EASA_TRACKS) {
  for (const m of track.modules) {
    check(
      `${track.licenceId}/${m.id}: flag 'active' (nenhum módulo com curso fica 'em breve')`,
      flagsLib.getModuleFlag(track.licenceId, m.id).status === 'active',
      `got ${flagsLib.getModuleFlag(track.licenceId, m.id).status}`,
    );
  }
  check(
    `${track.licenceId}: trackAvailability sem pendentes (available = total)`,
    (() => {
      const avail = easa.trackAvailability(track.licenceId);
      return avail.pending.length === 0 && avail.available.length === avail.total;
    })(),
  );
}

console.log(
  failures === 0
    ? `\nALL EASA MODULE-MODEL CHECKS PASSED (${checks})`
    : `\n${failures} FAILURE(S) in ${checks} checks`,
);
process.exit(failures === 0 ? 0 : 1);
