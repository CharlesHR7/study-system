// src/lib/fam/hf1Designed.ts
//
// Server-only: lê as lições do HF1 (data/fam/hf1/module-NN/lessons.md) e
// decompõe cada lição em blocos estruturados para a PÁGINA DESENHADA
// (modelo das Study Sheets, ordem do proprietário 21/dez/2026): prosa,
// listas, "On the ramp", "Key terms" (post-its), "Licence bridge" e a
// media registada em hf1Media.ts. O conteúdo é o da casa, sem edição —
// o parser é lossless: cada parágrafo do ficheiro entra num bloco, na
// mesma ordem (verificado por comparação de texto no deploy).
// Os IDs das secções são os MESMOS slugify de lessons.ts — as chaves de
// progresso/conclusão dependem deles.

import 'server-only';

import fs from 'fs/promises';
import path from 'path';
import { marked } from 'marked';

import {
  HF1_MEDIA,
  type DesignedBlock,
  type DesignedGlossaryRow,
  type DesignedLesson,
  type Hf1MediaEntry,
} from './hf1Media';
import {
  buildFigureSetHtml,
  figureCaptionInner,
  figureSetImgs,
} from './figureSets';
import { BAL1_MEDIA } from './bal1Media';
import { REG1_MEDIA } from './reg1Media';
import { STR1_MEDIA } from './str1Media';
import { TCM1_MEDIA } from './tcm1Media';
import { FAAG1_MEDIA } from './faag1Media';
import { FAAA1_MEDIA } from './faaa1Media';
import { FAAP1_MEDIA } from './faap1Media';
import { ANCBAS1_MEDIA } from './ancbas1Media';
import { ANCCEL1_MEDIA } from './anccel1Media';
import { ANCGMP1_MEDIA } from './ancgmp1Media';
import { ANCAVI1_MEDIA } from './ancavi1Media';
import { TCE1_MEDIA } from './tce1Media';
import { DGR1_MEDIA } from './dgr1Media';
import { CS1_MEDIA } from './cs1Media';
import { INSP1_MEDIA } from './insp1Media';
import { FTS1_MEDIA } from './fts1Media';
import { EWIS1_MEDIA } from './ewis1Media';
import { WOPS1_MEDIA } from './wops1Media';
import { EASA_M10_MEDIA } from './easaM10Media';
import { EASA_M9_MEDIA } from './easaM9Media';
import { EASA_M7_MEDIA } from './easaM7Media';
import { EASA_M6_MEDIA } from './easaM6Media';
import { EASA_M11_MEDIA } from './easaM11Media';
import { EASA_M12_MEDIA } from './easaM12Media';
import { EASA_M13_MEDIA } from './easaM13Media';
import { EASA_M14_MEDIA } from './easaM14Media';
import { EASA_M15_MEDIA } from './easaM15Media';
import { EASA_M16_MEDIA } from './easaM16Media';
import { EASA_M17_MEDIA } from './easaM17Media';
import { EASA_M1_MEDIA } from './easaM1Media';
import { EASA_M2_MEDIA } from './easaM2Media';
import { EASA_M3_MEDIA } from './easaM3Media';
import { EASA_M4_MEDIA } from './easaM4Media';
import { EASA_M5_MEDIA } from './easaM5Media';
import { EASA_M8_MEDIA } from './easaM8Media';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export type Hf1DesignedModule = {
  /** HTML do bloco de abertura do módulo (título H1 removido na página). */
  introHtml: string;
  lessons: DesignedLesson[];
  glossary: DesignedGlossaryRow[] | null;
  glossaryId: string | null;
};

async function inline(md: string): Promise<string> {
  return marked.parseInline(md.trim());
}

/** Extrai "**Rótulo:** resto" → { label, rest } quando o parágrafo abre
 *  com um rótulo a negrito terminado em dois-pontos. */
function splitLabel(text: string): { label: string; rest: string } | null {
  const m = text.match(/^\*\*([^*]+?):\*\*\s*/);
  if (!m) return null;
  return { label: m[1].trim(), rest: text.slice(m[0].length) };
}

/** "Key terms": segmentos "*Termo* — definição." repetidos. */
async function parseKeyTerms(
  rest: string,
): Promise<{ term: string; defHtml: string }[]> {
  const out: { term: string; defHtml: string }[] = [];
  const re = /\*([^*]+)\*/g;
  const marks: { term: string; start: number; end: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(rest)) !== null) {
    marks.push({ term: m[1].trim(), start: m.index, end: m.index + m[0].length });
  }
  for (let i = 0; i < marks.length; i++) {
    const from = marks[i].end;
    const to = i + 1 < marks.length ? marks[i + 1].start : rest.length;
    let def = rest.slice(from, to).trim();
    def = def.replace(/^—\s*/, '').replace(/\.\s*$/, '').trim();
    if (marks[i].term) out.push({ term: marks[i].term, defHtml: await inline(def) });
  }
  return out;
}

type RawBlock =
  | { type: 'prose'; text: string }
  | { type: 'list'; text: string }
  | { type: 'table'; text: string };

/** Agrupa o corpo de uma lição em blocos de nível de bloco (parágrafos,
 *  listas, tabelas), preservando a ordem e o texto integral. */
function groupBlocks(body: string): RawBlock[] {
  const lines = body.split('\n');
  const blocks: RawBlock[] = [];
  let buf: string[] = [];
  let mode: 'prose' | 'list' | 'table' | null = null;

  const flush = () => {
    if (buf.length === 0) return;
    const text = buf.join('\n').trim();
    if (text) blocks.push({ type: mode ?? 'prose', text });
    buf = [];
    mode = null;
  };

  for (const line of lines) {
    const t = line.trim();
    if (!t) {
      flush();
      continue;
    }
    const isList = /^([-*]|\d+\.)\s+/.test(t);
    const isTable = t.startsWith('|');
    const kind = isTable ? 'table' : isList ? 'list' : 'prose';
    if (mode !== null && kind !== mode && !(mode === 'list' && kind === 'prose' && buf.length > 0 && /^\s/.test(line))) {
      flush();
    }
    if (mode === null) mode = kind;
    buf.push(line);
  }
  flush();
  return blocks;
}

async function lessonBlocks(body: string): Promise<DesignedBlock[]> {
  const out: DesignedBlock[] = [];
  const raws = groupBlocks(body);
  for (let i = 0; i < raws.length; i++) {
    const raw = raws[i];
    if (raw.type === 'list' || raw.type === 'table') {
      out.push({ type: 'list', html: await marked.parse(raw.text) });
      continue;
    }
    const labelled = splitLabel(raw.text);
    if (labelled && /^on the ramp$/i.test(labelled.label)) {
      out.push({ type: 'ramp', label: labelled.label, html: await marked.parse(labelled.rest) });
      continue;
    }
    if (labelled && /^key terms$/i.test(labelled.label)) {
      out.push({
        type: 'keyTerms',
        label: labelled.label,
        terms: await parseKeyTerms(labelled.rest),
      });
      continue;
    }
    if (labelled && /^exam traps$/i.test(labelled.label)) {
      // Exam traps (padrão da casa, Charles 22/dez/2026): bloco de
      // armadilhas de exame classificadas, no fim da última lição de
      // cada módulo — mesma chave de parser e mesma segmentação dos
      // Key terms ("*Nome (tipo)* — descrição."), bloco próprio
      // 'traps' com post-its próprios no renderer.
      out.push({
        type: 'traps',
        label: labelled.label,
        terms: await parseKeyTerms(labelled.rest),
      });
      continue;
    }
    if (labelled && /^licence bridge$/i.test(labelled.label)) {
      out.push({ type: 'bridge', label: labelled.label, html: await marked.parse(labelled.rest) });
      continue;
    }
    const html = await marked.parse(raw.text);
    // Figura-conjunto (dono, 21/dez/2026): um parágrafo só de imagens
    // (≥2) é UMA figura — agrupa em grelha e funde o parágrafo
    // "*Figure — …*" seguinte como a legenda única.
    const imgs = figureSetImgs(html);
    if (imgs) {
      let caption: string | null = null;
      const next = raws[i + 1];
      if (next && next.type === 'prose') {
        caption = figureCaptionInner(await marked.parse(next.text));
        if (caption) i += 1;
      }
      out.push({ type: 'prose', html: buildFigureSetHtml(imgs, caption) });
      continue;
    }
    out.push({ type: 'prose', html });
  }
  return out;
}

function parseGlossary(body: string): DesignedGlossaryRow[] | null {
  const rows: DesignedGlossaryRow[] = [];
  for (const line of body.split('\n')) {
    const t = line.trim();
    if (!t.startsWith('|')) continue;
    const cells = t.split('|').map((c) => c.trim()).filter((c) => c.length > 0);
    if (cells.length < 2) continue;
    if (/^term$/i.test(cells[0]) || /^-+$/.test(cells[0].replace(/[: ]/g, ''))) continue;
    rows.push({ term: cells[0], meaningHtml: cells[1] });
  }
  return rows.length > 0 ? rows : null;
}

export async function loadHf1DesignedModule(
  moduleNum: number,
): Promise<Hf1DesignedModule> {
  return loadDesignedModule('hf1', moduleNum, HF1_MEDIA);
}

/**
 * Cursos com PÁGINA DESENHADA (molde das Study Sheets): o parser é o
 * mesmo do HF1 — generalizado a 21/dez/2026 para o curso de Balões
 * (bal1) e para o REGS (reg1), que nascem já neste molde, e no mesmo
 * dia para os restantes cursos Continuing Training (dgr1, cs1, insp1,
 * fts1, ewis1, wops1), convertidos sem perda de conteúdo. Cada curso
 * tem o seu registo de media; o parser casa a media por topicCode.
 * Devolve null nos cursos sem página desenhada.
 */
export async function loadCourseDesignedModule(
  courseSlug: string,
  moduleNum: number,
): Promise<Hf1DesignedModule | null> {
  if (courseSlug === 'hf1') return loadDesignedModule('hf1', moduleNum, HF1_MEDIA);
  if (courseSlug === 'bal1') return loadDesignedModule('bal1', moduleNum, BAL1_MEDIA);
  if (courseSlug === 'reg1') return loadDesignedModule('reg1', moduleNum, REG1_MEDIA);
  if (courseSlug === 'str1') return loadDesignedModule('str1', moduleNum, STR1_MEDIA);
  if (courseSlug === 'tcm1') return loadDesignedModule('tcm1', moduleNum, TCM1_MEDIA);
  if (courseSlug === 'faag1') return loadDesignedModule('faag1', moduleNum, FAAG1_MEDIA);
  if (courseSlug === 'faaa1') return loadDesignedModule('faaa1', moduleNum, FAAA1_MEDIA);
  if (courseSlug === 'faap1') return loadDesignedModule('faap1', moduleNum, FAAP1_MEDIA);
  if (courseSlug === 'ancbas1') return loadDesignedModule('ancbas1', moduleNum, ANCBAS1_MEDIA);
  if (courseSlug === 'anccel1') return loadDesignedModule('anccel1', moduleNum, ANCCEL1_MEDIA);
  if (courseSlug === 'ancgmp1') return loadDesignedModule('ancgmp1', moduleNum, ANCGMP1_MEDIA);
  if (courseSlug === 'ancavi1') return loadDesignedModule('ancavi1', moduleNum, ANCAVI1_MEDIA);
  if (courseSlug === 'tce1') return loadDesignedModule('tce1', moduleNum, TCE1_MEDIA);
  if (courseSlug === 'dgr1') return loadDesignedModule('dgr1', moduleNum, DGR1_MEDIA);
  if (courseSlug === 'cs1') return loadDesignedModule('cs1', moduleNum, CS1_MEDIA);
  if (courseSlug === 'insp1') return loadDesignedModule('insp1', moduleNum, INSP1_MEDIA);
  if (courseSlug === 'fts1') return loadDesignedModule('fts1', moduleNum, FTS1_MEDIA);
  if (courseSlug === 'ewis1') return loadDesignedModule('ewis1', moduleNum, EWIS1_MEDIA);
  if (courseSlug === 'wops1') return loadDesignedModule('wops1', moduleNum, WOPS1_MEDIA);
  if (courseSlug === 'easa-m10') return loadDesignedModule('easa-m10', moduleNum, EASA_M10_MEDIA);
  if (courseSlug === 'easa-m9') return loadDesignedModule('easa-m9', moduleNum, EASA_M9_MEDIA);
  if (courseSlug === 'easa-m7') return loadDesignedModule('easa-m7', moduleNum, EASA_M7_MEDIA);
  if (courseSlug === 'easa-m6') return loadDesignedModule('easa-m6', moduleNum, EASA_M6_MEDIA);
  if (courseSlug === 'easa-m11') return loadDesignedModule('easa-m11', moduleNum, EASA_M11_MEDIA);
  if (courseSlug === 'easa-m12') return loadDesignedModule('easa-m12', moduleNum, EASA_M12_MEDIA);
  if (courseSlug === 'easa-m13') return loadDesignedModule('easa-m13', moduleNum, EASA_M13_MEDIA);
  if (courseSlug === 'easa-m14') return loadDesignedModule('easa-m14', moduleNum, EASA_M14_MEDIA);
  if (courseSlug === 'easa-m15') return loadDesignedModule('easa-m15', moduleNum, EASA_M15_MEDIA);
  if (courseSlug === 'easa-m16') return loadDesignedModule('easa-m16', moduleNum, EASA_M16_MEDIA);
  if (courseSlug === 'easa-m17') return loadDesignedModule('easa-m17', moduleNum, EASA_M17_MEDIA);
  if (courseSlug === 'easa-m1') return loadDesignedModule('easa-m1', moduleNum, EASA_M1_MEDIA);
  if (courseSlug === 'easa-m2') return loadDesignedModule('easa-m2', moduleNum, EASA_M2_MEDIA);
  if (courseSlug === 'easa-m3') return loadDesignedModule('easa-m3', moduleNum, EASA_M3_MEDIA);
  if (courseSlug === 'easa-m4') return loadDesignedModule('easa-m4', moduleNum, EASA_M4_MEDIA);
  if (courseSlug === 'easa-m5') return loadDesignedModule('easa-m5', moduleNum, EASA_M5_MEDIA);
  if (courseSlug === 'easa-m8') return loadDesignedModule('easa-m8', moduleNum, EASA_M8_MEDIA);
  return null;
}

export async function loadDesignedModule(
  courseSlug: string,
  moduleNum: number,
  mediaRegistry: Record<string, Hf1MediaEntry>,
): Promise<Hf1DesignedModule> {
  const id = String(moduleNum).padStart(2, '0');
  const file = path.join(
    process.cwd(),
    'data',
    'fam',
    courseSlug,
    `module-${id}`,
    'lessons.md',
  );
  const md = await fs.readFile(file, 'utf-8');

  const parts = md.split(/^(?=## )/m);
  let introHtml = '';
  const lessons: DesignedLesson[] = [];
  let glossary: DesignedGlossaryRow[] | null = null;
  let glossaryId: string | null = null;

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (!trimmed.startsWith('## ')) {
      introHtml = await marked.parse(trimmed);
      continue;
    }
    const nl = trimmed.indexOf('\n');
    const title = (nl === -1 ? trimmed.slice(3) : trimmed.slice(3, nl)).trim();
    const body = nl === -1 ? '' : trimmed.slice(nl + 1);

    if (/glossary/i.test(title)) {
      const rows = parseGlossary(body);
      if (rows) {
        // Renderiza as definições (negritos internos) uma a uma.
        glossary = await Promise.all(
          rows.map(async (r) => ({ term: r.term, meaningHtml: await inline(r.meaningHtml) })),
        );
        glossaryId = slugify(title);
      }
      continue;
    }

    const m = title.match(/^Lesson\s+(\d+)\.(\d+)\s*[—–-]\s*(.*)$/);
    if (!m) continue;
    const topicCode = `${Number(m[1])}.${Number(m[2])}`;
    lessons.push({
      id: slugify(title),
      topicCode,
      title: m[3].trim(),
      blocks: await lessonBlocks(body),
      media: mediaRegistry[topicCode] ?? null,
    });
  }

  return { introHtml, lessons, glossary, glossaryId };
}
