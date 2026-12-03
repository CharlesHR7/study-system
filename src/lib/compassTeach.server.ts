// src/lib/compassTeach.server.ts
//
// SERVER-ONLY: the teaching excerpt of a Compass sheet, for the flashcard
// mode of the study engine (owner, 2 Dec 2026: "no flash card mode é onde
// ensina, onde o user também aprende o conteúdo" — the card already showed
// the one-line explanation and the "Verify in" reference, but not the
// passage that teaches WHY; his standing principle of 1 Dec 2026:
// "ensinar é no flashcard e na explicação").
//
// The excerpt is taken from the sheet's own summary section (§4 —
// "Summary" in the Layer-1 form, "Units" in the collapsible-units form),
// following the same presentation contract as compassSheets.server.ts:
//   - the section's first block: its lead, or its first unit (native
//     <details> unit, "### Unit …" heading, or bold-led unit group);
//   - a flat summary contributes its first block (first bullet of a list,
//     first paragraph otherwise).
// Nothing is rewritten or invented: the excerpt is the produced markdown,
// rendered with `marked` (the same renderer as the sheets and the FAM
// lessons), only trimmed at block boundaries when a unit runs long.
// Sheets without a §4 fall back to the first block of their concepts
// section; a sheet with neither yields null and the card shows no block.

import 'server-only';

import fs from 'fs/promises';
import path from 'path';
import { marked } from 'marked';

import { compassSheetMeta } from '@/lib/compassSheetsIndex';
import { stripInternalMarkers } from '@/lib/compassSheets.server';

export type CompassTeach = {
  id: string;
  slug: string;
  title: string;
  html: string;
};

const DATA_DIR = path.join(process.cwd(), 'data', 'compass-sheets');

/** Long units are trimmed at block boundaries past this length. */
const MAX_EXCERPT_CHARS = 1700;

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

/** Split the sheet into its "## " sections: [heading, body] pairs. */
function splitSections(md: string): { heading: string; body: string }[] {
  const parts = md.split(/^(?=## )/m).filter((p) => p.trim());
  const out: { heading: string; body: string }[] = [];
  for (const part of parts) {
    if (!part.startsWith('## ')) continue; // preamble (before the first ##)
    const nl = part.indexOf('\n');
    const heading = (nl === -1 ? part.slice(3) : part.slice(3, nl)).trim();
    const body = nl === -1 ? '' : part.slice(nl + 1);
    out.push({ heading, body });
  }
  return out;
}

/**
 * A single fully-italic paragraph before the first unit is a production
 * note about the section's form ("Each numbered group is one collapsible
 * unit…"), not teaching content — the excerpt skips it for the first unit
 * (it remains only as a fallback when a section has no unit at all).
 */
function isItalicOnlyNote(text: string): boolean {
  const t = text.trim();
  if (t.includes('\n\n')) return false;
  return /^\*[^*][\s\S]*\*$/.test(t) || /^_[^_][\s\S]*_$/.test(t);
}

/**
 * The first block of a section body, mirroring the unit forms the sheets
 * are produced in. Returns markdown (with the unit title prepended as a
 * bold line when the block is a titled unit), or null when empty.
 */
function firstBlock(body: string): string | null {
  const trimmed = body.trim();
  if (!hasContent(trimmed)) return null;

  // Form 1 — native <details> units.
  if (trimmed.includes('<details>')) {
    const parts = trimmed.split(/(?=<details>)/);
    let fallbackLead: string | null = null;
    for (const part of parts) {
      const p = part.trim();
      if (!p) continue;
      if (!p.startsWith('<details>')) {
        if (!hasContent(p)) continue;
        if (isItalicOnlyNote(p)) {
          fallbackLead = fallbackLead ?? p;
          continue;
        }
        return p; // lead before the first unit
      }
      const summaryMatch = p.match(/<summary>([\s\S]*?)<\/summary>/);
      const title = summaryMatch ? stripTags(summaryMatch[1]) : '';
      const inner = p
        .replace(/^<details>/, '')
        .replace(/<summary>[\s\S]*?<\/summary>/, '')
        .replace(/<\/details>\s*$/, '')
        .trim();
      if (!hasContent(inner)) continue;
      return title ? `**${title}**\n\n${inner}` : inner;
    }
    return fallbackLead;
  }

  // Form 2 — "### …" unit headings.
  if (/^### /m.test(trimmed)) {
    const parts = trimmed.split(/^(?=### )/m);
    let fallbackLead: string | null = null;
    for (const part of parts) {
      const p = part.trim();
      if (!p) continue;
      if (p.startsWith('### ')) {
        const nl = p.indexOf('\n');
        const title = (nl === -1 ? p.slice(4) : p.slice(4, nl)).trim();
        const inner = nl === -1 ? '' : p.slice(nl + 1).trim();
        if (!hasContent(inner)) continue;
        return title ? `**${title}**\n\n${inner}` : inner;
      }
      if (!hasContent(p)) continue;
      if (isItalicOnlyNote(p)) {
        fallbackLead = fallbackLead ?? p;
        continue;
      }
      return p; // lead before the first unit
    }
    return fallbackLead;
  }

  // Form 3 — bold-led unit groups ("**5.1 …**" on its own line).
  if (/^\*\*\d+\.\d+[^*]*\*\*\s*$/m.test(trimmed)) {
    const parts = trimmed.split(/^(?=\*\*\d+\.\d+[^*]*\*\*\s*$)/m);
    let fallbackLead: string | null = null;
    for (const part of parts) {
      const p = part.trim();
      if (!p) continue;
      const boldMatch = p.match(/^\*\*(\d+\.\d+[^*]*)\*\*/);
      if (boldMatch) {
        const inner = p.replace(/^\*\*\d+\.\d+[^*]*\*\*\s*\n?/, '').trim();
        if (!hasContent(inner)) continue;
        return `**${boldMatch[1].trim()}**\n\n${inner}`;
      }
      if (!hasContent(p)) continue;
      if (isItalicOnlyNote(p)) {
        fallbackLead = fallbackLead ?? p;
        continue;
      }
      return p;
    }
    return fallbackLead;
  }

  // Flat form — first block; a list contributes only its first item.
  const blocks = trimmed.split(/\n\s*\n/).filter((b) => b.trim());
  for (const block of blocks) {
    const b = block.trim();
    if (!hasContent(b)) continue;
    const lines = b.split('\n');
    const isList = /^[-*] /.test(lines[0]);
    if (isList && lines.length > 1) {
      const itemLines: string[] = [lines[0]];
      for (const line of lines.slice(1)) {
        if (/^[-*] /.test(line)) break;
        itemLines.push(line); // continuation of the first item
      }
      return itemLines.join('\n');
    }
    return b;
  }
  return null;
}

/** Trim at a block boundary (blank line or next bullet) past the cap. */
function capExcerpt(md: string): string {
  if (md.length <= MAX_EXCERPT_CHARS) return md;
  const window = md.slice(0, MAX_EXCERPT_CHARS);
  const candidates = [
    window.lastIndexOf('\n\n'),
    window.lastIndexOf('\n- '),
    window.lastIndexOf('\n* '),
  ].filter((i) => i > 0);
  if (candidates.length === 0) return md; // one giant block — keep it whole
  return md.slice(0, Math.max(...candidates)).trim();
}

function pickExcerpt(md: string): string | null {
  const sections = splitSections(md);
  const summary =
    sections.find((s) => /^4[.\s·]/.test(s.heading)) ??
    sections.find((s) => /summary/i.test(s.heading));
  const concepts = sections.find((s) => /concept/i.test(s.heading));
  for (const section of [summary, concepts]) {
    if (!section) continue;
    const block = firstBlock(section.body);
    if (block) return capExcerpt(block);
  }
  return null;
}

const cache = new Map<string, CompassTeach | null>();

export async function loadCompassTeach(
  idOrSlug: string,
): Promise<CompassTeach | null> {
  const meta = compassSheetMeta(idOrSlug);
  if (!meta) return null;
  const cached = cache.get(meta.id);
  if (cached !== undefined) return cached;

  let result: CompassTeach | null = null;
  try {
    const md = await fs.readFile(path.join(DATA_DIR, meta.file), 'utf-8');
    const excerpt = pickExcerpt(md);
    if (excerpt) {
      result = {
        id: meta.id,
        slug: meta.slug,
        title: meta.title,
        // AV-03: same presentation filter as the sheet reader — internal
        // [VERIFY] markers never reach the student (source files unchanged).
        html: await marked.parse(stripInternalMarkers(excerpt), { async: true }),
      };
    }
  } catch {
    result = null;
  }
  cache.set(meta.id, result);
  return result;
}
