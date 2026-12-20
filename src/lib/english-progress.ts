// English for Mechanics — tracking de progresso (19/dez/2026, pedido do
// Charles: "temos que colocar um sistema de tracking, daí o cara vai
// conseguir ver o progresso dele no inglês").
//
// Cada tentativa do drill ouve-e-repete fica guardada: melhor nota por
// chunk, lições concluídas (todos os chunks ≥80%), dias de prática
// (sequência/streak), tentativas e médias de pronúncia/fluência.
// Estado em localStorage, como a fila SRS — sem tabela nova/SQL;
// sincronização entre aparelhos fica para quando houver tabela própria.
import { loadSrs } from './english-srs';

export const PROGRESS_KEY = 'hangar-english-progress-v1';
export const CHUNK_DONE_PCT = 0.8; // mesmo limiar do combo do drill

export type LessonProgress = {
  best: number[]; // melhor % (0..1) por chunk, por índice
  seeded: number; // chunks já praticados antes do tracking (via SRS antigo)
  attempts: number;
  last: string; // AAAA-MM-DD da última prática
};
export type EnglishProgress = {
  lessons: Record<string, LessonProgress>;
  days: Record<string, number>; // AAAA-MM-DD -> tentativas nesse dia
  totals: { attempts: number; scored: number; pronSum: number; fluSum: number };
  srsDay: Record<string, string>; // "lição:chunk" -> último dia que mexeu na SRS
};

const empty = (): EnglishProgress => ({ lessons: {}, days: {}, totals: { attempts: 0, scored: 0, pronSum: 0, fluSum: 0 }, srsDay: {} });
export const todayKey = (d = new Date()) => d.toISOString().slice(0, 10);

export function loadProgress(): EnglishProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) return { ...empty(), ...JSON.parse(raw) };
  } catch {}
  // Primeira vez com tracking: aproveita o que já existe na fila SRS
  // (missões/drills antigos) para o progresso não começar do zero.
  const p = empty();
  try {
    for (const c of loadSrs()) {
      const lp = (p.lessons[String(c.lesson)] ??= { best: [], seeded: 0, attempts: 0, last: '' });
      if (c.box >= 1) lp.seeded++;
      lp.attempts += c.reps;
      p.totals.attempts += c.reps;
    }
    if (p.totals.attempts) saveProgress(p);
  } catch {}
  return p;
}
export function saveProgress(p: EnglishProgress) {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); } catch {}
}

// Grava uma tentativa do drill. Devolve o progresso atualizado e se
// esta tentativa pode mexer na fila SRS (só a primeira do dia por
// chunk — repetir 10x seguidas não infla a caixa de revisão).
export function recordAttempt(lesson: number, chunkIdx: number, pct: number, pronunciation: number, fluency: number): { progress: EnglishProgress; srsToday: boolean } {
  const p = loadProgress();
  const today = todayKey();
  const lp = (p.lessons[String(lesson)] ??= { best: [], seeded: 0, attempts: 0, last: '' });
  lp.best[chunkIdx] = Math.max(lp.best[chunkIdx] ?? 0, pct);
  lp.attempts++;
  lp.last = today;
  p.days[today] = (p.days[today] ?? 0) + 1;
  p.totals.attempts++;
  p.totals.scored++;
  p.totals.pronSum += pronunciation;
  p.totals.fluSum += fluency;
  const srsKey = `${lesson}:${chunkIdx}`;
  const srsToday = p.srsDay[srsKey] !== today;
  if (srsToday) p.srsDay[srsKey] = today;
  saveProgress(p);
  return { progress: p, srsToday };
}

// Chunks "feitos" numa lição: melhor nota ≥80% (ou já praticados no
// sistema antigo, via seeded). total = nº de chunks da lição.
export function chunksDone(lp: LessonProgress | undefined, total: number): number {
  if (!lp) return 0;
  const byBest = lp.best.filter((b) => (b ?? 0) >= CHUNK_DONE_PCT).length;
  return Math.min(total, Math.max(byBest, Math.min(lp.seeded, total)));
}
export const lessonComplete = (lp: LessonProgress | undefined, total: number) =>
  total > 0 && chunksDone(lp, total) >= total;

// Sequência de dias seguidos com prática (hoje ou ontem conta como viva).
export function streakDays(p: EnglishProgress, from = new Date()): number {
  let streak = 0;
  const d = new Date(from);
  if (!p.days[todayKey(d)]) d.setDate(d.getDate() - 1);
  while (p.days[todayKey(d)]) { streak++; d.setDate(d.getDate() - 1); }
  return streak;
}
