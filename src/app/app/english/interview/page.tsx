import Link from 'next/link';
import { ENGLISH_INTERVIEW, ENGLISH_RECAPS } from '@/lib/english-course';
import LessonBlock from '@/components/english/LessonBlock';
export const metadata = { title: 'Módulo de entrevista — English for Mechanics | Hangar 101' };
export default function InterviewPage() {
  return (
    <div className="page-shell space-y-6">
      <Link href="/app/english" className="text-sm font-semibold text-orange-600">← English for Mechanics</Link>
      <header className="rounded-[30px] bg-[#0c1f3f] text-white px-5 py-8 md:px-10">
        <h1 className="text-3xl font-extrabold">Módulo de entrevista</h1>
        <p className="mt-2 text-slate-200">Cinco lições, frases verdadeiras, sem frase de livro. Adapte cada resposta aos seus fatos reais — nunca invente licença nem experiência.</p>
      </header>
      {ENGLISH_INTERVIEW.map((l) => <LessonBlock key={l.n} l={l} badge="Módulo de entrevista" />)}
      <section className="rounded-[30px] bg-[#0c1f3f] text-white px-5 py-7 md:px-8">
        <h2 className="text-2xl font-extrabold">Fim do módulo — o que você já sabe dizer</h2>
        <p className="mt-1 text-slate-300">Sem aula de gramática: só frase que sai da boca. Diga todas em voz alta, sem olhar a tradução.</p>
        <ul className="mt-4 space-y-2">{ENGLISH_RECAPS.interview.map((c) => <li key={c} className="rounded-xl bg-white/10 px-4 py-2.5 font-semibold">{c}</li>)}</ul>
      </section>
    </div>
  );
}
