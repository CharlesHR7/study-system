import type { EnglishLesson } from '@/lib/english-course';
import RepeatDrill from './RepeatDrill';
export default function LessonBlock({ l, badge }: { l: EnglishLesson; badge: string }) {
  return (
    <section className="rounded-[24px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)] overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={l.img} alt={l.title} className="w-full aspect-[16/7] object-cover" />
      <div className="px-5 py-6 md:px-8 md:py-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Lição {l.n} · {badge} · 15 minutos</p>
        <h2 className="mt-2 font-display text-2xl font-black tracking-tight text-[#0b1e3a] md:text-3xl">{l.title}</h2>
        <p className="mt-2 text-slate-600">Hoje você sai capaz de: {l.outcome}</p>
        <h3 className="mt-7 font-bold text-[#0b1e3a]">1 · O diálogo — ouça primeiro, depois leia junto</h3>
        <audio controls preload="metadata" src={l.audio} className="mt-3 w-full" />
        <div className="mt-4 space-y-2">
          {l.dialogue.map((d, i) => (
            <div key={i} className="grid md:grid-cols-2 gap-1 md:gap-4 rounded-xl bg-slate-50 px-4 py-2.5">
              <p className="text-slate-800"><b className="text-[#0b1e3a]">{d.who}:</b> {d.en}</p>
              <p className="text-slate-500 text-sm md:text-base">{d.pt}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-7 font-bold text-[#0b1e3a]">2 · Notas rápidas</h3>
        <ul className="mt-2 space-y-1.5 text-slate-700 list-disc pl-5">{l.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
        <h3 className="mt-7 font-bold text-[#0b1e3a]">3 · Os 5 chunks — frases prontas, de cor</h3>
        <div className="mt-3 grid sm:grid-cols-2 gap-2">
          {l.chunks.map(([en, pt], i) => (
            <div key={i} className="rounded-xl border border-amber-300 bg-[#fef3c7] px-4 py-3">
              <p className="font-bold text-[#0b1e3a]">{en}</p><p className="text-sm text-slate-600">{pt}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-7 font-bold text-[#0b1e3a]">4 · Shadowing — repita por cima</h3>
        <p className="mt-2 text-slate-700">Ouça uma vez sem falar. Repita as falas do Rafael <b>junto</b> com o áudio, em voz alta. Inverta os papéis. Feche o texto e diga os 5 chunks de memória. Travou? Volta ao passo 1 — repetir é o método.</p>
        <h3 className="mt-7 font-bold text-[#0b1e3a]">5 · Exercícios — em voz alta, gabarito só depois</h3>
        <ol className="mt-2 space-y-1.5 text-slate-700 list-decimal pl-5">{l.exercises.map((e, i) => <li key={i}>{e}</li>)}</ol>
        <details className="mt-3 rounded-xl bg-slate-50 px-4 py-3">
          <summary className="cursor-pointer font-semibold text-[#0b1e3a]">Gabarito (só depois de tentar)</summary>
          <p className="mt-2 text-slate-700">{l.answers}</p>
        </details>
        <h3 className="mt-7 font-bold text-[#0b1e3a]">6 · Missão no hangar</h3>
        <p className="mt-2 rounded-xl bg-[#0b1e3a] text-white px-4 py-3">{l.mission}</p>
        <h3 className="mt-7 font-bold text-[#0b1e3a]">7 · Fale em voz alta — ouça e repita</h3>
        <p className="mt-2 text-slate-700">Um chunk de cada vez: ouça, toque no microfone verde e repita. Feedback palavra a palavra, e cada tentativa fica salva no seu progresso.</p>
        <RepeatDrill lesson={l.n} chunks={l.chunks} nextHref={l.n < 100 ? `/app/english/${l.n + 1}` : undefined} />
      </div>
    </section>
  );
}
