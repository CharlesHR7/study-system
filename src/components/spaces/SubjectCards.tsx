'use client';

import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import type { MasteryBand } from '@/lib/masteryBand';
import MasteryBandChip from '@/components/spaces/MasteryBandChip';
import { ProgressBar } from '@/components/student-home/SpaceBits';
import { CardArtBand } from '@/components/student-home/HouseBits';

// src/components/spaces/SubjectCards.tsx
//
// MATÉRIAS EM CARTÕES VISUAIS (hierarquia do dono, 21/dez/2026:
// CASA → LICENÇA → MATÉRIA → MÓDULOS). O separador Matérias das
// páginas de licença deixa a lista corrida de linhas e passa a uma
// grelha de cartões — um por matéria, com os MESMOS dados reais da
// lista antiga (total do baralho servido, vistas/dominado separados,
// chip do último exame qualificante) e UM controlo por destino (o
// botão Abrir matéria). Desde 21/dez/2026 (09:16) o cartão também
// carrega a faixa de prontidão da matéria (lib/masteryBand) e a
// data desse último exame — as mesmas informações da página da
// matéria, sem sair do espaço. Dentro da matéria, os módulos são a lista
// da guia oficial que o motor já serve (separador Curso da página
// da matéria) — nada é inventado nesta camada.

export interface SubjectCardData {
  key: string;
  name: string;
  total: number | null;
  seen: number;
  pctMastered: number | null;
  examPct: number | null;
  /** Faixa de prontidão da matéria (lib/masteryBand — a régua da
   *  casa: dominadas ÷ total; null = sem vistas/sem total, sem
   *  selo). Extensão dos espaços, dono 21/dez/2026 09:16. */
  band?: MasteryBand | null;
  /** Data localizada do último exame qualificante (a do chip de
   *  exame); null quando não há exame. Já formatada por quem chama. */
  examDate?: string | null;
  href: string;
  /** Arte do assunto (public/study-sheets-art, gerada em casa). */
  art: string | null;
}

/**
 * Arte por matéria — mapa sobre a arte das folhas desenhadas da casa
 * (gerada em casa e registada no media-registry; nenhuma foto
 * externa). Matéria sem arte mapeada → faixa blueprint sem imagem,
 * nunca uma imagem de outro assunto.
 */
const SUBJECT_ART: Record<string, string> = {
  sp: '/study-sheets-art/c01.jpg',
  'standard-practices': '/study-sheets-art/c01.jpg',
  regs: '/study-sheets-art/c02.jpg',
  af: '/study-sheets-art/a01.jpg',
  airframe: '/study-sheets-art/a01.jpg',
  pp: '/study-sheets-art/p01.jpg',
  powerplant: '/study-sheets-art/p01.jpg',
  general: '/study-sheets-art/c01.jpg',
  'standard-practices-avionics': '/study-sheets-art/v01.jpg',
  'rating-avionics': '/study-sheets-art/v02.jpg',
  'standard-practices-structures': '/study-sheets-art/a02.jpg',
  'rating-structures': '/study-sheets-art/a03.jpg',
  basico: '/study-sheets-art/c01.jpg',
  cel: '/study-sheets-art/a01.jpg',
  gmp: '/study-sheets-art/p01.jpg',
  avi: '/study-sheets-art/v01.jpg',
};

export function subjectArt(moduleId: string): string | null {
  return SUBJECT_ART[moduleId] ?? null;
}

/** Rótulo curto da faixa (código da matéria, como no modelo de referência). */
const SUBJECT_LABEL: Record<string, string> = {
  sp: 'SP',
  'standard-practices': 'SP',
  regs: 'REGS',
  af: 'AF',
  airframe: 'AF',
  pp: 'PP',
  powerplant: 'PP',
  general: 'GEN',
  'standard-practices-avionics': 'SP',
  'rating-avionics': 'AV',
  'standard-practices-structures': 'SP',
  'rating-structures': 'ST',
  basico: 'BAS',
  cel: 'CEL',
  gmp: 'GMP',
  avi: 'AVI',
};

export function subjectLabel(moduleId: string): string {
  return SUBJECT_LABEL[moduleId] ?? '';
}

function fill(template: string, vars: Record<string, string | number>): string {
  let s = template;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

export function SubjectCards({ cards }: { cards: SubjectCardData[] }) {
  const { t } = useLang();
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {cards.map((c) => (
        <div key={c.key} className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#d7dee8] bg-white shadow-sm">
          <CardArtBand art={c.art} emblem="/emblems/ame.png" label={subjectLabel(c.key.split('/').pop() ?? c.key)} />
          <div className="flex flex-1 flex-col p-4">
          <div className="font-display text-base font-extrabold leading-tight tracking-tight text-[#0d213f]">{c.name}</div>
          {c.total !== null && (
            <p className="mt-1 text-xs text-[#64748b]">{fill(t('spDeckLine'), { total: c.total })}</p>
          )}
          {c.seen > 0 && (
            <div className="mt-3">
              <p className="text-sm text-[#64748b]">
                {c.total !== null && (
                  <>
                    {fill(t('stSeenOf'), { seen: c.seen, total: c.total })}{' '}
                  </>
                )}
                {c.pctMastered !== null && fill(t('stMastered'), { pct: c.pctMastered })}
              </p>
              <div className="mt-2">
                <ProgressBar seen={c.seen} total={c.total} masteredPct={c.pctMastered} />
              </div>
              {/* Faixa de prontidão da matéria (dono, 21/dez/2026
                  09:16): o mesmo selo dos cartões de seção — a
                  matéria diz onde o aluno está sem sair do espaço. */}
              {c.band != null && (
                <div className="mt-2">
                  <MasteryBandChip band={c.band} />
                </div>
              )}
            </div>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
            {c.examPct !== null && (
              <span className="rounded-full bg-[#fef3c7] px-2.5 py-1 text-[11px] font-bold text-[#92400e]">
                {fill(t('spExamChip'), { pct: c.examPct })}
              </span>
            )}
            {c.examPct !== null && c.examDate && (
              <span className="text-[11px] text-[#64748b]">{c.examDate}</span>
            )}
            <Link
              href={c.href}
              className="ml-auto inline-flex h-9 items-center rounded-xl bg-[#f59e0b] px-3 text-sm font-bold text-[#0d213f] transition hover:bg-[#fbbf24]"
            >
              {t('spOpenSubject')}
            </Link>
          </div>
          </div>
        </div>
      ))}
    </div>
  );
}
