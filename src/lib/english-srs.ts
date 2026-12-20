// English for Mechanics — missão de voz + repetição espaçada (19/dez/2026)
// Desenho: no fim de cada lição o aluno grava 30–60s respondendo à missão,
// a transcrição (Web Speech API, no navegador, sem custo/chave) é comparada
// com os 5 chunks da lição, e cada chunk entra na fila de revisão espaçada:
// acertou sobe de caixa (1→3→7→14→30 dias), travou volta para amanhã.
// Estado em localStorage (sem tabela nova/SQL); sincronização entre
// aparelhos fica para quando houver tabela própria aprovada.
export const SRS_KEY = 'hangar-english-srs-v1';
export const SRS_INTERVALS = [1, 3, 7, 14, 30]; // dias por caixa 0..4
export type SrsCard = { id: string; lesson: number; en: string; pt: string; box: number; due: string; reps: number };
export const norm = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
// Chunk "usado" se aparece inteiro ou se ≥60% das palavras significativas
// aparecem na transcrição (fala real nunca sai igual ao texto).
export function chunkUsed(chunk: string, transcript: string): boolean {
  const c = norm(chunk), t = ' ' + norm(transcript) + ' ';
  if (!c) return false;
  if (t.includes(' ' + c + ' ') || t.trim().includes(c)) return true;
  const words = c.split(' ').filter((w) => w.length > 2);
  if (!words.length) return false;
  const hit = words.filter((w) => t.includes(' ' + w + ' ')).length;
  return hit / words.length >= 0.6;
}
export function nextDue(box: number, from = new Date()): string {
  const d = new Date(from); d.setDate(d.getDate() + SRS_INTERVALS[Math.min(box, SRS_INTERVALS.length - 1)]);
  return d.toISOString().slice(0, 10);
}
export function loadSrs(): SrsCard[] {
  try { return JSON.parse(localStorage.getItem(SRS_KEY) || '[]'); } catch { return []; }
}
export function saveSrs(cards: SrsCard[]) { try { localStorage.setItem(SRS_KEY, JSON.stringify(cards)); } catch {} }
// Grava o resultado da missão: usados sobem de caixa, faltantes voltam à caixa 0.
export function recordMission(lesson: number, chunks: [string, string][], used: boolean[]): SrsCard[] {
  const cards = loadSrs();
  chunks.forEach(([en, pt], i) => {
    const id = `${lesson}:${norm(en)}`;
    const old = cards.find((c) => c.id === id);
    const box = used[i] ? Math.min((old?.box ?? 0) + (old ? 1 : 0), SRS_INTERVALS.length - 1) : 0;
    const card: SrsCard = { id, lesson, en, pt, box, due: nextDue(box), reps: (old?.reps ?? 0) + 1 };
    if (old) Object.assign(old, card); else cards.push(card);
  });
  saveSrs(cards); return cards;
}
export function gradeCard(id: string, knew: boolean): SrsCard[] {
  const cards = loadSrs(); const c = cards.find((x) => x.id === id);
  if (c) { c.box = knew ? Math.min(c.box + 1, SRS_INTERVALS.length - 1) : 0; c.due = nextDue(c.box); c.reps++; saveSrs(cards); }
  return cards;
}
export const dueCards = (cards: SrsCard[], today = new Date().toISOString().slice(0, 10)) =>
  cards.filter((c) => c.due <= today).sort((a, b) => a.due.localeCompare(b.due));
