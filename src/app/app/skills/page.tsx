import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { ENGLISH_LESSONS, ENGLISH_LEVELS } from '@/lib/english-course';
import { SHEETS as MATH_SHEETS } from '@/lib/math/sheets.mjs';
import { SHEETS as METROLOGY_SHEETS } from '@/lib/metrology/sheets.mjs';
import { SKILL_ART } from '@/lib/cardArt';

export const metadata = { title: 'Habilidades — English · Math · Metrology | Hangar 101' };

// Prateleira de Habilidades (mock §8 do padrão aprovado,
// 20/dez/2026): aqui não há handbook — há NÍVEIS. Os três cursos
// de habilidade no mesmo cartão de prateleira (topo navy, chips de
// nível, preço avulso), com a faixa honesta avulso vs. bundle — a
// Metrology é add-on e fica fora dos bundles mensais, dito na
// prateleira, sem letra pequena. Contagens computadas dos
// registros dos cursos; o progresso por nível vive dentro de cada
// curso (mapa de lições/folhas), não é duplicado aqui.

type SkillCard = {
  code: string;
  /** Arte do cartão (public/card-art, gerada em casa — lib/cardArt). */
  art: string;
  shelf: string;
  title: string;
  sub: string;
  meta: string[];
  chips: string[];
  body: string;
  href: string;
  cta: string;
  addonNote?: string;
};

export default function SkillsShelfPage() {
  const mathLevels = new Set(MATH_SHEETS.map((s) => s.level)).size;
  const metrologyLevels = new Set(METROLOGY_SHEETS.map((s) => s.level)).size;

  const cards: SkillCard[] = [
    {
      code: 'EN',
      art: SKILL_ART.EN,
      shelf: 'Shelf 07',
      title: 'English for Mechanics',
      sub: 'Para falantes de português · do A1 ao B2',
      meta: [`${ENGLISH_LEVELS.length} níveis + entrevista`, `${ENGLISH_LESSONS.length} lições`],
      chips: [...ENGLISH_LEVELS.map((l) => `N${l.level}`), 'Entrevista'],
      body: 'O inglês da bancada e da entrevista de emprego: áudio, chunks e voice drill, com revisão espaçada. Você fala desde a primeira lição; o módulo de entrevista prepara a conversa com o empregador.',
      href: '/app/english',
      cta: 'Abrir o curso',
    },
    {
      code: 'MATH',
      art: SKILL_ART.MATH,
      shelf: 'Shelf 08',
      title: 'Math for Mechanics',
      sub: 'A matemática do dia a dia, como quem ensina uma criança',
      meta: [`${mathLevels} níveis`, `${MATH_SHEETS.length} folhas`],
      chips: Array.from({ length: mathLevels }, (_, i) => `N${i}`),
      body: 'Folhas em passos pequenos, um padrão de cada vez: razões, proporções, porcentagens, conversões — a conta que a bancada e a prova pedem. Domínio: 6 de 7 sozinho, em 2 dias diferentes.',
      href: '/app/math',
      cta: 'Abrir o curso',
    },
    {
      code: 'MET',
      art: SKILL_ART.MET,
      shelf: 'Shelf 09',
      title: 'Metrology for Mechanics',
      sub: 'Medir bem, decidir bem',
      meta: [`${metrologyLevels} níveis`, `${METROLOGY_SHEETS.length} folhas`, 'Brief de ferramenta'],
      chips: Array.from({ length: metrologyLevels }, (_, i) => `N${i}`),
      body: 'Cada folha abre com o brief da ferramenta — paquímetro, micrômetro, relógio comparador — antes dos exercícios. Precisão você lê, não adivinha.',
      href: '/app/metrology',
      cta: 'Abrir o curso',
      addonNote: 'Add-on · fora dos bundles mensais',
    },
  ];

  return (
    <div className="page-shell space-y-6">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">
          Shelf 07 · 08 · 09 — Habilidades
        </div>
        <h1 className="mt-1.5 font-display text-3xl font-black tracking-tight text-[#0b1e3a] md:text-4xl">
          Três cursos, um degrau de cada vez
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">
          Cada curso avança por <b className="text-[#0b1e3a]">níveis</b> — você domina um nível e
          abre o próximo. Método Hangar: passos pequenos, a mãozinha vai sumindo, aprender
          sozinho. A amostra da casa é a demo pública; cada curso abre com o seu passe.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.code}
            className="flex flex-col overflow-hidden rounded-[20px] border border-[#d7dee8] bg-white shadow-[0_8px_28px_rgba(13,33,63,0.05)]"
          >
            {/* Arte do cartão (frente da arte dos cartões, 21/dez/2026):
                uma imagem forte por curso, gerada em casa, sem texto. */}
            <div className="relative h-32 shrink-0 overflow-hidden bg-[#0b1e3a]">
              <Image src={card.art} alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0b1e3a]/60 to-transparent" aria-hidden />
            </div>
            <div className="bg-[#0b1e3a] px-5 py-4 text-white">
              <div className="font-mono text-[11.5px] font-semibold tracking-[0.08em] text-amber-400">
                {card.code} · {card.shelf}
              </div>
              <h2 className="mt-1 font-display text-[21px] font-black leading-tight">
                {card.title}
              </h2>
              <p className="mt-1 text-[13px] text-slate-300">{card.sub}</p>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] font-extrabold uppercase tracking-[0.08em] text-slate-500">
                {card.meta.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {card.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#d7dee8] bg-[#f7f8fa] px-2.5 py-1 text-[11.5px] font-bold text-[#0b1e3a]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-slate-600">{card.body}</p>
              <div className="mt-4 font-mono text-xl font-bold text-[#0b1e3a]">
                C$39,90{' '}
                <small className="font-sans text-[13px] font-medium text-slate-500">
                  / 12 meses, avulso
                </small>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b1e3a] px-5 py-2.5 text-sm font-bold text-white"
                >
                  {card.cta} <ArrowRight className="h-4 w-4" />
                </Link>
                {card.addonNote ? (
                  <span className="rounded-full bg-[#fef3c7] px-2.5 py-1 text-[11px] font-bold text-[#92400e]">
                    {card.addonNote}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Avulso vs. bundle — a conta honesta da prateleira */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[20px] border border-[#d7dee8] bg-white p-5">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
            Avulso — um curso de cada vez
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
            Cada curso sozinho, 12 meses de acesso, sem mensalidade. É a porta de quem só
            precisa de uma habilidade agora.
          </p>
          <div className="mt-3 font-mono text-2xl font-bold text-[#0b1e3a]">
            C$39,90 <small className="font-sans text-sm font-medium text-slate-500">cada · 12 meses</small>
          </div>
        </div>
        <div className="rounded-[20px] bg-[#0b1e3a] p-5 text-white">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-400">
            Em bundle — com a sua licença
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-slate-300">
            Licença + English <b className="text-white">C$14,90/mês</b> · Licença + Math{' '}
            <b className="text-white">C$14,90/mês</b> · Licença + English + Math{' '}
            <b className="text-white">C$16,90/mês</b>. A Metrology fica sempre avulsa — está
            dito aqui, sem letra pequena.
          </p>
          <div className="mt-3 font-mono text-2xl font-bold">
            desde C$14,90{' '}
            <small className="font-sans text-sm font-medium text-slate-300">
              / mês, com passe de licença
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}
