// src/lib/compassSheets.server.ts
//
// SERVER-ONLY loader for the produced Compass sheets (batch integration,
// owner decision 1 Dec 2026: "Integrar tudo em lote agora").
//
// The sheet bodies are the production markdown files, copied byte-identically
// into data/compass-sheets/ by scripts/sync-compass-sheets.mjs (the files in
// compass-qualidade/producao/ remain the source of truth). This loader reads
// a sheet from disk and splits it into display blocks, following the sheets'
// own presentation contract — every topic/unit opens and closes with ONE
// click, never one giant page:
//
//   - the preamble (layer/class line, workbook anchor, agency badges and the
//     fixed "Read the original" pointer) renders as the sheet's intro block,
//     always visible — badges and anchors stay exactly as produced;
//   - each "## " section becomes one collapsible block;
//   - inside a section, the produced unit forms become unit blocks:
//       * native <details><summary>…</summary> units (most sheets),
//       * "### Unit …" headings in the Summary section,
//       * bold-led unit groups ("**5.1 …**") in the Summary section.
//   - block bodies are the produced markdown, rendered with `marked` (the
//     same renderer as the FAM lessons). ONE presentation-only exception
//     (Mission 4, AV-03): internal editorial markers — `[VERIFY]` and its
//     extended forms — are stripped by stripInternalMarkers() before
//     rendering, so production scaffolding never reaches the student. The
//     source files on disk are NOT altered by this: the markers stay in
//     data/compass-sheets/ until each claim is resolved item-by-item in the
//     AV-03 register; only the rendered view hides them.

import 'server-only';

import fs from 'fs/promises';
import path from 'path';
import { marked } from 'marked';

import { compassSheetMeta, type CompassSheetMeta } from '@/lib/compassSheetsIndex';

export type CompassSheetBlock = {
  id: string;
  /** Section this block belongs to (e.g. "4. Summary"); null for the intro. */
  section: string | null;
  /** Block title; null for the intro block. */
  title: string | null;
  /** Unit blocks come from the sheets' own collapsible units. */
  kind: 'intro' | 'section' | 'unit' | 'lead';
  html: string;
};

export type CompassSheet = {
  meta: CompassSheetMeta;
  blocks: CompassSheetBlock[];
};

const DATA_DIR = path.join(process.cwd(), 'data', 'compass-sheets');

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function hasContent(md: string): boolean {
  return md.replace(/<[^>]+>/g, '').replace(/[#>*\-\s]/g, '').length > 0;
}

/**
 * Presentation-layer filter (Mission 4, AV-03): removes internal editorial
 * `[VERIFY]` markers (plain, bold-wrapped and extended `[VERIFY — …]` forms)
 * from markdown about to be rendered for students. Source files keep the
 * markers; this function changes nothing on disk and rewrites no claim —
 * it only deletes the marker tokens and tidies the whitespace/punctuation
 * spacing they leave behind.
 */
export function stripInternalMarkers(md: string): string {
  return md
    .replace(/\*\*\[VERIFY[^\]]*\]\*\*/g, '')
    .replace(/\[VERIFY[^\]]*\]/g, '')
    .replace(/[ \t]+([.,;:)\]])/g, '$1')
    .replace(/[ \t]{2,}/g, ' ');
}

async function render(md: string): Promise<string> {
  return marked.parse(stripInternalMarkers(md), { async: true });
}

/** Split one section body into blocks (lead + units, or the whole section). */
async function sectionBlocks(
  sectionTitle: string,
  body: string,
  idPrefix: string,
): Promise<CompassSheetBlock[]> {
  const blocks: CompassSheetBlock[] = [];
  let n = 0;
  const push = async (
    title: string | null,
    kind: CompassSheetBlock['kind'],
    md: string,
  ) => {
    if (!hasContent(md)) return;
    blocks.push({
      id: `${idPrefix}-${n++}`,
      section: sectionTitle,
      title,
      kind,
      html: await render(md),
    });
  };

  // Form 1 — native <details> units (the majority of the sheets).
  if (body.includes('<details>')) {
    const parts = body.split(/(?=<details>)/);
    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      if (!trimmed.startsWith('<details>')) {
        await push(sectionTitle, 'lead', trimmed);
        continue;
      }
      const summaryMatch = trimmed.match(/<summary>([\s\S]*?)<\/summary>/);
      const title = summaryMatch ? stripTags(summaryMatch[1]) : sectionTitle;
      const inner = trimmed
        .replace(/^<details>/, '')
        .replace(/<summary>[\s\S]*?<\/summary>/, '')
        .replace(/<\/details>\s*$/, '')
        .trim();
      await push(title, 'unit', inner);
    }
    return blocks;
  }

  const isSummarySection = /^4\./.test(sectionTitle);

  // Form 2 — "### …" unit headings inside the Summary section.
  if (isSummarySection && /^### /m.test(body)) {
    const parts = body.split(/^(?=### )/m);
    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      if (trimmed.startsWith('### ')) {
        const nl = trimmed.indexOf('\n');
        const title = (nl === -1 ? trimmed.slice(4) : trimmed.slice(4, nl)).trim();
        const inner = nl === -1 ? '' : trimmed.slice(nl + 1);
        await push(title, 'unit', inner);
      } else {
        await push(sectionTitle, 'lead', trimmed);
      }
    }
    return blocks;
  }

  // Form 3 — bold-led unit groups ("**5.1 …**" on its own line) in Summary.
  if (isSummarySection && /^\*\*\d+\.\d+[^*]*\*\*\s*$/m.test(body)) {
    const parts = body.split(/^(?=\*\*\d+\.\d+[^*]*\*\*\s*$)/m);
    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      const boldMatch = trimmed.match(/^\*\*(\d+\.\d+[^*]*)\*\*/);
      if (boldMatch) {
        const inner = trimmed.replace(/^\*\*\d+\.\d+[^*]*\*\*\s*\n?/, '');
        await push(boldMatch[1].trim(), 'unit', inner);
      } else {
        await push(sectionTitle, 'lead', trimmed);
      }
    }
    return blocks;
  }

  // Fallback — the whole section is one collapsible block.
  await push(sectionTitle, 'section', body);
  return blocks;
}

export async function loadCompassSheet(
  idOrSlug: string,
): Promise<CompassSheet | null> {
  const meta = compassSheetMeta(idOrSlug);
  if (!meta) return null;

  let md: string;
  try {
    md = await fs.readFile(path.join(DATA_DIR, meta.file), 'utf-8');
  } catch {
    return null;
  }

  const blocks: CompassSheetBlock[] = [];

  // Split preamble (before the first "## ") from the sections.
  const firstSection = md.search(/^## /m);
  const preamble = firstSection === -1 ? md : md.slice(0, firstSection);
  const rest = firstSection === -1 ? '' : md.slice(firstSection);

  // Intro: the preamble minus the H1 (the page header shows id + title).
  const introMd = preamble
    .split('\n')
    .filter((l) => !l.startsWith('# '))
    .join('\n')
    .trim();
  if (hasContent(introMd)) {
    blocks.push({
      id: 'intro',
      section: null,
      title: null,
      kind: 'intro',
      html: await render(introMd),
    });
  }

  const sectionParts = rest.split(/^(?=## )/m).filter((p) => p.trim());
  for (const part of sectionParts) {
    const nl = part.indexOf('\n');
    const title = (nl === -1 ? part.slice(3) : part.slice(3, nl)).trim();
    const body = nl === -1 ? '' : part.slice(nl + 1);
    const sectionSlug = slugify(title) || 'section';
    blocks.push(...(await sectionBlocks(title, body, sectionSlug)));
  }

  return { meta, blocks };
}
