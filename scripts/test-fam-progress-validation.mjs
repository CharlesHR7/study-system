/* Correcção 05-QUI-01 (equipa 05, 17/dez/2026; autorizada pelo
   proprietário às 10:27 CST) — a perna "módulos" da conclusão de
   curso FAM/Training deixou de aceitar dados declarados pelo
   cliente sem prova no servidor:
   - validateModuleSnapshot (src/lib/fam/completionRules.ts) deriva
     o total do curso REAL e só deixa contar aulas/testes que
     existem no módulo servido;
   - completionServer.ts valida na entrada (push) e na saída
     (leitura/avaliação) contra os mapas construídos de
     lib/fam/lessons.ts;
   - POST /api/fam/progress exige entitlement ao curso (403).
   Este teste corre as regras puras contra os dados REAIS de
   data/fam (títulos das secções de lessons.md) e guardas estáticas
   da fiação. Run from the repo root:  node scripts/test-fam-progress-validation.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

function load(rel, out) {
  const src = fs.readFileSync(rel, 'utf8');
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(out, js);
  return require(out);
}

const R = load('src/lib/fam/completionRules.ts', '/tmp/completionRulesValidation.cjs');

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

// Títulos das secções com título de um módulo = linhas "## " do
// lessons.md (a mesma fonte que lib/fam/lessons.ts renderiza).
function moduleTitles(slug, num) {
  const file = path.join('data', 'fam', slug, `module-${String(num).padStart(2, '0')}`, 'lessons.md');
  return fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .filter((l) => l.startsWith('## '))
    .map((l) => l.slice(3).trim());
}

function courseFixture(slug) {
  const meta = JSON.parse(fs.readFileSync(path.join('data', 'fam', slug, 'metadata.json'), 'utf8'));
  const maps = new Map();
  for (const mod of meta.modules) {
    maps.set(mod.id, R.buildModuleLessonMap(mod.id, moduleTitles(slug, mod.num)));
  }
  return { course: { slug, modules: meta.modules.map((m) => ({ id: m.id })) }, maps };
}

const validateAll = (maps, snaps) =>
  snaps.map((s) => R.validateModuleSnapshot(s, maps.get(s.moduleId)));

console.log('real lesson maps (all FAM/Training courses)');
const slugs = fs
  .readdirSync(path.join('data', 'fam'), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);
let totalModules = 0;
for (const slug of slugs) {
  const meta = JSON.parse(fs.readFileSync(path.join('data', 'fam', slug, 'metadata.json'), 'utf8'));
  for (const mod of meta.modules) {
    const titles = moduleTitles(slug, mod.num);
    const map = R.buildModuleLessonMap(mod.id, titles);
    totalModules += 1;
    check(
      `${slug}/${mod.id} map total = titled sections (${titles.length})`,
      map.lessonsTotal === titles.length && map.lessonIds.size === titles.length,
    );
  }
}
console.log(`  (${slugs.length} courses, ${totalModules} modules walked)`);

console.log('forged snapshots are rejected (insp1)');
{
  const { course, maps } = courseFixture('insp1');
  const forged = course.modules.map((m) => ({
    moduleId: m.id,
    lessonsTotal: 1,
    lessonsDone: ['invented-lesson'],
    lessonTests: {},
    moduleTestBest: 100,
  }));
  const ev = R.evaluateCourseCompletion({
    course,
    snapshots: validateAll(maps, forged),
    finalRequired: true,
    finalPassMark: 70,
    finalBestPct: 100,
  });
  check('fake lesson ids + declared total 1 complete NOTHING', ev.complete === false && ev.modulesComplete === 0);

  const forged80 = course.modules.map((m) => ({
    moduleId: m.id,
    lessonsTotal: 80,
    lessonsDone: Array.from({ length: 80 }, (_, i) => `fake-${i}`),
    lessonTests: {},
    moduleTestBest: 100,
  }));
  const ev80 = R.evaluateCourseCompletion({
    course,
    snapshots: validateAll(maps, forged80),
    finalRequired: true,
    finalPassMark: 70,
    finalBestPct: 100,
  });
  check('80 fake ids at the clamp complete NOTHING', ev80.complete === false && ev80.modulesComplete === 0);

  const realTotal = maps.get('00').lessonsTotal;
  const halfReal = {
    moduleId: '00',
    lessonsTotal: 1,
    lessonsDone: [...maps.get('00').lessonIds].slice(0, realTotal - 1),
    lessonTests: {},
    moduleTestBest: 100,
  };
  const vHalf = R.validateModuleSnapshot(halfReal, maps.get('00'));
  check(
    'declared total is replaced by the real total',
    vHalf.lessonsTotal === realTotal && vHalf.lessonsDone.length === realTotal - 1 && R.isModuleComplete(vHalf) === false,
  );
}

console.log('genuine snapshots still complete (no behaviour change)');
{
  const { course, maps } = courseFixture('insp1');
  const genuine = course.modules.map((m) => {
    const map = maps.get(m.id);
    return {
      moduleId: m.id,
      lessonsTotal: map.lessonsTotal,
      lessonsDone: [...map.lessonIds],
      lessonTests: {},
      moduleTestBest: 85,
    };
  });
  const ev = R.evaluateCourseCompletion({
    course,
    snapshots: validateAll(maps, genuine),
    finalRequired: true,
    finalPassMark: 70,
    finalBestPct: 87,
  });
  check('insp1 all real lessons + module tests + server final = complete', ev.complete === true && ev.modulesComplete === 8);

  const { course: a220, maps: a220maps } = courseFixture('a220');
  const genuineA = a220.modules.map((m) => {
    const map = a220maps.get(m.id);
    return {
      moduleId: m.id,
      lessonsTotal: map.lessonsTotal,
      lessonsDone: [...map.lessonIds],
      lessonTests: {},
      moduleTestBest: 90,
    };
  });
  const evA = R.evaluateCourseCompletion({
    course: a220,
    snapshots: validateAll(a220maps, genuineA),
    finalRequired: false,
    finalPassMark: 70,
    finalBestPct: null,
  });
  check('a220 (no server final) completes on validated modules alone', evA.complete === true);
}

console.log('lesson quick-test records are filtered to real topic codes');
{
  const { maps } = courseFixture('insp1');
  const snap = {
    moduleId: '00',
    lessonsTotal: maps.get('00').lessonsTotal,
    lessonsDone: [...maps.get('00').lessonIds],
    lessonTests: {
      '0.1': { best: 100, attempts: 1, passed: true },
      '9.9': { best: 100, attempts: 1, passed: true },
    },
    moduleTestBest: 85,
  };
  const v = R.validateModuleSnapshot(snap, maps.get('00'));
  check('real topic code kept, invented one dropped', '0.1' in v.lessonTests && !('9.9' in v.lessonTests));
}

console.log('static guards (entitlement gate + server wiring)');
const route = fs.readFileSync('src/app/api/fam/progress/route.ts', 'utf8');
check('progress POST checks entitlement via getUserAccess', route.includes('getUserAccess') && route.includes('famTiers'));
check('progress POST returns 403 when not entitled', route.includes("status: 403") && route.includes('Locked for your current plan'));

const server = fs.readFileSync('src/lib/fam/completionServer.ts', 'utf8');
check('completionServer builds real lesson maps from lessons.ts', server.includes('loadLessonSections') && server.includes('buildModuleLessonMap'));
check('completionServer validates snapshots on push and on read', (server.match(/validateSnapshots\(/g) ?? []).length >= 3);
check('completionServer still reads the final from CourseFinalStanding', server.includes('"CourseFinalStanding"'));

console.log(failures === 0 ? '\nALL OK' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
