'use client';

// src/components/study/useModuleProgress.ts
//
// Resumo de progresso DESTE módulo, vindo do servidor — a fonte
// ÚNICA de onde a página do módulo lê desempenho (GET
// /api/progress, getProgressSummary): os mesmos agregados do
// cartão da conta e do Progresso do espaço, e as sessões datadas
// do mesmo payload. Nasceu dentro da antiga faixa de desempenho
// (ModulePerformanceStrip) e foi extraído a 21/dez/2026 quando a
// página do módulo passou ao padrão de botões do espaço da
// licença (Visão geral · Curso · Prática · Exame · Progresso):
// os contadores dos botões Prática/Exame, os registos de
// tentativas e o separador Progresso leem todos daqui — nenhum
// número é calculado a partir de outra fonte.
//
// Honestidade dos estados:
//  - API indisponível/erro → 'unavailable' (sem a fonte, nenhum
//    número é afirmado — o mesmo fail-soft do resto do sistema);
//  - módulo ausente do resumo = o servidor não tem atividade
//    dele → zeros honestos (0 práticas, 0 questões, 0 testes,
//    0 dominadas), via ZERO_SUMMARY;
//  - a lista de sessões é a das mais recentes (o servidor limita
//    por licença) — os contadores NÃO são limitados; quem mostra
//    a lista diz quando está a mostrar só as mais recentes.
//
// `refreshKey` muda quando o aluno volta ao início do módulo
// (fim de uma sessão de quiz): o resumo é relido, pra os
// contadores e registos incluírem a sessão que acabou.

import { useEffect, useState } from 'react';

import type {
  ProgressModuleSummary,
  ProgressSessionRow,
  ProgressSummary,
} from '@/lib/progress';

export type ModuleProgressState =
  | { kind: 'loading' }
  | { kind: 'unavailable' }
  | { kind: 'ready'; mod: ProgressModuleSummary; sessions: ProgressSessionRow[] };

const ZERO_SUMMARY: ProgressModuleSummary = {
  moduleId: '',
  total: null,
  seen: 0,
  mastered: 0,
  pctMastered: null,
  tests: 0,
  practices: 0,
  practicedQuestions: 0,
  firstTestPct: null,
  latestTestPct: null,
  examCount: null,
  bestExamPct: null,
  avgExamPct: null,
  recentAvgExamPct: null,
  passMark: null,
  examSeries: null,
};

export function useModuleProgress(
  ctx: { agency: string; world: string } | null,
  moduleId: string,
  refreshKey?: unknown,
): ModuleProgressState {
  const [state, setState] = useState<ModuleProgressState>({ kind: 'loading' });
  const agency = ctx?.agency ?? null;
  const world = ctx?.world ?? null;

  useEffect(() => {
    if (!agency || !world) {
      setState({ kind: 'unavailable' });
      return;
    }
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/progress', { cache: 'no-store' });
        const j = await res.json().catch(() => null);
        if (!alive) return;
        if (!res.ok || !j?.ok || !j.available) {
          setState({ kind: 'unavailable' });
          return;
        }
        const summary: ProgressSummary = {
          agencies: Array.isArray(j.agencies) ? j.agencies : [],
        };
        const worldSummary = summary.agencies
          .find((a) => a.agency === agency)
          ?.worlds.find((w) => w.world === world);
        const found = worldSummary?.modules.find((m) => m.moduleId === moduleId);
        // Sessões DESTE módulo, do mesmo payload (a lista da licença
        // já vem da mais recente pra mais antiga — o filtro mantém
        // a ordem).
        const sessions = (worldSummary?.sessions ?? []).filter(
          (s) => s.moduleId === moduleId,
        );
        setState({ kind: 'ready', mod: found ?? ZERO_SUMMARY, sessions });
      } catch {
        if (alive) setState({ kind: 'unavailable' });
      }
    })();
    return () => {
      alive = false;
    };
  }, [agency, world, moduleId, refreshKey]);

  return state;
}
