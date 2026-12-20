import Link from 'next/link';
import { ENGLISH_CONTEXTS, ENGLISH_LESSONS, ENGLISH_LEVELS, ENGLISH_MAP, ENGLISH_RECAPS } from '@/lib/english-course';
import { hasEnglishAccess } from '@/lib/englishAccess';
import EnglishBuy from '@/components/english/EnglishBuy';
import ReviewQueue from '@/components/english/ReviewQueue';
export const metadata = { title: 'English for Mechanics — curso completo | Hangar 101' };
export default async function EnglishCoursePage() {
  const englishAccess = await hasEnglishAccess();
  const done = new Set(ENGLISH_LESSONS.map((l) => l.n));
  return (
    <div className="page-shell space-y-6">
      <header className="rounded-[30px] bg-[#0c1f3f] text-white px-5 py-8 md:px-10">
        <p className="text-xs font-bold tracking-[0.2em] text-orange-400 uppercase">Shelf 07 · English for Mechanics</p>
        <h1 className="mt-3 text-3xl md:text-4xl font-extrabold">Inglês da vida real, dentro da aviação.</h1>
        <p className="mt-3 text-slate-200 max-w-2xl">100 lições em 5 níveis, 15 minutos por dia: diálogo do hangar, áudio, chunks, shadowing, exercícios, missão real e missão de voz com revisão espaçada. Você fala desde a primeira lição. <b>Nível 0 grátis para contas registadas</b> — as 100 lições estão completas e no ar, subindo de nível aos poucos do primeiro dia ao lead.</p>
        <p className="mt-2 text-sm text-slate-300">Meta: do A1 ao B2, com caminho aberto para o C1 — sem garantia, o nível vem da prática diária.</p>
        <p className="mt-2 text-sm text-slate-300">Módulo de entrevista dentro do curso: tell me about yourself até questions for them.</p>
        <p className="mt-2 text-sm text-slate-200">{englishAccess ? 'Níveis 1–4 desbloqueados na tua conta.' : 'Níveis 1–4 (lições 21–100): bundle Licença M + Inglês C$14,90/mês ou só inglês C$39,90/12 meses.'}</p>
        {englishAccess ? null : <EnglishBuy />}
      </header>
      <ReviewQueue />
      {ENGLISH_LEVELS.map((lv) => (
        <section key={lv.level} className="rounded-[30px] border border-[#d7dee8] bg-white px-5 py-6 md:px-8 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#0c1f3f]">Nível {lv.level} · {lv.name} <span className="text-orange-600 text-sm">{lv.cefr} · Lições {lv.from}–{lv.to}</span></h2>
          <p className="mt-1 text-slate-600">{lv.goal}</p>
          <div className="mt-4 grid sm:grid-cols-2 gap-2">
            {ENGLISH_MAP.filter((m) => m.level === lv.level).map((m) => done.has(m.n) ? (
              <Link key={m.n} href={`/app/english/${m.n}`} className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 hover:bg-orange-100">
                <b className="text-[#0c1f3f]">{m.n}. {ENGLISH_LESSONS.find((l) => l.n === m.n)?.title}</b>
                <span className="block text-sm text-slate-600">No ar · áudio + exercícios + missão</span>
              </Link>
            ) : (
              <div key={m.n} className="rounded-xl border border-dashed border-slate-300 px-4 py-3 text-slate-500">
                <b>{m.n}. {m.title}</b><span className="block text-sm">{m.focus} · em produção{lv.level>0 && !englishAccess ? ' · níveis 1–4 no bundle/standalone' : ''}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
      <section className="rounded-[30px] bg-[#0c1f3f] text-white px-5 py-7 md:px-8">
        <h2 className="text-2xl font-extrabold">Fim do módulo — o que você já sabe dizer</h2>
        <p className="mt-1 text-slate-300">Depois das 20 lições do Nível 0, sem aula chata de gramática: só frase pronta que sai da boca no hangar. Diga todas em voz alta.</p>
        <div className="mt-4 grid sm:grid-cols-2 gap-2">{ENGLISH_RECAPS['0'].map((c) => <p key={c} className="rounded-xl bg-white/10 px-4 py-2.5 font-semibold">{c}</p>)}</div>
        {[1,2,3,4].map((lv) => (
          <div key={lv}>
            <h3 className="mt-6 text-lg font-extrabold">Nível {lv} — o que você já sabe dizer</h3>
            <div className="mt-4 grid sm:grid-cols-2 gap-2">{(ENGLISH_RECAPS[String(lv)] ?? []).map((c) => <p key={c} className="rounded-xl bg-white/10 px-4 py-2.5 font-semibold">{c}</p>)}</div>
          </div>
        ))}
      </section>
      <section className="rounded-[30px] border border-[#d7dee8] bg-white px-5 py-6 md:px-8 shadow-sm">
        <h2 className="text-xl font-extrabold text-[#0c1f3f]">Contextos do hangar</h2>
        <p className="mt-1 text-slate-600">Cenas curtas para repetir em voz alta: rampa, pausa, kickoff, handover, inspeção, walkaround, despedida e ligação para outra base / MCC.</p>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {ENGLISH_CONTEXTS.map((c) => (
            <article key={c.id} className="rounded-2xl border border-slate-200 p-4">
              <h3 className="font-extrabold text-[#0c1f3f]">{c.title}</h3>
              <p className="text-sm text-slate-500">{c.where}</p>
              <div className="mt-3 space-y-2">{c.dialogue.map((d) => <p key={d.en} className="text-sm"><b>{d.who}:</b> {d.en}<span className="block text-slate-500">{d.pt}</span></p>)}</div>
              <div className="mt-3 flex flex-wrap gap-2">{c.chunks.map(([en]) => <span key={en} className="rounded-full bg-orange-50 border border-orange-200 px-3 py-1 text-xs font-bold text-[#0c1f3f]">{en}</span>)}</div>
            </article>
          ))}
        </div>
      </section>
      <section className="rounded-[30px] bg-orange-50 border border-orange-200 px-5 py-6 md:px-8">
        <h2 className="text-xl font-extrabold text-[#0c1f3f]">Módulo de entrevista</h2>
        <p className="mt-1 text-slate-700">5 lições para praticar entrevista sem frase de livro: Tell me about yourself · Your experience · Why do you want this job? · A difficult situation · Questions for them.</p>
        <Link href="/app/english/interview" className="mt-3 inline-block rounded-full bg-orange-500 px-5 py-2 font-bold text-white">Abrir módulo de entrevista</Link>
      </section>
    </div>
  );
}
