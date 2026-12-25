// Tipos dos briefs de ferramenta (briefs.mjs — 7 ferramentas,
// diagrama numerado, partes PT/EN, como ler e cuidados, mostrado
// antes dos exercícios de cada folha).
import type { MetrologySheet } from './sheets.mjs';

export interface ToolBrief {
  key: string;
  name: string;
  en: string;
  svg: string;
  figure?: { src: string; alt: string; caption: string };
  what: string;
  parts: [string, string, string][];
  read: string[];
  care: string[];
}
export const TOOL_BRIEFS: Record<string, Omit<ToolBrief, 'key'>>;
export function briefForSheet(sheet: MetrologySheet): ToolBrief;
