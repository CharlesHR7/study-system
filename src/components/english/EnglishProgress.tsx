'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { chunksDone, lessonComplete, loadProgress, streakDays, todayKey, type EnglishProgress } from '@/lib/english-progress';
import { dueCards, loadSrs } from '@/lib/english-srs';

// "Meu progresso" — o tracking que o aluno vê (Charles, 19/dez/2026):
// lições concluídas, barra do curso e de cada nível, sequência de
// dias, chunks na revisão e médias do drill. Tudo do aparelho
// (localStorage), alimentado por cada tentativa do ouve-e-repete.
export type ProgressLesson = { n: number; level: number; chunks: number };
export default function EnglishProgress({ lessons, levels }: {
  lessons: ProgressLesson[];
  levels: { level: number; name: string; cefr: string; from: number; to: number }[];
}) {
  const [p, setP] = useState<EnglishProgress | null>(null);
  const [srs, setSrs] = useState({ total: 0, due: 0, mastered: 0 });
  useEffect(() => {
    setP(loadProgress());
    const cards = loadSrs();
    setSrs({ total: cards.length, due: dueCards(cards).length, mastered: cards.filter((c) => c.box >= 3).length });
  }, []);
  if (!p) return null;

  const course = lessons.filter((l) => l.n <= 100);
  const interview = lessons.filter((l) => l.n > 100);
  const doneOf = (list: ProgressLesson[]) => list.filter((l) => lessonComplete(p.lessons[String(l.n)], l.chunks)).length;
  const doneCourse = doneOf(course);
  const pctCourse = Math.round((doneCourse / Math.max(1, course.length)) * 100);
  const chunksTotal = course.reduce((a, l) => a + chunksDone(p.lessons[String(l.n)], l.chunks), 0);
  const chunksAll = course.reduce((a, l) => a + l.chunks, 0);
  const next = course.find((l) => !lessonComplete(p.lessons[String(l.n)], l.chunks));
  const streak = streakDays(p);
  const avgPron = p.totals.scored ? Math.round(p.totals.pronSum / p.totals.scored) : 0;
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const key = todayKey(d);
    return { key, label: 'DSTQQSS'[d.getDay()], count: p.days[key] ?? 0, today: i === 6 };
  });

  return (
    <section className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)] md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="font-display text-xl font-extrabold text-[#0b1e3a]">📈 Meu progresso</h2>
        <p className="text-sm font-semibold text-slate-500">
          {streak > 0 ? `🔥 ${streak} dia${streak > 1 ? 's' : ''} seguidos` : 'Sem sequência ainda — hoje conta.'}
          {' · '}{p.totals.attempts} tentativa{p.totals.attempts === 1 ? '' : 's'} falada{p.totals.attempts === 1 ? '' : 's'}
        </p>
      </div>

      <div className="mt-4">
        <div className="flex justify-between text-sm font-bold text-slate-700">
          <span>{doneCourse} de {course.length} lições concluídas</span><span>{pctCourse}% do curso</span>
        </div>
        <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#e7e2d4]">
          <div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: `${pctCourse}%` }} />
        </div>
        <p className="mt-1 text-sm text-slate-500">Lição concluída = todos os chunks ditos com 80% ou mais no drill. Entrevista: {doneOf(interview)}/{interview.length}.</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
        <div className="rounded-[20px] bg-slate-50 px-2 py-3"><p className="font-display text-2xl font-extrabold text-[#0b1e3a]">{chunksTotal}<span className="text-sm text-slate-400">/{chunksAll}</span></p><p className="text-xs text-slate-500">Chunks feitos</p></div>
        <div className="rounded-[20px] bg-slate-50 px-2 py-3"><p className="font-display text-2xl font-extrabold text-[#0b1e3a]">{srs.mastered}</p><p className="text-xs text-slate-500">Chunks dominados (revisão longa)</p></div>
        <div className="rounded-[20px] bg-slate-50 px-2 py-3"><p className="font-display text-2xl font-extrabold text-[#0b1e3a]">{srs.due}</p><p className="text-xs text-slate-500">Para revisar hoje</p></div>
        <div className="rounded-[20px] bg-slate-50 px-2 py-3"><p className="font-display text-2xl font-extrabold text-[#0b1e3a]">{avgPron || '—'}</p><p className="text-xs text-slate-500">Pronúncia média do drill</p></div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-5">
        {levels.map((lv) => {
          const list = course.filter((l) => l.level === lv.level);
          const done = doneOf(list);
          return (
            <div key={lv.level} className="rounded-[20px] border border-[#d7dee8] px-3 py-2.5">
              <p className="text-sm font-extrabold text-[#0b1e3a]">Nível {lv.level} <span className="font-semibold text-slate-400">{lv.cefr}</span></p>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#e7e2d4]">
                <div className="h-full rounded-full bg-amber-500" style={{ width: `${list.length ? (done / list.length) * 100 : 0}%` }} />
              </div>
              <p className="mt-1 text-xs text-slate-500">{done}/{list.length} lições · {lv.name}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-end gap-1.5" aria-label="Prática dos últimos 7 dias">
          {last7.map((d) => (
            <div key={d.key} className="flex w-7 flex-col items-center gap-1">
              <div className={`w-full rounded-t-md ${d.count ? 'bg-amber-500' : 'bg-slate-200'}`} style={{ height: `${8 + Math.min(32, d.count * 4)}px` }} title={`${d.key}: ${d.count} tentativas`} />
              <span className={`text-[10px] font-bold ${d.today ? 'text-[#0b1e3a]' : 'text-slate-400'}`}>{d.label}</span>
            </div>
          ))}
          <span className="ml-1 pb-4 text-xs text-slate-500">últimos 7 dias</span>
        </div>
        {next
          ? <Link href={`/app/english/${next.n}`} className="rounded-full bg-[#0b1e3a] px-6 py-3 font-bold text-white">
              {p.totals.attempts ? `Continuar: Lição ${next.n} →` : 'Começar: Lição 1 →'}
            </Link>
          : <p className="font-extrabold text-green-700">🏆 Curso completo. Agora é revisão e vida real.</p>}
      </div>
      {!p.totals.attempts && (
        <p className="mt-3 rounded-xl bg-[#fef3c7] px-4 py-3 text-sm text-slate-700">
          O tracking começa na primeira tentativa do drill <b>ouve-e-repete</b> no fim de cada lição: cada chunk dito fica salvo aqui — lições feitas, sequência de dias e revisão espaçada.
        </p>
      )}
    </section>
  );
}

