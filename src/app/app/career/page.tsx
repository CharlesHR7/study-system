import Link from 'next/link';
import { ArrowRight, BookOpen, Compass, Headset, NotebookPen } from 'lucide-react';

export const metadata = { title: 'Carreira & Ferramentas Profissionais | Hangar 101' };

// Career & Professional Tools (mock §11 do padrão aprovado,
// 20/dez/2026): ferramentas, NÃO cursos — não se "estudam":
// abrem-se, usam-se e ficam guardadas. Por isso o cartão é de
// ferramenta (tracejado âmbar), distinto do cartão de curso das
// outras prateleiras. Preços dos registros da casa (Logbook no
// registro de famílias; consultoria nas regras comerciais).

const TOOLS = [
  {
    icon: NotebookPen,
    title: 'Logbook',
    kind: 'Ferramenta · Registro',
    body: 'O seu registro de experiência, tarefa a tarefa — o que a autoridade quer ver quando você pede a licença ou a assinatura.',
    meta: ['Incluído em todo o passe', 'Avulso C$48,20 / ano', 'Fica seu para sempre, mesmo cancelando'],
    href: '/app/logbook',
    cta: 'Abrir o Logbook',
  },
  {
    icon: Headset,
    title: 'Consultoria AME',
    kind: 'Serviço · 1 hora',
    body: 'Uma hora, com os olhos nos seus documentos: o processo da sua licença AME, passo a passo, sem rodeios.',
    meta: ['C$100 / hora · paga antes', 'Sem garantias de resultado', 'Não é aconselhamento de imigração'],
    href: '/catalog',
    cta: 'Ver a consultoria',
  },
  {
    icon: Compass,
    title: 'Guias Become an AME',
    kind: 'Leitura · Grátis',
    body: 'O mapa da profissão nos sistemas e países da casa — antes de gastar um dólar, você sabe o caminho inteiro.',
    meta: ['Canadá · Brasil · A&P (FAA) · EASA · MMA', 'Leitura pública, sem conta'],
    href: '/become-ame',
    cta: 'Ler os guias',
  },
];

export default function CareerToolsPage() {
  return (
    <div className="page-shell space-y-6">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          Shelf 04 — Carreira &amp; Ferramentas
        </div>
        <h1 className="mt-1.5 font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
          A sua bancada profissional
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">
          Ferramentas não se estudam: você abre, usa e guarda. Por isso esta prateleira tem
          cartão de ferramenta, não de curso.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <div
            key={tool.title}
            className="flex flex-col rounded-[20px] border-2 border-dashed border-[#f59e0b] bg-[#fffdf7] p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#0b1e3a] text-amber-400">
                <tool.icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-[18px] font-extrabold leading-tight text-[#0b1e3a]">
                  {tool.title}
                </h2>
                <div className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#b45309]">
                  {tool.kind}
                </div>
              </div>
            </div>
            <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-slate-600">{tool.body}</p>
            <div className="mt-3 space-y-1 font-mono text-[11.5px] font-semibold uppercase tracking-[0.04em] text-slate-500">
              {tool.meta.map((m) => (
                <div key={m}>{m}</div>
              ))}
            </div>
            <Link
              href={tool.href}
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-[#0b1e3a]"
            >
              {tool.cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>

      {/* Biblioteca de referência — a faixa larga da prateleira */}
      <div className="flex flex-wrap items-center gap-4 rounded-[20px] bg-[#0b1e3a] px-5 py-5 text-white md:px-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-white/10 text-amber-400">
          <BookOpen className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="font-display text-[17px] font-extrabold">Biblioteca de referência</div>
          <p className="mt-0.5 max-w-2xl text-[13.5px] leading-relaxed text-slate-300">
            Os handbooks oficiais por trás das folhas — General, Airframe e Powerplant da FAA e
            o guia Part-66 — para você conferir tudo na fonte.
          </p>
        </div>
        <Link
          href="/app/library"
          className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-[#0b1e3a]"
        >
          Abrir a Biblioteca <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
