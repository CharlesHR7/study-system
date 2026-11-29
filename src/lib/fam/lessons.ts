// src/lib/fam/lessons.ts
//
// Server-only: reads a FAM module's lessons.md from data/fam/<slug>/ and
// renders it to HTML sections (intro + one section per "## " heading)
// with `marked`. Used by the lesson reader page.

import 'server-only';

import fs from 'fs/promises';
import path from 'path';
import { marked } from 'marked';

export type LessonSection = {
  id: string; // anchor slug
  title: string | null; // null = intro block (module title + intro)
  html: string;
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export async function loadLessonSections(
  courseSlug: string,
  moduleNum: number,
): Promise<LessonSection[]> {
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

  // Split on level-2 headings, keeping the heading with its chunk.
  const chunks: { title: string | null; body: string }[] = [];
  const parts = md.split(/^(?=## )/m);

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith('## ')) {
      const nl = trimmed.indexOf('\n');
      const title = (nl === -1 ? trimmed.slice(3) : trimmed.slice(3, nl)).trim();
      const body = nl === -1 ? '' : trimmed.slice(nl + 1);
      chunks.push({ title, body: `## ${title}\n${body}` });
    } else {
      // Intro chunk: module H1 + any lead-in text.
      chunks.push({ title: null, body: trimmed });
    }
  }

  const sections: LessonSection[] = [];
  for (const c of chunks) {
    const html = await marked.parse(c.body, { async: true });
    sections.push({
      id: c.title ? slugify(c.title) : 'intro',
      title: c.title,
      html,
    });
  }
  return sections;
}
