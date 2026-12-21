'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { chunksDone, lessonComplete, loadProgress, type EnglishProgress } from '@/lib/english-progress';

// Mapa do curso com o tracking visível em cada lição: ✓ concluída,
// n/5 chunks em andamento, nada se ainda não começou.
export type MapLesson = { n: number; title: string; level: number; chunks: number };
export default function EnglishLessonMap({ levels, lessons }: {
  levels: { level: number; name: string; cefr: string; goal: string; from: number; to: number }[];
  lessons: MapLesson[];
}) {
  const [p, setP] = useState<EnglishProgress | null>(null);
  useEffect(() => { setP(loadProgress()); }, []);
  return (
    <>
      {levels.map((lv) => {
        const list = lessons.filter((l) => l.level === lv.level);
        const doneCount = p ? list.filter((l) => lessonComplete(p.lessons[String(l.n)], l.chunks)).length : 0;
        return (
          <section key={lv.level} className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-6 md:px-8 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Nível {lv.level} · {lv.cefr} · Lições {lv.from}–{lv.to}</p>
            <h2 className="mt-1 font-display text-xl font-extrabold text-[#0b1e3a]">
              {lv.name}
              {doneCount > 0 && <span className="ml-2 rounded-full bg-green-100 px-2.5 py-0.5 text-sm font-bold text-green-800">{doneCount}/{list.length} feitas</span>}
            </h2>
            <p className="mt-1 text-slate-600">{lv.goal}</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-2">
              {list.map((m) => {
                const lp = p?.lessons[String(m.n)];
                const done = lessonComplete(lp, m.chunks);
                const partial = chunksDone(lp, m.chunks);
                return (
                  <Link key={m.n} href={`/app/english/${m.n}`}
                    className={`rounded-[14px] border px-4 py-3 ${done ? 'border-green-300 bg-green-50 hover:bg-green-100' : 'border-amber-300 bg-[#fef3c7] hover:bg-amber-100'}`}>
                    <b className="text-[#0b1e3a]">{done ? '✓ ' : ''}{m.n}. {m.title}</b>
                    <span className="block text-sm text-slate-600">
                      {done ? 'Concluída — rever quando quiser'
                        : partial > 0 ? `Em andamento · ${partial}/${m.chunks} chunks feitos`
                        : 'Áudio + exercícios + drill falado'}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}
