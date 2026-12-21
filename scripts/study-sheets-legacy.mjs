// scripts/study-sheets-legacy.mjs
//
// Correção de rumo do Charles (chamada 20/dez/2026, 17:52): as Study
// Sheets novas NÃO substituem o material Compass legado — reembalam-no.
// Este módulo extrai, de cada folha legada em data/compass-sheets/*.md,
// o conteúdo que a folha nova tem de carregar como base:
//   - legacyUnits: as unidades do resumão (§4 Summary na forma Layer-1;
//     secção "Units" na forma de unidades colapsáveis), texto legado
//     verbatim (só se retiram marcadores internos [VERIFY], a mesma
//     regra AV-03 da apresentação, e a sintaxe markdown vira texto);
//   - legacyConcepts: entradas da secção de conceitos (§2);
//   - legacyFormulas: tabela (ou lista) da secção de fórmulas (§3);
//   - legacyTraps: as pegadinhas legadas (§5) — servem de régua para
//     medir se a folha nova reflete os pontos de falha conhecidos;
//   - legacyBankNote: a frase de rastreabilidade ao banco da §7;
//   - subtopicCount: subtópicos do mapa de tópicos (§1), quando existe.
//
// E constrói o mapa folha → banco a partir dos `sheetIds` das próprias
// questões (a ligação que o legado sempre teve: 6.668 questões com
// sheetIds). Só contam decks de licença servidos pela app — as
// questões FAM de lição ficam fora (não são o banco de licenças).

import fs from 'fs';
import path from 'path';

/** Texto legado → texto corrido: fora markdown, fora [VERIFY]. */
export function plain(md) {
  return String(md ?? '')
    .replace(/\*\*\[VERIFY[^\]]*\]\*\*/g, '')
    .replace(/\[VERIFY[^\]]*\]/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitSections(md) {
  const parts = md.split(/^(?=## )/m).filter((p) => p.trim());
  const out = [];
  for (const part of parts) {
    if (!part.startsWith('## ')) continue;
    const nl = part.indexOf('\n');
    const heading = (nl === -1 ? part.slice(3) : part.slice(3, nl)).trim();
    const body = nl === -1 ? '' : part.slice(nl + 1);
    out.push({ heading, body });
  }
  return out;
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

/** Linhas-item de um bloco markdown: bullets e parágrafos viram itens. */
function blockItems(md) {
  const items = [];
  let para = [];
  const flush = () => {
    if (para.length) {
      const t = plain(para.join(' '));
      if (t) items.push(t);
      para = [];
    }
  };
  for (const raw of md.split('\n')) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    if (/^\|?[\s:|-]+\|?$/.test(line) && line.includes('-')) continue; // separador de tabela
    if (line.startsWith('|')) {
      flush();
      const cells = line.split('|').map((c) => plain(c)).filter(Boolean);
      if (cells.length) items.push(cells.join(' · '));
      continue;
    }
    const bullet = line.match(/^[-*]\s+(.*)$/);
    if (bullet) { flush(); items.push(plain(bullet[1])); continue; }
    if (/^\d+[.)]\s+/.test(line)) { flush(); items.push(plain(line.replace(/^\d+[.)]\s+/, ''))); continue; }
    if (/^#{1,4}\s/.test(line)) { flush(); continue; }
    if (/^---+$/.test(line)) { flush(); continue; }
    para.push(line.replace(/\\$/, ''));
  }
  flush();
  return items.filter((t) => t && t.length > 1);
}

/** Unidades de uma secção-resumo, nas três formas de produção do legado. */
function sectionUnits(heading, body) {
  const units = [];
  const push = (title, md) => {
    const items = blockItems(md).filter(
      // Notas de produção sobre a forma da secção não são conteúdo.
      (t) => !/collapsible unit|presentation contract|numbered group in/i.test(t),
    );
    if (items.length) units.push({ title: title ? plain(title) : heading, items });
  };

  if (body.includes('<details>')) {
    for (const part of body.split(/(?=<details>)/)) {
      const p = part.trim();
      if (!p) continue;
      if (!p.startsWith('<details>')) { push(null, p); continue; }
      const m = p.match(/<summary>([\s\S]*?)<\/summary>/);
      const title = m ? stripTags(m[1]) : null;
      const inner = p
        .replace(/^<details>/, '')
        .replace(/<summary>[\s\S]*?<\/summary>/, '')
        .replace(/<\/details>\s*$/, '')
        .trim();
      push(title, inner);
    }
    return units;
  }

  if (/^### /m.test(body)) {
    for (const part of body.split(/^(?=### )/m)) {
      const p = part.trim();
      if (!p) continue;
      if (p.startsWith('### ')) {
        const nl = p.indexOf('\n');
        push(nl === -1 ? p.slice(4) : p.slice(4, nl), nl === -1 ? '' : p.slice(nl + 1));
      } else push(null, p);
    }
    return units;
  }

  if (/^\*\*\d+\.\d+[^*]*\*\*\s*$/m.test(body)) {
    for (const part of body.split(/^(?=\*\*\d+\.\d+[^*]*\*\*\s*$)/m)) {
      const p = part.trim();
      if (!p) continue;
      const m = p.match(/^\*\*(\d+\.\d+[^*]*)\*\*/);
      if (m) push(m[1], p.replace(/^\*\*\d+\.\d+[^*]*\*\*\s*\n?/, ''));
      else push(null, p);
    }
    return units;
  }

  push(null, body);
  return units;
}

export function extractLegacy(md) {
  const sections = splitSections(md);
  const find = (...res) =>
    sections.find((s) => res.some((re) => re.test(s.heading)));

  const summarySection =
    find(/^4[.\s·]/, /summary/i, /one-screen/i) ??
    sections.find((s) => s.heading.trim().toLowerCase() === 'units') ??
    sections.find((s) => /units/i.test(s.heading)) ??
    // Folhas curtas (C15/C16): o resumão é a secção "at a glance".
    find(/at a glance/i);
  const legacyUnits = summarySection
    ? sectionUnits(summarySection.heading, summarySection.body)
    : [];

  const conceptsSection = find(/concept/i);
  const legacyConcepts = [];
  if (conceptsSection) {
    for (const line of conceptsSection.body.split('\n')) {
      const m = line.trim().match(/^[-*]\s+\*\*([^*]+)\*\*\s*[—–-]?\s*(.*)$/);
      if (m) legacyConcepts.push({ term: plain(m[1]), text: plain(m[2]) });
    }
    if (!legacyConcepts.length) {
      for (const it of blockItems(conceptsSection.body).slice(0, 20)) {
        legacyConcepts.push({ term: '', text: it });
      }
    }
  }

  const formulasSection = find(/formula/i, /numbers.*decide/i, /worked numbers/i, /values.*relations/i);
  let legacyFormulas = null;
  if (formulasSection) {
    const tableRows = [];
    for (const line of formulasSection.body.split('\n')) {
      const l = line.trim();
      if (!l.startsWith('|')) continue;
      if (/^\|?[\s:|-]+\|?$/.test(l)) continue;
      const cells = l.split('|').map((c) => plain(c)).filter((c) => c !== '');
      if (cells.length >= 2) tableRows.push(cells);
    }
    if (tableRows.length >= 2) {
      legacyFormulas = { header: tableRows[0], rows: tableRows.slice(1) };
    } else {
      const items = blockItems(formulasSection.body);
      if (items.length) legacyFormulas = { header: null, rows: [], items };
    }
  }

  const trapsSection = find(/trap/i);
  const legacyTraps = trapsSection ? blockItems(trapsSection.body) : [];

  const traceSection = find(/traceability/i, /references/i);
  let legacyBankNote = null;
  if (traceSection) {
    const line = traceSection.body
      .split('\n')
      .map((l) => plain(l))
      .find((l) => /bank traceability/i.test(l));
    if (line) {
      legacyBankNote = line.replace(/^[-*]\s*/, '').slice(0, 320);
    } else {
      const flat = plain(traceSection.body.replace(/\n/g, ' '));
      const m = flat.match(/[^.]*\b(grounds the|mapped|sheetIds)[^.]*\./i);
      if (m) legacyBankNote = m[0].trim().slice(0, 320);
    }
  }

  const topicSection = find(/topic map/i);
  let subtopicCount = 0;
  if (topicSection) {
    subtopicCount = topicSection.body
      .split('\n')
      .filter((l) => l.trim().startsWith('|') && !/^\|?[\s:|-]+\|?$/.test(l.trim()))
      .length;
    if (subtopicCount > 0) subtopicCount -= 1; // cabeçalho
  }

  return { legacyUnits, legacyConcepts, legacyFormulas, legacyTraps, legacyBankNote, subtopicCount };
}

// ---------- mapa folha → banco (decks de licença) ----------

/** prefixo em data/ → deck servido pela app. */
export const DECK_BY_DIR = {
  'm/standard_practices': { license: 'm', module: 'standard-practices', route: '/app/m/standard-practices', label: 'AME M · Standard Practices' },
  'm/airframe': { license: 'm', module: 'airframe', route: '/app/m/airframe', label: 'AME M · Airframe' },
  'm/powerplant': { license: 'm', module: 'powerplant', route: '/app/m/powerplant', label: 'AME M · Powerplant' },
  'e/standardpractices': { license: 'e', module: 'standard-practices', route: '/app/e/standard-practices', label: 'AME E · Standard Practices' },
  'e/e-rating': { license: 'e', module: 'rating-avionics', route: '/app/e/rating-avionics', label: 'AME E · Rating Avionics' },
  's/standardpractices': { license: 's', module: 'standard-practices', route: '/app/s/standard-practices', label: 'AME S · Standard Practices' },
  's/s-rating': { license: 's', module: 'rating-structures', route: '/app/s/rating-structures', label: 'AME S · Rating Structures' },
  'regs': { license: 'regs', module: 'core', route: '/app/regs', label: 'TC REGS · CARs & Standards' },
  'bregs': { license: 'balloons', module: 'bregs', route: '/app/balloons/bregs', label: 'Balloons · BREGS' },
  'faa-general': { license: 'faa-general', module: 'general', route: '/app/faa-general/general', label: 'FAA · General' },
  'faa-airframe': { license: 'faa-airframe', module: 'airframe', route: '/app/faa-airframe/airframe', label: 'FAA · Airframe' },
  'faa-powerplant': { license: 'faa-powerplant', module: 'powerplant', route: '/app/faa-powerplant/powerplant', label: 'FAA · Powerplant' },
  'anac-basico': { license: 'anac-basico', module: 'basico', route: '/app/anac-basico/basico', label: 'ANAC · Básico' },
  'anac-cel': { license: 'anac-cel', module: 'cel', route: '/app/anac-cel/cel', label: 'ANAC · Célula' },
  'anac-gmp': { license: 'anac-gmp', module: 'gmp', route: '/app/anac-gmp/gmp', label: 'ANAC · Grupo Motopropulsor' },
  'anac-avi': { license: 'anac-avi', module: 'avi', route: '/app/anac-avi/avi', label: 'ANAC · Aviônicos' },
};

function deckKeyFor(relPath) {
  const parts = relPath.split('/');
  const two = parts.slice(0, 2).join('/');
  if (DECK_BY_DIR[two]) return two;
  if (DECK_BY_DIR[parts[0]]) return parts[0];
  return null;
}

/**
 * Varre data/** e devolve Map<sheetId, Map<deckKey, count>> só com
 * questões de decks de licença (FAM e restantes pastas ficam fora).
 */
export function buildBankMap(root) {
  const dataDir = path.join(root, 'data');
  const perSheet = new Map();
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { walk(p); continue; }
      if (!e.name.endsWith('.json') || e.name === 'metadata.json') continue;
      const rel = path.relative(dataDir, p).split(path.sep).join('/');
      const deckKey = deckKeyFor(rel);
      if (!deckKey) continue;
      let arr;
      try {
        const j = JSON.parse(fs.readFileSync(p, 'utf8'));
        arr = Array.isArray(j) ? j : j.questions || [];
      } catch { continue; }
      for (const q of arr) {
        for (const sid of q.sheetIds || []) {
          const id = String(sid).trim();
          if (!id) continue;
          if (!perSheet.has(id)) perSheet.set(id, new Map());
          const m = perSheet.get(id);
          m.set(deckKey, (m.get(deckKey) || 0) + 1);
        }
      }
    }
  };
  walk(dataDir);
  return perSheet;
}

export function bankLinksFor(perSheet, sheetId) {
  const m = perSheet.get(sheetId);
  if (!m) return { bankLinks: [], bankTotal: 0 };
  const bankLinks = [...m.entries()]
    .map(([key, count]) => ({ ...DECK_BY_DIR[key], count }))
    .sort((a, b) => b.count - a.count);
  return { bankLinks, bankTotal: bankLinks.reduce((a, b) => a + b.count, 0) };
}

// ---------- base de erros (3 fontes do desenho, sem inventar) ----------

// Taxas oficiais de aprovação FAA, Airman Knowledge Tests 2025 — a
// única estatística pública oficial localizada na pesquisa do produto
// (auditoria/study-sheets-produto-2026-12-20.md). TC/EASA/ANAC: sem
// estatística pública localizada — nunca afirmar números.
export const FAA_PASS_2025 = {
  general: { exam: 'FAA General', pass: 69.59 },
  airframe: { exam: 'FAA Airframe', pass: 74.01 },
  powerplant: { exam: 'FAA Powerplant', pass: 63.04 },
};

export function errorBasisFor(sheet, meta, bank) {
  let official = null;
  const g = meta.group;
  const pick = (k) => ({ ...FAA_PASS_2025[k], source: 'FAA Airman Knowledge Tests 2025' });
  if (/^D-FAA|^R-FAA/.test(sheet.id)) {
    official = { exams: [pick('general'), pick('airframe'), pick('powerplant')], note: 'Folha de arquitetura/regulação FAA: as três provas como contexto oficial.' };
  } else if (g === 'powerplant') official = { exams: [pick('powerplant')], note: 'Powerplant é a prova FAA que mais reprova (2025).' };
  else if (g === 'airframe') official = { exams: [pick('airframe')], note: 'Referência oficial FAA (única estatística pública localizada).' };
  else if (g === 'avionics') official = { exams: [pick('airframe')], note: 'Na FAA, o conteúdo de aviónica cai sobretudo na prova Airframe.' };
  else if (g === 'general') official = { exams: [pick('general')], note: 'Referência oficial FAA (única estatística pública localizada).' };

  return {
    official,
    bank: {
      mappedQuestions: bank.bankTotal,
      decks: bank.bankLinks.map((d) => d.label),
      legacyTrapThemes: sheet._legacyTrapCount ?? 0,
    },
    // Telemetria central de alunos NÃO existe: o progresso das folhas
    // é local no aparelho. Nunca afirmar o contrário.
    telemetry: 'none-central',
  };
}

// ---------- cobertura: a folha nova reflete os pontos de falha? ----------

const STOP = new Set(('the,that,this,with,from,into,when,what,where,which,there,their,about,would,should,could,other,these,those,being,while,because,through,between,under,after,before,first,second,third,never,always,only,than,then,over,such,each,both,more,most,must,does,do,not,no,yes,one,two,per,are,was,were,has,have,had,its,it,an,or,of,to,in,on,for,and,as,at,by,is,be,que,para,como,mais,quando,sobre,entre,porque,tambem,sendo,estar,isso,essa,esse,uma,dos,das,nao,sao,foi,ser,ao,em,do,da,de,os,as,o,a,e').split(','));

export function normalize(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ');
}

function keywords(text) {
  return [...new Set(normalize(text).split(' ').filter((w) => w.length >= 5 && !STOP.has(w)))];
}

/** Fração das pegadinhas legadas cujos termos aparecem no corpo da folha nova. */
export function trapCoverage(legacyTraps, newSheet) {
  if (!legacyTraps.length) return { covered: 0, total: 0, ratio: null };
  const corpus = normalize([
    ...(newSheet.note || []),
    ...(newSheet.traps || []).map((t) => `${t.title} ${t.text}`),
    ...(newSheet.fixation || []).map((f) => `${f.q} ${f.why}`),
    ...(newSheet.numbers || []),
    ...(newSheet.cards || []).map((c) => `${c.front} ${c.back}`),
  ].join(' \n '));
  let covered = 0;
  for (const trap of legacyTraps) {
    const kw = keywords(trap);
    if (!kw.length) { covered++; continue; }
    const hits = kw.filter((k) => corpus.includes(k)).length;
    if (hits >= 2 || hits / kw.length >= 0.4) covered++;
  }
  return { covered, total: legacyTraps.length, ratio: covered / legacyTraps.length };
}

/** Fração dos itens do resumão legado representados na forma curta nova. */
export function summaryCarry(legacyUnits, newSheet) {
  const items = legacyUnits.flatMap((u) => u.items);
  if (!items.length) return { carried: 0, total: 0, ratio: null };
  const corpus = normalize([
    ...(newSheet.note || []),
    ...(newSheet.traps || []).map((t) => `${t.title} ${t.text}`),
    ...(newSheet.fixation || []).map((f) => `${f.q} ${f.why} ${(f.options || []).join(' ')}`),
    ...(newSheet.numbers || []),
    ...(newSheet.cards || []).map((c) => `${c.front} ${c.back}`),
  ].join(' \n '));
  let carried = 0;
  for (const item of items) {
    const kw = keywords(item);
    if (!kw.length) { carried++; continue; }
    const hits = kw.filter((k) => corpus.includes(k)).length;
    if (hits >= 2 || hits / kw.length >= 0.4) carried++;
  }
  return { carried, total: items.length, ratio: carried / items.length };
}
