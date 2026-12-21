/* Configuração de exame por licença (12/dez/2026) — testes da fonte
   única src/lib/examConfig.ts e da sua ligação ao motor de estudo.

   A matriz: licenças EASA Part-66 ('easa-a'|'easa-b1'|'easa-b2'|
   'easa-b3') usam o molde real do Appendix II — corte 75% e 75 s por
   questão; TODAS as outras famílias mantêm o molde da casa intoCADO
   (70%, 60 s/questão). O AdvancedEngine tem de derivar tempo e corte
   de getExamConfig(licenseId) — nada de 70/60 hardcoded — e as páginas
   de módulo EASA têm de pedir (defaultTestQuestionCount) exactamente
   o examQuestions da matriz src/lib/easa.ts, cujo ritmo
   examMinutes/examQuestions é 75 s em todos os módulos.

   Run from the repo root:  node scripts/test-exam-config.mjs
*/
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

function loadTsLib(path, tmpName) {
  const src = fs.readFileSync(path, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  fs.writeFileSync(tmpName, out);
  return require(tmpName);
}

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}

const cfg = loadTsLib('src/lib/examConfig.ts', '/tmp/examConfig.cjs');
// easa.ts importa moduleFlags (trackAvailability, branch comercial
// 12/dez/2026): transpila a dependência para /tmp e reescreve o
// require relativo do easa.cjs para o caminho absoluto — neste Node,
// require('./x') sem extensão não resolve ficheiros .cjs.
loadTsLib('src/lib/moduleFlags.ts', '/tmp/moduleFlags.cjs');
const easaSrc = fs.readFileSync('src/lib/easa.ts', 'utf8');
const easaOut = ts.transpileModule(easaSrc, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText.replace('require("./moduleFlags")', 'require("/tmp/moduleFlags.cjs")');
fs.writeFileSync('/tmp/easa.cjs', easaOut);
const easa = require('/tmp/easa.cjs');

console.log('matriz de getExamConfig:');
for (const id of ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3']) {
  const c = cfg.getExamConfig(id);
  check(`${id} → 75% / 75 s`, c.passMark === 75 && c.secondsPerQuestion === 75, JSON.stringify(c));
  check(`isEasaLicenseId('${id}')`, cfg.isEasaLicenseId(id) === true);
}
for (const id of ['m', 'e', 's', 'balloons', 'regs', 'faa-general', 'faa-airframe', 'faa-powerplant', 'anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi', 'easa-c', 'easa', '', undefined, null]) {
  const c = cfg.getExamConfig(id);
  check(`${String(id)} → molde da casa 70% / 60 s`, c.passMark === 70 && c.secondsPerQuestion === 60, JSON.stringify(c));
  check(`isEasaLicenseId(${String(id)}) = false`, cfg.isEasaLicenseId(id) === false);
}

console.log('ligação ao AdvancedEngine (wiring):');
const engine = fs.readFileSync('src/components/study/AdvancedEngine.tsx', 'utf8');
check('importa getExamConfig de lib/examConfig',
  /import \{ getExamConfig, isEasaLicenseId \} from '@\/lib\/examConfig';/.test(engine));
check('resolve a config a partir da prop licenseId',
  /const examConfig = getExamConfig\(licenseId\);/.test(engine));
check('nenhum passMark hardcoded (const passMark = 70) resta no motor',
  !/const passMark = 70/.test(engine));
check('corte derivado da config nos DOIS cálculos (histórico + ecrã de resultados)',
  (engine.match(/const passMark = examConfig\.passMark;/g) || []).length === 2,
  `encontrados ${(engine.match(/const passMark = examConfig\.passMark;/g) || []).length}`);
check('nenhum tempo hardcoded (length * 60) resta no motor',
  !/\.length \* 60\)/.test(engine));
check('tempo derivado da config no arranque E no repeat do teste',
  // >= 2: arranque + repeat; a 3.ª ocorrência (20/dez/2026, novo
  // padrão da página do módulo) é a DURAÇÃO MOSTRADA no cabeçalho e
  // nas regras do separador Exame — derivada da mesma config, nunca
  // hardcoded. O invariante é "nenhum tempo fora da config".
  (engine.match(/examConfig\.secondsPerQuestion/g) || []).length >= 2,
  `encontrados ${(engine.match(/examConfig\.secondsPerQuestion/g) || []).length}`);
check('ecrã de resultados continua a mostrar o corte via rsPassMark com o valor da config',
  /t\('rsPassMark'\)\.replace\('\{mark\}', String\(passMark\)\)/.test(engine));
check('descrição do teste anuncia o molde EASA (stTestDescEasa) só nas licenças EASA',
  /isEasaLicenseId\(licenseId\)\s*\?\s*t\('stTestDescEasa'\)\s*:\s*t\('stTestDesc'\)/.test(engine));

console.log('chave stTestDescEasa nas 4 línguas (paridade completa corre no test-i18n-parity):');
const i18n = fs.readFileSync('src/lib/i18n.tsx', 'utf8');
check('stTestDescEasa definida 4× (en/pt/es/fr)',
  (i18n.match(/stTestDescEasa:/g) || []).length === 4,
  `encontradas ${(i18n.match(/stTestDescEasa:/g) || []).length}`);

console.log('páginas EASA vs matriz easa.ts (defaultTestQuestionCount = examQuestions):');
let pageCount = 0;
for (const track of easa.EASA_TRACKS) {
  for (const mod of track.modules) {
    const pagePath = `src/app/app/${track.licenceId}/${mod.id}/page.tsx`;
    check(`página existe: ${pagePath}`, fs.existsSync(pagePath));
    if (!fs.existsSync(pagePath)) continue;
    pageCount += 1;
    const page = fs.readFileSync(pagePath, 'utf8');
    const m = page.match(/defaultTestQuestionCount=\{(\d+)\}/);
    check(`${track.licenceId}/${mod.id}: defaultTestQuestionCount = ${mod.examQuestions}`,
      m !== null && Number(m[1]) === mod.examQuestions,
      m ? `página pede ${m[1]}` : 'prop não encontrada');
    check(`${track.licenceId}/${mod.id}: ritmo Appendix II = 75 s/questão (${mod.examQuestions} q × 75 s = ${mod.examMinutes} min)`,
      mod.examMinutes * 60 === mod.examQuestions * cfg.getExamConfig(track.licenceId).secondsPerQuestion);
    check(`${track.licenceId}/${mod.id}: página passa licenseId="${track.licenceId}" ao motor`,
      page.includes(`licenseId="${track.licenceId}"`));
  }
}
check('todas as páginas de módulo EASA verificadas (54)', pageCount === 54, `verificadas ${pageCount}`);

console.log(failures === 0 ? '\nALL OK' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
