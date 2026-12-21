import Link from 'next/link';
import { ENGLISH_CONTEXTS, ENGLISH_INTERVIEW, ENGLISH_LESSONS, ENGLISH_LEVELS, ENGLISH_RECAPS } from '@/lib/english-course';
import { hasEnglishAccess } from '@/lib/englishAccess';
import EnglishBuy from '@/components/english/EnglishBuy';
import ReviewQueue from '@/components/english/ReviewQueue';
import EnglishProgress from '@/components/english/EnglishProgress';
import EnglishLessonMap from '@/components/english/EnglishLessonMap';
import EnglishHomeTabs from '@/components/english/EnglishHomeTabs';
import MethodNotes from '@/components/english/MethodNotes';
export const metadata = { title: 'English for Mechanics — inglês para falantes de português | Hangar 101' };

// SEPARADORES REAIS (dono, 21/dez/2026 — "o site todo"): a home do
// curso era uma folha corrida (método, progresso, revisão, mapa,
// recaps, contextos, entrevista empilhados). As secções compõem-se
// aqui, verbatim, e o EnglishHomeTabs mostra UMA de cada vez:
// Visão geral (método + entrevista) · Lições (mapa) · Progresso
// (progresso + recaps) · Revisão (fila SRS) · Contextos (cenas).
// O hero fica acima dos separadores (identidade + acesso + compra).
export default async function EnglishCoursePage() {
  const englishAccess = await hasEnglishAccess();

  const overview = (
    <>
      <MethodNotes />
      <section className="rounded-[24px] border-2 border-[#f59e0b] bg-[#fef3c7] px-5 py-6 md:px-8">
        <h2 className="font-display text-xl font-extrabold text-[#0b1e3a]">Módulo de entrevista</h2>
        <p className="mt-1 text-slate-700">5 lições para praticar entrevista sem frase de livro: Tell me about yourself · Your experience · Why do you want this job? · A difficult situation · Questions for them.</p>
        <Link href="/app/english/interview" className="mt-3 inline-block rounded-full bg-amber-500 px-5 py-2 font-bold text-[#0b1e3a] hover:bg-amber-400">Abrir módulo de entrevista</Link>
      </section>
    </>
  );

  const lessons = (
    <EnglishLessonMap
      levels={ENGLISH_LEVELS}
      lessons={ENGLISH_LESSONS.map((l) => ({ n: l.n, title: l.title, level: l.level, chunks: l.chunks.length }))}
    />
  );

  const progress = (
    <>
      <EnglishProgress
        lessons={[...ENGLISH_LESSONS, ...ENGLISH_INTERVIEW].map((l) => ({ n: l.n, level: l.level, chunks: l.chunks.length }))}
        levels={ENGLISH_LEVELS}
      />
      <section className="rounded-[24px] bg-[#0b1e3a] text-white px-5 py-7 md:px-8">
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
    </>
  );

  const review = <ReviewQueue />;

  const contexts = (
    <section className="rounded-[24px] border border-[#d7dee8] bg-white px-5 py-6 md:px-8 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
      <h2 className="font-display text-xl font-extrabold text-[#0b1e3a]">Contextos do hangar</h2>
      <p className="mt-1 text-slate-600">Cenas curtas para repetir em voz alta: rampa, pausa, kickoff, handover, inspeção, walkaround, despedida e ligação para outra base / MCC.</p>
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        {ENGLISH_CONTEXTS.map((c) => (
          <article key={c.id} className="rounded-[20px] border border-[#d7dee8] bg-white p-4 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <h3 className="font-extrabold text-[#0b1e3a]">{c.title}</h3>
            <p className="text-sm text-slate-500">{c.where}</p>
            <div className="mt-3 space-y-2">{c.dialogue.map((d) => <p key={d.en} className="text-sm"><b>{d.who}:</b> {d.en}<span className="block text-slate-500">{d.pt}</span></p>)}</div>
            <div className="mt-3 flex flex-wrap gap-2">{c.chunks.map(([en]) => <span key={en} className="rounded-full bg-[#fef3c7] border border-amber-300 px-3 py-1 text-xs font-bold text-[#0b1e3a]">{en}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );

  return (
    <div className="page-shell space-y-6">
      <Link
        href="/app/skills"
        className="inline-block text-sm font-semibold text-[#0b1e3a] underline decoration-amber-500/60 underline-offset-4"
      >
        ← Prateleira de Habilidades
      </Link>
      <header className="rounded-[24px] bg-[#0b1e3a] text-white px-5 py-8 md:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">Shelf 07 · English for Mechanics · para falantes de português</p>
        <h1 className="mt-3 font-display text-3xl font-black tracking-tight md:text-4xl">Inglês para falantes de português, da vida real do hangar.</h1>
        <p className="mt-3 text-slate-200 max-w-2xl">100 lições em 5 níveis, 15 minutos por dia: diálogo do hangar, áudio, chunks, shadowing, exercícios, missão real e drill ouve-e-repete com progresso salvo e revisão espaçada. Você fala desde a primeira lição. <b>O curso abre com o passe do English</b> — as 100 lições estão completas e no ar, subindo de nível aos poucos do primeiro dia ao lead.</p>
        <p className="mt-2 text-sm text-slate-300">Meta: do A1 ao B2, com caminho aberto para o C1 — sem garantia, o nível vem da prática diária.</p>
        <p className="mt-2 text-sm text-slate-300">Módulo de entrevista dentro do curso: tell me about yourself até questions for them.</p>
        <p className="mt-2 text-sm text-slate-200">{englishAccess ? 'Curso completo desbloqueado na sua conta.' : 'Curso completo (100 lições, Nível 0 e entrevista incluídos): bundle Licença M + Inglês C$14,90/mês ou só inglês C$39,90/12 meses.'}</p>
        {englishAccess ? null : <EnglishBuy />}
      </header>
      <EnglishHomeTabs overview={overview} lessons={lessons} progress={progress} review={review} contexts={contexts} />
    </div>
  );
}
