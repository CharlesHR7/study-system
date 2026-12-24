// scripts/build-study-sheets-data.mjs
//
// Study Sheets (20/dez/2026, ordem do Charles: "produzir tudo, um único
// deploy"): funde as 6 folhas do piloto aprovado (study-sheets/src/
// sheets.mjs) com os lotes de produção (study-sheets/producao/batch-*.mjs)
// num ÚNICO ficheiro de dados da app — src/lib/studySheets/sheets.json —
// no formato do piloto (hook/case/note/diagram HTML/traps/numbers/
// fixation/cards). As artes vão para public/study-sheets-art/.
//
// Valida o contrato inteiro: 79 folhas, ids = os do índice Compass,
// fixação 6, cartões 6, pegadinhas ≥4, números ≥4, arte existente.
// Falha alto em vez de publicar folha incompleta.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SS = path.join(ROOT, '..', 'study-sheets');
const OUT_JSON = path.join(ROOT, 'src', 'lib', 'studySheets', 'sheets.json');
const ART_OUT = path.join(ROOT, 'public', 'study-sheets-art');

// ---------- builders (espelho do piloto, study-sheets/src/sheets.mjs) ----------
const panel = ({ kicker, sub, source, code, svg, parts, hot = -1, howTitle, how, tech = '' }) => `<div style="background:#0e1626;border:1px solid #27395a;border-radius:14px;padding:16px">
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px 14px;border-bottom:1px solid #27395a;padding-bottom:10px;margin-bottom:12px">
      <div>
        <div style="font-family:Archivo,sans-serif;font-weight:900;letter-spacing:.12em;color:#ffd166;font-size:13px">${kicker}</div>
        <div style="color:#9db1cc;font-size:12.5px;margin-top:3px">${sub}</div>
      </div>
      <div style="color:#9db1cc;font-size:12px;line-height:1.5">Fonte: ${source}<br>Prova: ${code}<br>Ilustração original Hangar 101</div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start">
      <div style="flex:1 1 380px;min-width:0">${svg}</div>
      <div style="flex:1 1 260px;min-width:0">${parts.map((p, i) => `<div style="display:flex;gap:10px;margin-bottom:9px;font-size:14px;line-height:1.45;color:#d7e1ef"><span style="flex:0 0 auto;width:24px;height:24px;border-radius:50%;background:${i === hot ? '#e63946' : '#ffd166'};color:${i === hot ? '#ffffff' : '#0a0f1a'};font-weight:800;font-size:13.5px;display:inline-flex;align-items:center;justify-content:center;margin-top:1px">${i + 1}</span><span><b style="color:#eef3fa">${p[0]}</b> <span style="color:#9fc1e8">(${p[1]})</span> — ${p[2]}</span></div>`).join('')}</div>
    </div>
    ${tech}
    <div style="margin-top:14px;background:linear-gradient(135deg,#12263f,#0e1c30);border:1.5px solid #3d5a80;border-radius:12px;padding:14px 16px">
      <div style="font-family:Archivo,sans-serif;font-weight:900;letter-spacing:.1em;color:#9fc1e8;font-size:13px;margin-bottom:6px">COMO FUNCIONA — ${howTitle}</div>
      <p style="margin:0;color:#d7e1ef;font-size:14.5px;line-height:1.55">${how}</p>
    </div>
  </div>`;

const artFigUrl = (file, label, marks, hot = -1) => `<div role="img" aria-label="${label}" style="position:relative;border-radius:12px;overflow:hidden;background:#0a1424;line-height:0">
  <img src="/study-sheets-art/${file}" alt="" style="width:100%;height:auto;display:block">
  ${marks.map((m, i) => `<span style="position:absolute;left:${m[0]}%;top:${m[1]}%;transform:translate(-50%,-50%);width:30px;height:30px;border-radius:50%;background:${i === hot ? '#e63946' : '#ffd166'};color:${i === hot ? '#ffffff' : '#0a0f1a'};font-weight:800;font-size:15px;font-family:'Public Sans',sans-serif;display:inline-flex;align-items:center;justify-content:center;border:2px solid #0a0f1a;box-shadow:0 2px 8px rgba(0,0,0,.55);line-height:1">${i + 1}</span>`).join('')}
</div>`;

const techFig = (title, inner, h, caption) => `<div style="margin-top:14px;background:#0a1424;border:1.5px solid #3d5a80;border-radius:12px;padding:12px 14px">
  <div style="font-family:Archivo,sans-serif;font-weight:900;letter-spacing:.1em;color:#9fc1e8;font-size:13px;margin-bottom:8px">DIAGRAMA TÉCNICO — ${title}</div>
  <svg viewBox="0 0 640 ${h}" role="img" aria-label="Diagrama técnico: ${title}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;background:#081120;border-radius:8px">${inner}</svg>
  <p style="margin:8px 0 0;color:#9db1cc;font-size:12.5px;line-height:1.5">${caption}</p>
</div>`;

// ---------- índice Compass (id → meta EN/agência/grupo) ----------
const indexSrc = fs.readFileSync(path.join(ROOT, 'src', 'lib', 'compassSheetsIndex.ts'), 'utf-8');
const META = {};
for (const m of indexSrc.matchAll(/"id":\s*"([^"]+)"[\s\S]*?"file":\s*"([^"]+)"[\s\S]*?"title":\s*"([^"]+)"[\s\S]*?"group":\s*"([^"]+)"[\s\S]*?"agency":\s*"([^"]+)"/g)) {
  META[m[1]] = { file: m[2], titleEn: m[3], group: m[4], agency: m[5] };
}
const GROUP_LABEL = { general: 'Standard Practices', airframe: 'Airframe', powerplant: 'Powerplant', avionics: 'Avionics', regulation: 'Regulation', maps: 'Maps', extensions: 'Extensions' };
const AGENCY_LABEL = { ALL: 'Tronco comum', TC: 'Transport Canada', FAA: 'FAA', ANAC: 'ANAC', EASA: 'EASA' };
const TRAP_TITLES = { unidade: 'Unidade misturada', palavra: 'A palavra que inverte', numero: 'Número vizinho', 'número': 'Número vizinho', excecao: 'Regra certa, exceção errada', 'exceção': 'Regra certa, exceção errada', conceito: 'Conceito trocado', passo: 'Passo a mais / a menos' };

// ---------- piloto (formato nativo; só trocar a arte embutida por URL) ----------
const { SHEETS: PILOT } = await import(path.join(SS, 'src', 'sheets.mjs'));
const sheets = [];
for (const s of PILOT) {
  const file = `${s.id.toLowerCase()}.jpg`;
  const diagram = s.diagram.replace(/data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+/g, `/study-sheets-art/${file}`);
  sheets.push({ ...s, diagram, artFile: file });
}

// ---------- lotes → formato do piloto ----------
const producaoDir = path.join(SS, 'producao');
const batchFiles = fs.readdirSync(producaoDir).filter((f) => /^batch-.*\.mjs$/.test(f)).sort();
for (const bf of batchFiles) {
  const { SHEETS } = await import(path.join(producaoDir, bf));
  for (const b of SHEETS) {
    const meta = META[b.id];
    if (!meta) throw new Error(`${bf}: id fora do índice Compass: ${b.id}`);
    const world = `${AGENCY_LABEL[meta.agency]} · ${GROUP_LABEL[meta.group] || meta.group}`;
    const tech = b.tech ? techFig(b.tech.title, b.tech.svg, b.tech.h, b.tech.caption) : '';
    const diagram = panel({
      kicker: `${world.toUpperCase()} — ${b.title.toUpperCase()}`,
      sub: b.sub,
      source: b.source,
      code: b.examCode,
      svg: artFigUrl(b.artFile, b.title, b.artMarks || [], typeof b.hot === 'number' ? b.hot : -1),
      parts: b.parts.map((p) => [p.n, p.en, p.fn]),
      howTitle: b.howTitle,
      how: b.how,
      tech,
    });
    if ((b.artMarks || []).length !== b.parts.length) {
      throw new Error(`${bf}: ${b.id} parts (${b.parts.length}) ≠ artMarks (${(b.artMarks || []).length})`);
    }
    if (!b.tech && !b.techJustification) {
      throw new Error(`${bf}: ${b.id} sem diagrama técnico e sem justificação registada`);
    }
    sheets.push({
      id: b.id,
      world,
      title: b.title,
      en: meta.titleEn,
      hook: b.sub,
      case: { title: b.caseHook.title, text: b.caseHook.text, source: b.caseHook.source || b.source, lesson: b.caseHook.lesson },
      caseLink: { page: b.caseHook.caseSlug ? `https://hangar101.app/investigation-cases/${b.caseHook.caseSlug}` : null, title: null, training: b.caseHook.training || null },
      note: b.notePoints.map((p) => `${p.t} — ${p.d}`),
      diagram,
      traps: b.traps.map((t) => ({ type: t.type, title: t.title || TRAP_TITLES[t.type] || 'Pegadinha', text: t.text })),
      numbers: b.numbers.map((n) => (typeof n === 'string' ? n : `${n.k} — ${n.v}`)),
      fixation: b.fixation.map((f) => ({ q: f.q, options: f.opts || f.options, answer: f.correct ?? f.answer, why: f.why })),
      cards: b.srs.map((c) => ({ front: c.f || c.front, back: c.b || c.back })),
      artFile: b.artFile,
    });
  }
}

// ---------- figuras originais das fontes oficiais (23/dez/2026) ----------
// Figuras FAA originais (domínio público) embaladas no cartão da casa
// Hangar 101 — decisão do Charles das 17:50 de 23/dez/2026 (recorte
// profissional da figura original; a via dos clones foi aposentada).
// Blocos definidos em study-sheets/src/originals.mjs e inseridos no
// diagrama de cada folha, antes da caixa COMO FUNCIONA.
const { SHEET_ORIGINALS } = await import(path.join(SS, 'src', 'originals.mjs'));
for (const s of sheets) {
  const blocks = SHEET_ORIGINALS[s.id];
  if (!blocks) continue;
  const marker = 'COMO FUNCIONA — ';
  const idx = s.diagram.indexOf(marker);
  let divStart = idx >= 0 ? s.diagram.lastIndexOf('<div style="margin-top:14px;background:linear-gradient', idx) : -1;
  if (divStart < 0) {
    // Folhas sem caixa COMO FUNCIONA (ex.: P05, vitrine): inserir antes da
    // caixa final do painel (a de pegadinha, quando existe).
    const trap = s.diagram.indexOf('PEGADINHA DE PROVA');
    divStart = trap >= 0 ? s.diagram.lastIndexOf('<div style="margin-top:14px', trap) : s.diagram.lastIndexOf('</div>');
  }
  if (divStart < 0) throw new Error(`originais: ${s.id} sem âncora de inserção no diagrama`);
  s.diagram = s.diagram.slice(0, divStart) + blocks + '\n    ' + s.diagram.slice(divStart);
}

// ---------- restauração do legado (correção de rumo, chamada 20/dez) ----------
// As folhas novas REEMBALAM o Compass legado, não o substituem: o
// resumão legado entra verbatim (legacyUnits/Concepts/Formulas), a
// ligação ao banco é reconstruída dos sheetIds das questões
// (bankLinks), e a base de erros fica documentada por folha
// (errorBasis: oficial FAA × distratores do banco × telemetria —
// que NÃO existe central e nunca é afirmada).
const {
  extractLegacy, buildBankMap, bankLinksFor, errorBasisFor, trapCoverage, summaryCarry,
} = await import('./study-sheets-legacy.mjs');
const bankMap = buildBankMap(ROOT);
const audit = {};
for (const s of sheets) {
  const meta = META[s.id];
  const md = fs.readFileSync(path.join(ROOT, 'data', 'compass-sheets', meta.file), 'utf8');
  const L = extractLegacy(md);
  const bank = bankLinksFor(bankMap, s.id);
  s.legacyUnits = L.legacyUnits;
  s.legacyConcepts = L.legacyConcepts;
  s.legacyFormulas = L.legacyFormulas;
  s.legacyTraps = L.legacyTraps;
  s.legacyBankNote = L.legacyBankNote;
  s.bankLinks = bank.bankLinks;
  s.bankTotal = bank.bankTotal;
  s.errorBasis = errorBasisFor({ ...s, _legacyTrapCount: L.legacyTraps.length }, meta, bank);
  audit[s.id] = {
    file: meta.file,
    legacyUnits: L.legacyUnits.length,
    legacyItems: L.legacyUnits.reduce((a, u) => a + u.items.length, 0),
    legacyConcepts: L.legacyConcepts.length,
    legacyFormulaRows: L.legacyFormulas ? (L.legacyFormulas.rows?.length || 0) + (L.legacyFormulas.items?.length || 0) : 0,
    legacyTraps: L.legacyTraps.length,
    subtopics: L.subtopicCount,
    bankTotal: bank.bankTotal,
    bankDecks: bank.bankLinks.map((d) => `${d.label} (${d.count})`),
    trapCoverage: trapCoverage(L.legacyTraps, s),
    summaryCarry: summaryCarry(L.legacyUnits, s),
  };
}
fs.writeFileSync(path.join(SS, 'legacy-audit.json'), JSON.stringify(audit, null, 1));

// ---------- fotos reais dos casos (decisão do Charles, 20/dez) ----------
// 25 folhas com foto verificada PD/CC/OGL do registo de mídia, cada
// uma com legenda que ensina (vês → porquê → prova) e crédito/fonte.
// As 5 "requer clearance" ficam fora. Ficheiros em
// public/study-sheets-cases/ — a validação abaixo confirma que
// existem.
const { PHOTOS } = await import('./study-sheets-photos.mjs');
for (const s of sheets) {
  const p = PHOTOS[s.id];
  if (p) s.casePhoto = p;
}

// ---------- validação ----------
const errors = [];
const ids = new Set();
for (const s of sheets) {
  if (ids.has(s.id)) errors.push(`id duplicado: ${s.id}`);
  ids.add(s.id);
  if (!META[s.id]) errors.push(`${s.id}: fora do índice Compass`);
  if (!s.fixation || s.fixation.length !== 6) errors.push(`${s.id}: fixação ${s.fixation?.length} ≠ 6`);
  if (!s.cards || s.cards.length !== 6) errors.push(`${s.id}: cartões ${s.cards?.length} ≠ 6`);
  if (!s.traps || s.traps.length < 4) errors.push(`${s.id}: pegadinhas ${s.traps?.length} < 4`);
  if (!s.numbers || s.numbers.length < 4) errors.push(`${s.id}: números ${s.numbers?.length} < 4`);
  if (!s.diagram || s.diagram.length < 200) errors.push(`${s.id}: diagrama fraco/ausente`);
  if (!s.case?.text || !s.note?.length) errors.push(`${s.id}: caso/nota ausente`);
  for (const f of s.fixation || []) {
    if (!(f.answer >= 0 && f.answer < f.options.length)) errors.push(`${s.id}: correct inválido`);
  }
  const artPath = path.join(SS, 'art', s.artFile || '');
  if (!s.artFile || !fs.existsSync(artPath)) errors.push(`${s.id}: arte em falta (${s.artFile})`);
  const legacyItems = (s.legacyUnits || []).reduce((a, u) => a + u.items.length, 0);
  if (!s.legacyUnits?.length || legacyItems < 3) errors.push(`${s.id}: resumão legado não restaurado (${legacyItems} itens)`);
  if (!Array.isArray(s.bankLinks) || typeof s.bankTotal !== 'number') errors.push(`${s.id}: ligação ao banco ausente`);
  if (s.errorBasis?.telemetry !== 'none-central') errors.push(`${s.id}: base de erros sem a verdade da telemetria`);
  if (s.casePhoto) {
    const photoPath = path.join(ROOT, 'public', s.casePhoto.src.replace(/^\//, ''));
    if (!fs.existsSync(photoPath)) errors.push(`${s.id}: foto do caso em falta (${s.casePhoto.src})`);
    if (!s.casePhoto.see?.pt || !s.casePhoto.why?.pt || !s.casePhoto.exam?.pt) errors.push(`${s.id}: legenda da foto incompleta`);
  }
}
for (const id of Object.keys(META)) {
  if (!ids.has(id)) errors.push(`folha Compass sem Study Sheet: ${id}`);
}
if (errors.length) {
  console.error(`FALHOU: ${errors.length} problemas\n` + errors.slice(0, 60).join('\n'));
  process.exit(1);
}

// ---------- saída ----------
fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
fs.mkdirSync(ART_OUT, { recursive: true });
const order = Object.keys(META);
sheets.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
fs.writeFileSync(OUT_JSON, JSON.stringify(sheets));
// Metadados leves (auditoria de acessos, 21/dez/2026): o cliente só
// pode receber id/título/hook/arte/contagens — o corpo das folhas
// (caso, nota, fixação com respostas, SRS, legado) vive SÓ no
// servidor (lib/studySheets/data.server.ts). sheets-meta.json é o
// único ficheiro de dados das folhas que pode entrar num bundle.
const OUT_META = path.join(ROOT, 'src', 'lib', 'studySheets', 'sheets-meta.json');
const lightMeta = sheets.map((s) => ({
  id: s.id,
  world: s.world,
  title: s.title,
  en: s.en,
  hook: s.hook,
  artFile: s.artFile,
  bankTotal: s.bankTotal,
  fixationCount: s.fixation.length,
  cardsCount: s.cards.length,
  next: s.next ?? null,
}));
fs.writeFileSync(OUT_META, JSON.stringify(lightMeta, null, 1) + '\n');
for (const s of sheets) {
  fs.copyFileSync(path.join(SS, 'art', s.artFile), path.join(ART_OUT, s.artFile));
}
const byAgency = {};
for (const s of sheets) byAgency[META[s.id].agency] = (byAgency[META[s.id].agency] || 0) + 1;
console.log(`OK: ${sheets.length} folhas → ${OUT_JSON} (${(fs.statSync(OUT_JSON).size / 1024).toFixed(0)} KB)`);
console.log('Por agência (folha conta 1×; ALL entra nas 4 licenças):', byAgency);
console.log(`Artes copiadas: ${fs.readdirSync(ART_OUT).filter((f) => f.endsWith('.jpg')).length}`);
