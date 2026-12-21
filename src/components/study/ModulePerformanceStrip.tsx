'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Minus, TrendingDown, TrendingUp } from 'lucide-react';

import { useLang } from '@/lib/i18n';
import type {
  ProgressModuleSummary,
  ProgressSessionRow,
  ProgressSummary,
} from '@/lib/progress';

// ---------------------------------------------------------------------------
// Faixa "Seu desempenho neste módulo" (dono, 21/dez/2026): o cabeçalho
// do módulo mostrava o banco, as vistas e o formato do exame — mas
// não o DESEMPENHO do aluno naquele módulo (práticas feitas, questões
// praticadas, testes, melhor nota), que só vivia nos separadores do
// espaço. Esta faixa traz o resumo pro sítio onde ele estuda, sem
// duplicar os separadores Prática/Testes/Progresso do espaço.
//
// Fonte ÚNICA: GET /api/progress (getProgressSummary) — os mesmos
// agregados do cartão da conta e do Progresso do espaço, e as sessões
// datadas do mesmo payload. Nenhum número novo é calculado aqui a
// partir de outra fonte.
//
// Refinamento (dono, 21/dez/2026 08:51, captura do Powerplant–M):
//  - "Última nota": a nota da prova qualificante MAIS RECENTE do
//    módulo (último ponto da examSeries), com a data localizada;
//    "Melhor nota" continua a aparecer só quando é DIFERENTE da
//    última. Sem prova qualificante, nenhum dos dois campos existe
//    (nada de 0% fabricado).
//  - O mini-gráfico de evolução desenha a partir de UMA prova
//    qualificante; a série nasce na ORIGEM 0% (antes da primeira
//    prova) e a linha sobe daí até cada prova, terminando na
//    última nota — a mesma régua do gráfico da conta (dono,
//    16/dez/2026), pedida também aqui a 21/dez/2026 09:12: com
//    uma prova só, o ponto solto a flutuar não contava a
//    evolução. A origem é APRESENTAÇÃO (zero provas = zero):
//    não é nota, não entra na última/melhor nota nem em médias.
//    Sem provas, sem gráfico.
//  - Cada estatística com detalhe (Sessões de prática · Questões
//    praticadas · Testes feitos · Dominadas) é um BOTÃO que abre o
//    painel isolado daquele item: as sessões de prática do módulo,
//    as questões por sessão, os exames do módulo com nota e data, e
//    a repartição das dominadas por tópico com as faixas Forte /
//    Pode melhorar / Fraco. Um painel aberto de cada vez; clicar
//    outra vez fecha. A lista de sessões do payload é a das mais
//    recentes (o servidor limita por licença) — quando o contador
//    da estatística é maior que o listado, o painel diz que está a
//    mostrar as mais recentes, sem prometer a lista inteira.
//
// Honestidade dos estados:
//  - API indisponível/erro → a faixa NÃO aparece (sem a fonte, nenhum
//    número é afirmado — o mesmo fail-soft do resto do sistema);
//  - módulo ausente do resumo = o servidor não tem atividade dele →
//    zeros honestos (0 práticas, 0 questões, 0 testes, 0 dominadas).
// ---------------------------------------------------------------------------

/**
 * Um destaque por categoria de domínio do tópico (dono, 21/dez/2026):
 * o tópico representativo de cada faixa — Forte / Pode melhorar /
 * Fraco — calculado no AdvancedEngine a partir do mapa de scores
 * (a mesma fonte do resumo: local mesclado com o servidor).
 * Limiares registados: tópico só é classificado com ≥5 questões
 * vistas; a % é a PRONTIDÃO — dominadas sobre o TOTAL de questões
 * do tópico (correção de régua do dono, 21/dez/2026 08:55):
 * Forte = ≥75%; Pode melhorar = 40–74%; Fraco = <40%. Faixa sem
 * tópico classificado não aparece.
 */
export type TopicBandHighlight = {
  band: 'strong' | 'improve' | 'weak';
  /** Nome real do tópico/folha, na língua da interface. */
  name: string;
  /** % de prontidão no tópico: dominadas / total (0–100, arredondada). */
  pct: number;
};

/**
 * Linha da repartição completa das dominadas por tópico (painel da
 * estatística Dominadas): todos os tópicos com atividade, calculados
 * no AdvancedEngine do MESMO mapa de scores dos destaques. Tópico
 * com 1–4 vistas vem 'nodata' (há começo, não há juízo — a faixa só
 * se classifica com ≥5 vistas, a régua registada).
 */
export type TopicBreakdownRow = {
  name: string;
  seen: number;
  mastered: number;
  /** Total de questões do tópico (o denominador da prontidão). */
  total: number;
  /** % de prontidão: dominadas / total (0–100, arredondada). */
  pct: number;
  band: 'strong' | 'improve' | 'weak' | 'nodata';
};

type PanelKey = 'practices' | 'questions' | 'tests' | 'mastered';

type Props = {
  agency: string;
  world: string;
  moduleId: string;
  /** Total de questões do banco deste módulo (do cabeçalho): só serve
   *  pra % de dominadas quando o módulo ainda não tem atividade no
   *  servidor (0 dominadas de N = 0%). */
  bankTotal: number;
  /** Destaques por faixa de domínio do tópico (pode vir vazio). */
  topicBands?: TopicBandHighlight[];
  /** Repartição completa por tópico, pro painel das Dominadas. */
  topicBreakdown?: TopicBreakdownRow[];
};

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

export default function ModulePerformanceStrip({
  agency,
  world,
  moduleId,
  bankTotal,
  topicBands = [],
  topicBreakdown = [],
}: Props) {
  const { t, lang } = useLang();
  const [openPanel, setOpenPanel] = useState<PanelKey | null>(null);
  const [state, setState] = useState<
    | { kind: 'loading' }
    | { kind: 'unavailable' }
    | { kind: 'ready'; mod: ProgressModuleSummary; sessions: ProgressSessionRow[] }
  >({ kind: 'loading' });

  useEffect(() => {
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
        // a ordem). É a lista das mais recentes: o servidor limita
        // as sessões por licença, os contadores não.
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
  }, [agency, world, moduleId]);

  const locale =
    lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA';

  const fmtDate = useMemo(
    () =>
      (iso: string): string => {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '';
        return new Intl.DateTimeFormat(locale, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }).format(d);
      },
    [locale],
  );

  // Sessões: data + hora (várias sessões no mesmo dia distinguem-se).
  const fmtSession = useMemo(
    () =>
      (iso: string): string => {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '';
        return new Intl.DateTimeFormat(locale, {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }).format(d);
      },
    [locale],
  );

  if (state.kind !== 'ready') return null;
  const mod = state.mod;
  const sessions = state.sessions;
  const practiceSessions = sessions.filter((s) => s.mode === 'practice');
  const testSessions = sessions.filter((s) => s.mode === 'test');

  const pctMastered =
    mod.pctMastered !== null
      ? mod.pctMastered
      : bankTotal > 0
        ? Math.round((mod.mastered / bankTotal) * 100)
        : null;

  const series = mod.examSeries ?? [];
  // Última nota = último ponto da série (ordem crescente de data):
  // a prova qualificante mais recente, com a sua data.
  const lastExam = series.length > 0 ? series[series.length - 1] : null;

  type Stat = {
    value: string;
    label: string;
    sub?: string;
    panel?: PanelKey;
  };
  const stats: Stat[] = [
    { value: String(mod.practices), label: t('mdPerfPractices'), panel: 'practices' },
    {
      value: String(mod.practicedQuestions ?? 0),
      label: t('mdPerfQuestions'),
      panel: 'questions',
    },
    { value: String(mod.tests), label: t('mdPerfTests'), panel: 'tests' },
    ...(lastExam
      ? [{ value: `${lastExam.pct}%`, label: t('mdPerfLast'), sub: fmtDate(lastExam.date) }]
      : []),
    ...(mod.bestExamPct !== null && lastExam && mod.bestExamPct !== lastExam.pct
      ? [{ value: `${mod.bestExamPct}%`, label: t('mdPerfBest') }]
      : []),
    {
      value:
        pctMastered !== null ? `${mod.mastered} · ${pctMastered}%` : String(mod.mastered),
      label: t('mdStatMastered'),
      panel: 'mastered',
    },
  ];

  const showChart = series.length >= 1;

  // Mini-gráfico de evolução: um ponto por prova qualificante, escala
  // vertical fixa 0–100 (honesta pra percentagens), linha tracejada na
  // nota de corte quando conhecida. A série NASCE na origem 0% (borda
  // esquerda, antes da primeira prova) e a linha liga origem → provas
  // em ordem de data, terminando na última nota — por isso há sempre
  // linha a partir de 1 prova. A origem não leva círculo e não entra
  // em nota nenhuma: é só o ponto de partida da evolução. Simples de
  // propósito — o gráfico completo por licença vive no Progresso do
  // espaço/conta.
  const W = 560;
  const H = 72;
  const PAD_X = 6;
  const PAD_T = 8;
  const PAD_B = 8;
  const plotW = W - PAD_X * 2;
  const plotH = H - PAD_T - PAD_B;
  const y = (pct: number) => PAD_T + plotH * (1 - Math.min(100, Math.max(0, pct)) / 100);
  // A origem ocupa a borda esquerda (x = PAD_X); as provas dividem o
  // resto do eixo em ordem de data, a última na borda direita.
  const x = (i: number) => PAD_X + (plotW * (i + 1)) / series.length;
  const line = [
    `${PAD_X.toFixed(1)},${y(0).toFixed(1)}`,
    ...series.map((p, i) => `${x(i).toFixed(1)},${y(p.pct).toFixed(1)}`),
  ].join(' ');

  const bandChip = (band: TopicBreakdownRow['band']) =>
    band === 'strong'
      ? { label: t('mdBandStrong'), cls: 'border-emerald-300/30 bg-emerald-400/10 text-emerald-200' }
      : band === 'improve'
        ? { label: t('mdBandImprove'), cls: 'border-amber-300/30 bg-amber-400/10 text-amber-200' }
        : band === 'weak'
          ? { label: t('mdBandWeak'), cls: 'border-rose-300/30 bg-rose-400/10 text-rose-200' }
          : { label: t('mdBandNoData'), cls: 'border-white/15 bg-white/5 text-[#9fb3cc]' };

  const listedQuestions = practiceSessions.reduce((sum, s) => sum + s.total, 0);

  const renderPanel = () => {
    if (!openPanel) return null;
    const head = (label: string) => (
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9fb3cc]">
        {label}
      </p>
    );
    const recentNote = (
      <p className="mt-1 text-[11px] text-[#9fb3cc]">{t('mdPerfMostRecent')}</p>
    );
    const empty = <p className="mt-2 text-xs text-[#9fb3cc]">{t('mdPerfNoRecent')}</p>;
    const rowCls = 'flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-1.5';
    const rowBorder = 'border-b border-white/5 last:border-0';

    if (openPanel === 'practices') {
      return (
        <div className="mt-3 rounded-xl border border-white/10 bg-black/20 px-3 py-2.5">
          {head(t('mdPerfPractices'))}
          {practiceSessions.length < mod.practices && recentNote}
          {practiceSessions.length === 0
            ? empty
            : practiceSessions.map((s) => (
                <div key={s.id} className={`${rowCls} ${rowBorder}`}>
                  <span className="text-xs text-white/80">{fmtSession(s.createdAt)}</span>
                  <span className="text-xs font-semibold text-white">
                    {s.total} {t('mdPerfQuestionsWord')} · {s.correct}{' '}
                    {t('mdPerfCorrectWord')} · {s.pct}%
                  </span>
                </div>
              ))}
        </div>
      );
    }
    if (openPanel === 'questions') {
      return (
        <div className="mt-3 rounded-xl border border-white/10 bg-black/20 px-3 py-2.5">
          {head(t('mdPerfQuestions'))}
          {listedQuestions < (mod.practicedQuestions ?? 0) && recentNote}
          {practiceSessions.length === 0
            ? empty
            : practiceSessions.map((s) => (
                <div key={s.id} className={`${rowCls} ${rowBorder}`}>
                  <span className="text-xs text-white/80">{fmtSession(s.createdAt)}</span>
                  <span className="text-xs text-white">
                    <span className="font-semibold">
                      {s.total} {t('mdPerfQuestionsWord')}
                    </span>{' '}
                    <span className="text-white/60">
                      ({s.correct} {t('mdPerfCorrectWord')})
                    </span>
                  </span>
                </div>
              ))}
        </div>
      );
    }
    if (openPanel === 'tests') {
      return (
        <div className="mt-3 rounded-xl border border-white/10 bg-black/20 px-3 py-2.5">
          {head(t('mdPerfTests'))}
          {testSessions.length < mod.tests && recentNote}
          {testSessions.length === 0
            ? empty
            : testSessions.map((s) => (
                <div key={s.id} className={`${rowCls} ${rowBorder}`}>
                  <span className="text-xs text-white/80">{fmtSession(s.createdAt)}</span>
                  <span className="text-xs font-semibold text-white">
                    {s.pct}% · {s.correct}/{s.total}
                  </span>
                </div>
              ))}
        </div>
      );
    }
    // mastered: repartição por tópico com as faixas da casa.
    return (
      <div className="mt-3 rounded-xl border border-white/10 bg-black/20 px-3 py-2.5">
        {head(t('mdStatMastered'))}
        {topicBreakdown.length === 0 ? (
          <p className="mt-2 text-xs text-[#9fb3cc]">{t('mdPerfNoTopics')}</p>
        ) : (
          topicBreakdown.map((r) => {
            const chip = bandChip(r.band);
            const seenOf = t('mdPerfSeenOf')
              .replace('{seen}', String(r.seen))
              .replace('{total}', String(r.total));
            return (
              <div key={r.name} className={`${rowCls} ${rowBorder}`}>
                <span className="min-w-0 flex-1 truncate text-xs text-white/85">{r.name}</span>
                <span className="flex flex-col items-end gap-0.5">
                  <span className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${chip.cls}`}
                    >
                      {chip.label}
                    </span>
                    {r.band !== 'nodata' && (
                      <span className="text-xs font-semibold text-white">
                        {r.pct}% · {r.mastered}/{r.total}
                      </span>
                    )}
                  </span>
                  <span className="text-[10px] text-[#9fb3cc]">{seenOf}</span>
                </span>
              </div>
            );
          })
        )}
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9fb3cc]">
        {t('mdPerfTitle')}
      </p>

      <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
        {stats.map((s) => {
          const body = (
            <>
              <p className="text-lg font-extrabold leading-tight text-white">{s.value}</p>
              <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#9fb3cc]">
                {s.label}
                {s.panel && (
                  <ChevronDown
                    className={`h-3 w-3 shrink-0 transition-transform ${
                      openPanel === s.panel ? 'rotate-180' : ''
                    }`}
                    aria-hidden
                  />
                )}
              </p>
              {s.sub && (
                <p className="text-[10px] font-medium normal-case tracking-normal text-[#9fb3cc]">
                  {s.sub}
                </p>
              )}
            </>
          );
          return s.panel ? (
            <button
              key={s.label}
              type="button"
              aria-expanded={openPanel === s.panel}
              onClick={() => setOpenPanel(openPanel === s.panel ? null : (s.panel as PanelKey))}
              className="-m-1 rounded-lg p-1 text-left transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              {body}
            </button>
          ) : (
            <div key={s.label}>{body}</div>
          );
        })}
      </div>

      {renderPanel()}

      {/* Destaques por faixa de domínio do tópico (dono, 21/dez/2026):
          um chip por faixa que tenha tópico classificado — Forte /
          Pode melhorar / Fraco — com o nome real do tópico e a sua %
          de dominadas. Faixa sem dados suficientes não aparece. */}
      {topicBands.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {topicBands.map((b) => {
            const chip =
              b.band === 'strong'
                ? {
                    Icon: TrendingUp,
                    label: t('mdPerfStrong'),
                    cls: 'border-emerald-300/30 bg-emerald-400/10 text-emerald-200',
                  }
                : b.band === 'improve'
                  ? {
                      Icon: Minus,
                      label: t('mdPerfImprove'),
                      cls: 'border-amber-300/30 bg-amber-400/10 text-amber-200',
                    }
                  : {
                      Icon: TrendingDown,
                      label: t('mdPerfWeak'),
                      cls: 'border-rose-300/30 bg-rose-400/10 text-rose-200',
                    };
            return (
              <span
                key={b.band}
                className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs ${chip.cls}`}
              >
                <chip.Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span className="min-w-0 truncate">
                  <span className="font-bold">{chip.label}:</span> {b.name} · {b.pct}%
                </span>
              </span>
            );
          })}
        </div>
      )}

      {showChart && (
        <div className="mt-3">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            role="img"
            aria-label={t('mdPerfTitle')}
          >
            {mod.passMark !== null && (
              <line
                x1={PAD_X}
                x2={W - PAD_X}
                y1={y(mod.passMark)}
                y2={y(mod.passMark)}
                stroke="#ffffff"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="5 4"
              />
            )}
            {/* A linha desenha sempre que há gráfico: origem + ≥1
                prova = ≥2 pontos, mesmo com uma prova só. */}
            <polyline
              points={line}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {series.map((p, i) => (
              <circle
                key={`${p.date}-${i}`}
                cx={x(i)}
                cy={y(p.pct)}
                r={i === series.length - 1 ? 3.4 : 2.8}
                fill={i === series.length - 1 ? '#f59e0b' : '#0b1e3a'}
                stroke="#f59e0b"
                strokeWidth="1.8"
              >
                <title>
                  {fmtDate(p.date)} · {p.pct}%
                </title>
              </circle>
            ))}
          </svg>
          {series.length === 1 ? (
            <div className="mt-1 text-center text-[11px] text-[#9fb3cc]">
              {series[0].pct}% · {fmtDate(series[0].date)}
            </div>
          ) : (
            <div className="mt-1 flex items-baseline justify-between gap-3 text-[11px] text-[#9fb3cc]">
              <span>{fmtDate(series[0].date)}</span>
              <span>
                {series[series.length - 1].pct}% · {fmtDate(series[series.length - 1].date)}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
