/* Auditoria de cobertura do piloto AME/TC (exigência do dono,
 * 23/dez/2026 14:30): apontar certo não basta — o destino (lição +
 * deep dive) tem de ENSINAR o que a questão cobra.
 *
 * Método (heurístico, declarado): para cada questão dos decks
 * m/e/s/regs com ponteiro ao nível da lição, mede a contenção dos
 * termos-chave da questão (enunciado + explicação) no texto do
 * destino (a secção da lição no lessons.md + a nota/armadilhas da(s)
 * folha(s) emparelhada(s) com essa lição). Pontuação baixa = candidata
 * a ponto fraco; as candidatas são agrupadas por tópico para a
 * revisão humana que classifica: lacuna de material vs. defeito da
 * questão. As questões SEM ponteiro (nível 'course') são listadas à
 * parte — são, por construção, tópicos que o curso não cobre.
 *
 * Saída: /tmp/coverage-pilot.json (intermédio para o relatório).
 * Correr da raiz: node scripts/audit-coverage-pilot.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const ROOT = process.cwd();

function loadTsModule(rel) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const mod = { exports: {} };
  new Function('module', 'exports', 'require', out)(mod, mod.exports, require);
  return mod.exports;
}
const { QUESTION_LESSON } = loadTsModule('src/lib/stitching/questionLessonMap.ts');
const { LESSON_SHEETS } = loadTsModule('src/lib/stitching/lessonSheetMap.ts');

const sheets = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/lib/studySheets/sheets.json'), 'utf8'));
const sheetText = new Map();
for (const s of sheets) {
  const txt = [
    s.title, s.en, ...(s.note ?? []),
    ...(s.traps ?? []).map((t) => `${t.title} ${t.text}`),
    ...(s.legacyUnits ?? []).map((u) => `${u.title} ${(u.items ?? []).join(' ')}`),
    ...(s.legacyConcepts ?? []).map((c) => `${c.term} ${c.text}`),
  ].join(' ');
  sheetText.set(s.id, txt);
}

const lessonTextCache = new Map();
function lessonText(course, moduleId, heading) {
  const key = `${course}:${moduleId}`;
  if (!lessonTextCache.has(key)) {
    const file = path.join(ROOT, 'data/fam', course, `module-${moduleId}`, 'lessons.md');
    const md = fs.readFileSync(file, 'utf8');
    const parts = md.split(/^(?=## )/m);
    const byHeading = new Map();
    for (const p of parts) {
      const t = p.trim();
      if (t.startsWith('## ')) {
        const nl = t.indexOf('\n');
        byHeading.set(nl === -1 ? t.slice(3).trim() : t.slice(3, nl).trim(), t);
      }
    }
    lessonTextCache.set(key, byHeading);
  }
  return lessonTextCache.get(key).get(heading) ?? '';
}

const STOP = new Set(('the and of a an in on to for with is are be by at from as it its this that these those or not no do does can will shall may should would could has have had was were been being than then so such into onto per via e de da do das dos em para com o a os as um uma se ao aos à às por pelo pela pelos pelas ser são foi foram está estão tem têm mais muito já quando onde como também só seu sua seus suas ele ela eles elas isso esse essa este esta').split(' '));
function tokens(s) {
  return new Set(String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 3 && !STOP.has(w)));
}

function walkJson(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'drafts') out.push(...walkJson(p)); }
    else if (e.name.endsWith('.json') && e.name !== 'metadata.json') out.push(p);
  }
  return out;
}
const DECK_DIRS = { m: 'data/m', e: 'data/e', s: 'data/s', regs: 'data/regs' };
const questions = new Map();
for (const [lic, dir] of Object.entries(DECK_DIRS)) {
  for (const f of walkJson(path.join(ROOT, dir))) {
    let arr; try { arr = JSON.parse(fs.readFileSync(f, 'utf8')); } catch { continue; }
    if (!Array.isArray(arr)) continue;
    for (const q of arr) if (q && q.id && q.stem) questions.set(`${lic}:${q.id}`, q);
  }
}

const rows = [];
const unrouted = [];
for (const [key, e] of Object.entries(QUESTION_LESSON)) {
  const lic = key.split(':')[0];
  if (!DECK_DIRS[lic]) continue;
  const q = questions.get(key);
  if (!q) continue;
  if (e.level === 'course') {
    unrouted.push({ key, section: q.tcSectionTitle ?? null, topic: q.tcTopicTitle ?? null, stem: q.stem.slice(0, 140) });
    continue;
  }
  if (e.level !== 'lesson') continue;
  const dest = [
    lessonText(e.course, e.moduleId, e.lessonHeading),
    ...((LESSON_SHEETS[`${e.course}:${e.moduleId}:${e.topicCode}`] ?? []).map((sid) => sheetText.get(sid) ?? '')),
  ].join(' ');
  const qt = tokens(`${q.stem} ${q.explanation?.correct ?? ''}`);
  const dt = tokens(dest);
  let hit = 0;
  for (const w of qt) if (dt.has(w)) hit += 1;
  const score = qt.size ? hit / qt.size : 0;
  rows.push({
    key, course: e.course, topicCode: e.topicCode, lesson: e.lessonTitle,
    topic: q.tcTopicTitle ?? q.topicPath?.[q.topicPath.length - 1]?.title ?? null,
    section: q.tcSectionTitle ?? null, score: Math.round(score * 100) / 100,
    stem: q.stem.slice(0, 140),
  });
}
rows.sort((a, b) => a.score - b.score);
fs.writeFileSync('/tmp/coverage-pilot.json', JSON.stringify({ rows, unrouted }, null, 1));
const low = rows.filter((r) => r.score < 0.35);
console.log('pointed-lesson questions scored:', rows.length);
console.log('score <0.35 (candidate gaps):', low.length);
console.log('unrouted (level course):', unrouted.length);
const byTopic = new Map();
for (const r of low) {
  const k = `${r.key.split(':')[0]} · ${r.topic ?? r.section ?? '?'}`;
  byTopic.set(k, (byTopic.get(k) ?? 0) + 1);
}
console.log('top candidate topics:', [...byTopic.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15));
