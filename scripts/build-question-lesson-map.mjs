/* Costura curso↔folhas — Fase 0 (dono, 23/dez/2026).
 *
 * Gera src/lib/stitching/questionLessonMap.ts: para cada questão dos
 * bancos TC/FAA/ANAC, a lição do curso desenhado do seu tópico
 * (ponte P1: questão → curso; NUNCA questão → folha).
 *
 * Método (desenho §3.2, por ordem):
 *  Rota 1 — triangulação por sheetIds: a questão traz sheetIds; a
 *    folha tem lições emparelhadas (lessonSheetMap, SHEET_LESSONS);
 *    a lição-alvo é a do curso da MESMA licença. Com várias folhas,
 *    ganha a primeira folha (ordem dos sheetIds) com par no curso.
 *  Rota 2 — tabela curada por tópico: para os tópicos com questões
 *    trianguladas, a lição maioritária do tópico (SPE/AV incluído —
 *    é assim que a especialidade E se cura sem falar a língua dos
 *    títulos TP 14038) aplica-se às questões do mesmo tópico sem
 *    sheetIds úteis. Sem maioria, correspondência de títulos
 *    tópico↔lição (contenção de tokens ≥ 0,5).
 *  Rota 3 — fallback de módulo: título da secção ↔ título do módulo;
 *    último recurso, a página do curso. Nunca ausência de ponteiro
 *    por falta de granularidade.
 *
 * Correr da raiz: node scripts/build-question-lesson-map.mjs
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

const { SHEET_LESSONS } = loadTsModule('src/lib/stitching/lessonSheetMap.ts');

/** deck (licença) → curso desenhado + directório de dados. */
const DECKS = {
  m: { course: 'tcm1', dir: 'data/m' },
  e: { course: 'tce1', dir: 'data/e' },
  s: { course: 'str1', dir: 'data/s' },
  regs: { course: 'reg1', dir: 'data/regs' },
  balloons: { course: 'bal1', dir: 'data/bregs' },
  'faa-general': { course: 'faag1', dir: 'data/faa-general' },
  'faa-airframe': { course: 'faaa1', dir: 'data/faa-airframe' },
  'faa-powerplant': { course: 'faap1', dir: 'data/faa-powerplant' },
  'anac-basico': { course: 'ancbas1', dir: 'data/anac-basico' },
  'anac-cel': { course: 'anccel1', dir: 'data/anac-cel' },
  'anac-gmp': { course: 'ancgmp1', dir: 'data/anac-gmp' },
  'anac-avi': { course: 'ancavi1', dir: 'data/anac-avi' },
};

function walkJson(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'drafts') continue;
      out.push(...walkJson(p));
    } else if (e.name.endsWith('.json') && e.name !== 'metadata.json') out.push(p);
  }
  return out;
}

function courseModel(courseSlug) {
  const meta = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'data/fam', courseSlug, 'metadata.json'), 'utf8'),
  );
  const lessons = []; // {moduleId, moduleNum, moduleTitle, topicCode, heading, name}
  for (const m of meta.modules ?? []) {
    for (const l of m.lessons ?? []) {
      const mm = String(l).match(/^Lesson\s+(\d+)\.(\d+)\s+—\s+(.*)$/);
      if (!mm) continue;
      lessons.push({
        moduleId: String(m.num).padStart(2, '0'),
        moduleNum: m.num,
        moduleTitle: m.title,
        topicCode: `${Number(mm[1])}.${Number(mm[2])}`,
        heading: l,
        name: mm[3],
      });
    }
  }
  return { title: meta.title, lessons, modules: meta.modules ?? [] };
}

const STOP = new Set(['the', 'and', 'of', 'a', 'an', 'in', 'on', 'to', 'for', 'with', 'e', 'de', 'da', 'do', 'das', 'dos', 'em', 'para', 'com', 'o', 'a', 'os', 'as', 'um', 'uma']);
function tokens(s) {
  return new Set(
    String(s ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP.has(w)),
  );
}
function containment(a, b) {
  if (a.size === 0) return 0;
  let hit = 0;
  for (const w of a) if (b.has(w)) hit += 1;
  return hit / a.size;
}

function topicOf(q) {
  const code = q.tcTopicCode ?? q.faaTopicCode ?? q.anacTopicCode ?? null;
  const title =
    q.tcTopicTitle ?? q.faaTopicTitle ?? q.anacTopicTitle ??
    (Array.isArray(q.topicPath) && q.topicPath.length ? q.topicPath[q.topicPath.length - 1].title : null);
  const sectionTitle =
    q.tcSectionTitle ?? q.faaSectionTitle ?? q.anacSectionTitle ??
    (Array.isArray(q.topicPath) && q.topicPath.length ? q.topicPath[0].title : null);
  return { code: code ? String(code) : null, title: title ? String(title) : null, sectionTitle };
}

const map = {};
const stats = {};

for (const [license, { course, dir }] of Object.entries(DECKS)) {
  const model = courseModel(course);
  const byTopicCode = new Map(model.lessons.map((l) => [l.topicCode, l]));
  const questions = [];
  for (const f of walkJson(path.join(ROOT, dir))) {
    let arr;
    try { arr = JSON.parse(fs.readFileSync(f, 'utf8')); } catch { continue; }
    if (!Array.isArray(arr)) continue;
    for (const q of arr) if (q && q.id && q.stem) questions.push(q);
  }

  const st = { total: questions.length, lesson: 0, module: 0, course: 0, route1: 0, route2topic: 0, route2title: 0 };
  const pending = [];

  // Rota 1 — triangulação por sheetIds.
  for (const q of questions) {
    let hit = null;
    for (const sid of q.sheetIds ?? []) {
      const refs = (SHEET_LESSONS[String(sid).trim()] ?? []).filter((r) => r.course === course);
      if (refs.length > 0) { hit = refs[0]; break; }
    }
    if (hit) {
      const lesson = byTopicCode.get(hit.topicCode);
      if (lesson) {
        map[`${license}:${q.id}`] = entry(course, model, lesson, 'lesson');
        st.lesson += 1; st.route1 += 1;
        continue;
      }
    }
    pending.push(q);
  }

  // Rota 1.5 — ponte de Práticas Padrão do E (dono, 23/dez/2026,
  // "Construir a ponte no curso E"): os tópicos SPE de célula e
  // sistemas de TP 14038 (secções 8, 9, 13, 14, 16, 17, 19, 20, 22)
  // ganharam lições próprias nos módulos 12–14 do tce1. Tabela
  // explícita código-de-tópico TP 14038 → lição da ponte; aplica-se
  // apenas a questões ainda sem destino à lição (as 118 da dívida
  // declarada da F1 e futuras questões dos mesmos tópicos).
  const BRIDGE_E = {
    '8.1': '12.1', '8.2': '12.2', '9.1': '12.2',
    '13.1': '12.3', '13.2': '12.4', '13.3': '12.4', '13.4': '12.4',
    '14.1': '13.1', '14.2': '13.2',
    '16.1': '13.3', '16.2': '13.3', '16.3': '13.3', '16.4': '13.3',
    '17.1': '13.4',
    '19.1': '14.1', '19.2': '14.1', '19.3': '14.2', '19.4': '14.2',
    '20.1': '14.3', '20.2': '14.3', '20.3': '14.3', '20.4': '14.3', '20.5': '14.3',
    '22.1': '14.4', '22.2': '14.4', '22.3': '14.4', '22.4': '14.4',
  };
  if (license === 'e') {
    const rest = [];
    for (const q of pending) {
      const t = topicOf(q);
      const dest = t.code ? BRIDGE_E[t.code] : undefined;
      const lesson = dest ? byTopicCode.get(dest) : undefined;
      if (lesson) {
        map[`${license}:${q.id}`] = entry(course, model, lesson, 'lesson');
        st.lesson += 1; st.routeBridge = (st.routeBridge ?? 0) + 1;
      } else rest.push(q);
    }
    pending.length = 0;
    pending.push(...rest);
  }

  // Rota 2a — maioria por tópico (código; depois título).
  const majority = new Map();
  for (const [key, e] of Object.entries(map)) {
    if (!key.startsWith(`${license}:`) || e.level !== 'lesson') continue;
  }
  const topicLessonCount = new Map();
  for (const q of questions) {
    const e = map[`${license}:${q.id}`];
    if (!e || e.level !== 'lesson') continue;
    const t = topicOf(q);
    const tk = t.code ? `c:${t.code}` : t.title ? `t:${t.title.toLowerCase()}` : null;
    if (!tk) continue;
    if (!topicLessonCount.has(tk)) topicLessonCount.set(tk, new Map());
    const m = topicLessonCount.get(tk);
    m.set(e.topicCode, (m.get(e.topicCode) ?? 0) + 1);
  }
  for (const [tk, counts] of topicLessonCount) {
    const best = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
    if (best) majority.set(tk, best[0]);
  }
  const stillPending = [];
  for (const q of pending) {
    const t = topicOf(q);
    const tk = t.code ? `c:${t.code}` : t.title ? `t:${t.title.toLowerCase()}` : null;
    const tc = tk ? majority.get(tk) : undefined;
    const lesson = tc ? byTopicCode.get(tc) : undefined;
    if (lesson) {
      map[`${license}:${q.id}`] = entry(course, model, lesson, 'lesson');
      st.lesson += 1; st.route2topic += 1;
    } else stillPending.push(q);
  }

  // Rota 2b — títulos tópico↔lição (antes da maioria de secção: a
  // precisão à lição ganha ao fallback de módulo quando o título do
  // tópico casa com o da lição com contenção ≥ 0,5).
  const afterTitle = [];
  // Ponte E: o casamento por título NÃO pode entrar nas lições da
  // ponte a partir de questões de outras secções TP 14038 — os
  // títulos da ponte repetem vocabulário de hardware ("Special
  // fasteners" é a secção 3.4 e também vive no título da lição
  // 12.4, da secção 13). Sem esta guarda, AV-SP-03-009 (Dzus,
  // secção 3.0) era desviada para a 12.4, que não ensina Dzus:
  // precisão falsa. As questões das secções da ponte (8, 9, 13,
  // 14, 16, 17, 19, 20, 22) já vão pela Rota 1.5.
  const BRIDGE_E_SECTIONS = new Set(['8', '9', '13', '14', '16', '17', '19', '20', '22']);
  const BRIDGE_E_LESSONS = new Set(Object.values(BRIDGE_E));
  for (const q of stillPending) {
    const t = topicOf(q);
    const tt = tokens(t.title);
    let best = null; let bestScore = 0;
    for (const l of model.lessons) {
      if (license === 'e' && BRIDGE_E_LESSONS.has(l.topicCode)) {
        const sec = String(q.tcSectionCode ?? '').split('.')[0];
        if (!BRIDGE_E_SECTIONS.has(sec)) continue;
      }
      const s = Math.max(containment(tt, tokens(l.name)), containment(tokens(l.name), tt) * 0.9);
      if (s > bestScore) { bestScore = s; best = l; }
    }
    if (best && bestScore >= 0.5) {
      map[`${license}:${q.id}`] = entry(course, model, best, 'lesson');
      st.lesson += 1; st.route2title += 1;
    } else afterTitle.push(q);
  }

  // Rota 2c — maioria de MÓDULO por secção do banco: as questões já
  // trianguladas de uma secção votam no módulo do curso dessa secção;
  // as restantes da mesma secção herdam o módulo vencedor. É a
  // curadoria que falta à especialidade E (SPE/AV): os títulos de
  // secção TP 14038 não casam com os títulos dos módulos tce1, mas a
  // própria triangulação da secção diz onde ela vive no curso.
  const sectionModuleCount = new Map();
  for (const q of questions) {
    const e2 = map[`${license}:${q.id}`];
    if (!e2 || e2.level !== 'lesson') continue;
    const t = topicOf(q);
    const sk = t.sectionTitle ? `s:${t.sectionTitle.toLowerCase()}` : null;
    if (!sk) continue;
    if (!sectionModuleCount.has(sk)) sectionModuleCount.set(sk, new Map());
    const mm = sectionModuleCount.get(sk);
    mm.set(e2.moduleId, (mm.get(e2.moduleId) ?? 0) + 1);
  }
  const sectionModule = new Map();
  for (const [sk, counts] of sectionModuleCount) {
    const best = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
    if (best) sectionModule.set(sk, best[0]);
  }
  const afterSection = [];
  for (const q of afterTitle) {
    const t = topicOf(q);
    const sk = t.sectionTitle ? `s:${t.sectionTitle.toLowerCase()}` : null;
    const modId = sk ? sectionModule.get(sk) : undefined;
    const mod = modId ? model.modules.find((m) => String(m.num).padStart(2, '0') === modId) : undefined;
    if (mod) {
      map[`${license}:${q.id}`] = {
        course, moduleId: String(mod.num).padStart(2, '0'), topicCode: null,
        lessonTitle: null, lessonHeading: null, moduleTitle: mod.title,
        courseTitle: model.title, level: 'module',
      };
      st.module += 1; st.route2section = (st.route2section ?? 0) + 1;
    } else afterSection.push(q);
  }

  // Rota 3 — secção↔módulo por títulos; último recurso, o curso.
  for (const q of afterSection) {
    const t = topicOf(q);
    const st2 = tokens(t.sectionTitle);
    let bestMod = null; let bestModScore = 0;
    for (const m of model.modules) {
      const s = Math.max(containment(st2, tokens(m.title)), containment(tokens(m.title), st2) * 0.9);
      if (s > bestModScore) { bestModScore = s; bestMod = m; }
    }
    if (bestMod && bestModScore >= 0.4) {
      map[`${license}:${q.id}`] = {
        course, moduleId: String(bestMod.num).padStart(2, '0'), topicCode: null,
        lessonTitle: null, lessonHeading: null, moduleTitle: bestMod.title,
        courseTitle: model.title, level: 'module',
      };
      st.module += 1;
    } else {
      map[`${license}:${q.id}`] = {
        course, moduleId: null, topicCode: null, lessonTitle: null,
        lessonHeading: null, moduleTitle: null, courseTitle: model.title, level: 'course',
      };
      st.course += 1;
    }
  }
  st.subjectPct = st.total ? Math.round(((st.lesson + st.module) / st.total) * 1000) / 10 : 0;
  st.lessonPct = st.total ? Math.round((st.lesson / st.total) * 1000) / 10 : 0;
  stats[license] = st;
  console.log(license, JSON.stringify(st));
}

function entry(course, model, lesson, level) {
  return {
    course,
    moduleId: lesson.moduleId,
    topicCode: lesson.topicCode,
    lessonTitle: lesson.name,
    lessonHeading: lesson.heading,
    moduleTitle: lesson.moduleTitle,
    courseTitle: model.title,
    level,
  };
}

const out = `// GENERATED by scripts/build-question-lesson-map.mjs — do not edit by hand.
// Costura curso↔folhas, Fase 0 (23/dez/2026): questão → lição do curso
// (ponte P1). Chave: \`\${licença do deck}:\${id da questão}\`.
// level: 'lesson' (lição exacta) · 'module' (fallback de módulo) ·
// 'course' (último recurso). Estatísticas medidas na geração:
// ${Object.entries(stats).map(([k, s]) => `${k}: assunto ${s.subjectPct}% · lição ${s.lessonPct}% (n=${s.total})`).join('\n// ')}

export type QuestionLessonEntry = {
  course: string;
  moduleId: string | null;
  topicCode: string | null;
  lessonTitle: string | null;
  lessonHeading: string | null;
  moduleTitle: string | null;
  courseTitle: string;
  level: 'lesson' | 'module' | 'course';
};

export const QUESTION_LESSON: Record<string, QuestionLessonEntry> = ${JSON.stringify(map, null, 1)};

export const QUESTION_LESSON_STATS = ${JSON.stringify(stats, null, 1)} as const;
`;
fs.writeFileSync(path.join(ROOT, 'src/lib/stitching/questionLessonMap.ts'), out);
console.log('written src/lib/stitching/questionLessonMap.ts', Object.keys(map).length, 'entries');
