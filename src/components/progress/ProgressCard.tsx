'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Minus, TrendingDown, TrendingUp } from 'lucide-react';

import { useLang, type DictKey } from '@/lib/i18n';
import {
  FAM_WORLD_KEY,
  PROGRESS_AGENCIES,
  progressModule,
  progressWorld,
  type ProgressExamPoint,
  type ProgressSummary,
} from '@/lib/progress';
import { getFamCourse } from '@/lib/fam/courses';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// ---------------------------------------------------------------------------
// "Meu progresso" (Charles, 30/nov/2026 — evolução da seção Study
// Progress da conta): o progresso do aluno vindo do SERVIDOR
// (GET /api/progress), agrupado por AGÊNCIA → LICENÇA → MATÉRIA, com
// % dominado, questões vistas/total, testes feitos, tendência simples
// (primeira × última nota de teste) e o HISTÓRICO DATADO de sessões.
// Só o próprio aluno vê o dele (a API lê o userId da sessão).
//
// Fail-soft em camadas:
//  - tabelas de produção ainda não aplicadas → a API responde
//    available:false e este cartão mostra EXATAMENTE o progresso
//    local do aparelho, como a seção antiga fazia;
//  - mundos que só existem no aparelho (histórico anterior ao sync)
//    aparecem numa subseção "neste aparelho" até o aluno abrir o
//    módulo de novo e a mescla subir os scores.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Gráfico de evolução (dono, 16/dez/2026 — desenho final sobre a
// referência do gráfico "Last 30 days" do CELPIP AI Coach): UM
// gráfico por LICENÇA, com UMA LINHA POR MATÉRIA dessa licença —
// cada ponto é uma prova qualificante (deck inteiro) da matéria, em
// ordem de data; linha tracejada na nota de corte da licença.
// Seletor de licenças (chips): o aluno vê uma licença de cada vez;
// por defeito abre a licença com atividade qualificante mais
// recente. SVG inline leve, sem dependência de gráficos. Escala
// vertical fixa 0–100 (honesta para percentagens: a linha de corte
// significa o mesmo em qualquer licença) — desde 21/dez/2026
// (11:14, dono) com a escala VISÍVEL: linhas de grelha rotuladas
// ao lado da marca de aprovação tracejada, pra se ler de relance
// onde a nota está face à aprovação; desde 21/dez/2026 (13:14,
// correção do dono) a grelha cobre a escala INTEIRA, de 0% a
// 100% de 10 em 10 — "se ele tirar nota baixa ele vai precisar
// visualizar também": uma nota de 40% tem linha e rótulo, não
// fica a flutuar por baixo da zona rotulada. O eixo horizontal
// é o TEMPO, partilhado por todas as linhas da licença (se
// todas as provas caírem no mesmo instante, cai para
// espaçamento uniforme).
// Visibilidade (dono, 16/dez/2026 — "deixa visível mesmo com
// apenas uma e mostra onde o cara tá"; "antes também como
// zerado"): o cartão NUNCA se esconde. Uma matéria entra com ≥1
// prova qualificante (a legenda mostra a nota mais recente).
// Origem no zero (dono, 16/dez/2026, sobre o print da própria
// conta): cada linha NASCE no 0% — um ponto de origem no início
// do eixo, antes da primeira prova — e sobe até à nota atual;
// com 1 prova só, o aluno vê a subida 0 → nota em vez de um
// ponto solto a flutuar sobre a linha de corte. A origem é
// construção do desenho (não é uma prova): não leva círculo nem
// data, e a faixa de datas do rodapé continua a ser a das provas
// reais. Sem nenhuma prova qualificante, o cartão aparece
// zerado (pgTrendEmpty): o aluno vê que a funcionalidade existe
// e que a linha dele começa na primeira prova. Sem dados
// fabricados em estado nenhum.
// ---------------------------------------------------------------------------

export type TrendSubject = {
  name: string;
  color: string;
  points: ProgressExamPoint[];
};

export type TrendLicence = {
  world: string;
  label: string;
  passMark: number;
  subjects: TrendSubject[];
  /** Instante da prova qualificante mais recente (defeito do seletor). */
  lastActivity: number;
};

const TREND_COLORS = ['#d97706', '#2563eb', '#059669', '#7c3aed', '#dc2626', '#0891b2'];

// Exportado (Etapa 3 do redesign, 16/dez/2026): o espaço AME M
// reutiliza EXACTAMENTE este gráfico de evolução — mesma régua de
// provas qualificantes, mesma linha de corte — alimentado pelos
// mesmos dados de getProgressSummary. Um só gráfico, três pontos de
// acesso (conta, espaço; o resumo da Home usa os mesmos agregados).
export function ExamTrendCard({
  licences,
  t,
  fmtDate,
}: {
  licences: TrendLicence[];
  t: (key: DictKey) => string;
  fmtDate: (iso: string) => string;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const fallback = licences.reduce<TrendLicence | null>(
    (best, l) => (best === null || l.lastActivity > best.lastActivity ? l : best),
    null,
  );
  const active = licences.find((l) => l.world === selected) ?? fallback;
  if (licences.length === 0) {
    // Estado zerado: nenhuma licença tem prova qualificante. O
    // cartão aparece na mesma — título + o aviso honesto de que a
    // linha começa na primeira prova (sem eixos nem pontos
    // inventados: não há licença de contexto para ancorar a
    // linha de corte).
    return (
      <div className="space-y-2 rounded-[20px] border border-[#e6ebf1] p-3">
        <div className="text-xs font-semibold uppercase tracking-wide text-[#64748b]">
          {t('pgTrendTitle')}
        </div>
        <p className="text-sm text-[#64748b]">{t('pgTrendEmpty')}</p>
      </div>
    );
  }
  if (!active) return null;

  const W = 520;
  const H = 250;
  // PAD_L largo o bastante pra escala percentual visível à esquerda
  // (dono, 21/dez/2026 11:14 + escala inteira 13:14): linhas de
  // grelha de 0% a 100%, de 10 em 10, com os rótulos — ler de
  // relance onde a nota está, alta ou baixa, sem adivinhar a
  // altura da linha. A altura cresceu (180 → 250) pras onze
  // linhas caberem legíveis.
  const PAD_L = 32;
  const PAD_R = 8;
  const PAD_T = 16;
  const PAD_B = 10;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;
  const times = active.subjects.flatMap((s) => s.points.map((p) => Date.parse(p.date)));
  const tMin = Math.min(...times);
  const tMax = Math.max(...times);
  const span = tMax - tMin;
  const y = (pct: number) =>
    PAD_T + plotH * (1 - Math.min(100, Math.max(0, pct)) / 100);
  // A origem (0%) mora na borda esquerda do gráfico; com tempo
  // real (span > 0) as provas mapeiam no resto da largura, para a
  // subida desde o zero se ver sempre. Sem amplitude temporal,
  // cai para espaçamento uniforme — e os chamadores passam
  // idx/n já deslocados de um lugar, o lugar 0 é o da origem.
  const ORIGIN_LEAD = plotW * 0.12;
  const x = (time: number, idx: number, n: number) =>
    span > 0
      ? PAD_L + ORIGIN_LEAD + (plotW - ORIGIN_LEAD) * ((time - tMin) / span)
      : PAD_L + (n <= 1 ? plotW / 2 : (plotW * idx) / (n - 1));
  const passY = y(active.passMark);

  return (
    <div className="space-y-2 rounded-[20px] border border-[#e6ebf1] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-semibold uppercase tracking-wide text-[#64748b]">
          {t('pgTrendTitle')}
        </div>
        {licences.length > 1 && (
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('pgTrendTitle')}>
            {licences.map((l) => {
              const isActive = l.world === active.world;
              return (
                <button
                  key={l.world}
                  type="button"
                  onClick={() => setSelected(l.world)}
                  aria-pressed={isActive}
                  className={
                    isActive
                      ? 'rounded-full bg-[#0d213f] px-2.5 py-1 text-xs font-medium text-white'
                      : 'rounded-full border border-[#d7dee8] bg-white px-2.5 py-1 text-xs font-medium text-[#64748b] hover:text-[#0d213f]'
                  }
                >
                  {l.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`${t('pgTrendTitle')} — ${active.label}`}
      >
        {/* Escala percentual visível, INTEIRA (dono, 21/dez/2026
            11:14 + correção 13:14): grelha de 0% a 100%, de 10 em
            10, com o rótulo de cada linha à esquerda; a marca de
            aprovação (tracejada) desenha-se por cima da grelha.
            A escala continua 0–100 com a origem no zero — só
            ganhou leitura em todo o eixo. */}
        {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((g) => (
          <g key={g}>
            <line
              x1={PAD_L}
              x2={W - PAD_R}
              y1={y(g)}
              y2={y(g)}
              stroke="#e6ebf1"
              strokeWidth="1"
            />
            <text
              x={PAD_L - 5}
              y={y(g) + 3}
              textAnchor="end"
              fontSize="9"
              fill="#94a3b8"
            >
              {g}%
            </text>
          </g>
        ))}
        <line
          x1={PAD_L}
          x2={W - PAD_R}
          y1={passY}
          y2={passY}
          stroke="#94a3b8"
          strokeWidth="1"
          strokeDasharray="5 4"
        />
        <text
          x={W - PAD_R}
          y={Math.max(9, passY - 4)}
          textAnchor="end"
          fontSize="9"
          fill="#64748b"
        >
          {t('pgPassMark')} {active.passMark}%
        </text>
        {active.subjects.map((s) => {
          const coords = s.points.map((p, i) => ({
            cx: x(Date.parse(p.date), i + 1, s.points.length + 1),
            cy: y(p.pct),
            date: p.date,
            pct: p.pct,
          }));
          // Origem no zero (dono, 16/dez/2026): a linha de cada
          // matéria começa em 0%, na borda esquerda do eixo,
          // antes da primeira prova — com ≥1 prova há sempre
          // linha (origem + provas), mesmo com uma prova só.
          const lineCoords = [{ cx: PAD_L, cy: y(0) }, ...coords];
          const line = lineCoords
            .map((c) => `${c.cx.toFixed(1)},${c.cy.toFixed(1)}`)
            .join(' ');
          return (
            <g key={s.name}>
              {lineCoords.length >= 2 && (
                <polyline
                  points={line}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              )}
              {coords.map((c, i) => (
                <circle
                  key={`${c.date}-${i}`}
                  cx={c.cx}
                  cy={c.cy}
                  r={i === coords.length - 1 ? 3.2 : 2.6}
                  fill={i === coords.length - 1 ? s.color : '#ffffff'}
                  stroke={s.color}
                  strokeWidth="1.6"
                >
                  <title>
                    {s.name} · {fmtDate(c.date)} · {c.pct}%
                  </title>
                </circle>
              ))}
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <ul className="flex flex-wrap gap-x-3 gap-y-1">
          {active.subjects.map((s) => (
            <li key={s.name} className="flex items-center gap-1.5 text-xs text-[#64748b]">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: s.color }}
                aria-hidden
              />
              {s.name}
              {/* A nota mais recente na legenda: é o que torna a
                  subida (1 prova) legível sem passar o cursor. */}
              <span className="font-medium text-[#0d213f]">
                {s.points[s.points.length - 1].pct}%
              </span>
            </li>
          ))}
        </ul>
        <span className="text-[11px] text-[#94a3b8]">
          {tMin === tMax
            ? fmtDate(new Date(tMin).toISOString())
            : `${fmtDate(new Date(tMin).toISOString())} — ${fmtDate(new Date(tMax).toISOString())}`}
        </span>
      </div>
    </div>
  );
}

export type LocalStudyRow = {
  key: string;
  tests: number;
  best: number | null;
  latest: number | null;
  practiced: number;
};

type Props = {
  localRows: LocalStudyRow[];
  licenceTitle: (id: string) => string;
};

export default function ProgressCard({ localRows, licenceTitle }: Props) {
  const { t, lang } = useLang();
  const [summary, setSummary] = useState<ProgressSummary | null>(null);
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/progress', { cache: 'no-store' });
        const j = await res.json().catch(() => null);
        if (!alive) return;
        if (res.ok && j?.ok) {
          setAvailable(!!j.available);
          setSummary({ agencies: Array.isArray(j.agencies) ? j.agencies : [] });
        } else {
          setAvailable(false);
        }
      } catch {
        if (alive) setAvailable(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const fmtDate = useMemo(
    () =>
      (iso: string): string => {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '';
        return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }).format(d);
      },
    [lang],
  );

  const moduleName = (world: string, moduleId: string): string => {
    if (world === FAM_WORLD_KEY) {
      const m = moduleId.match(/^fam-(.+)-m(\d+)$/);
      if (m) {
        const course = getFamCourse(m[1]);
        return `${course ? course.title : m[1]} — ${t('fmModule')} ${m[2]}`;
      }
      return moduleId;
    }
    const mod = progressModule(world, moduleId);
    return mod ? t(mod.nameKey) : moduleId;
  };

  const worldName = (world: string): string => {
    if (world === FAM_WORLD_KEY) return 'FAM One';
    const w = progressWorld(world);
    return w ? t(w.nameKey) : licenceTitle(world);
  };

  const serverWorldKeys = useMemo(() => {
    const keys = new Set<string>();
    for (const a of summary?.agencies ?? []) for (const w of a.worlds) keys.add(w.world);
    return keys;
  }, [summary]);

  const localOnlyRows = localRows.filter((r) => !serverWorldKeys.has(r.key));
  const hasServer = available === true && (summary?.agencies.length ?? 0) > 0;

  // Licenças com gráfico de evolução: pelo menos UMA matéria com
  // ≥1 prova qualificante (1 prova = o ponto solto dessa matéria;
  // ≥2 = a linha) e nota de corte conhecida. O FAM fica de fora
  // sozinho (examSeries null). Sem nenhuma licença qualificante,
  // a lista vai vazia e o ExamTrendCard renderiza o estado zerado.
  const trendLicences: TrendLicence[] = [];
  for (const a of summary?.agencies ?? []) {
    for (const w of a.worlds) {
      const subjects: TrendSubject[] = [];
      let passMark: number | null = null;
      let lastActivity = 0;
      for (const mod of w.modules) {
        if (passMark === null && mod.passMark !== null) passMark = mod.passMark;
        if (mod.examSeries && mod.examSeries.length >= 1) {
          subjects.push({
            name: moduleName(w.world, mod.moduleId),
            color: TREND_COLORS[subjects.length % TREND_COLORS.length],
            points: mod.examSeries,
          });
          for (const p of mod.examSeries) {
            const ts = Date.parse(p.date);
            if (Number.isFinite(ts) && ts > lastActivity) lastActivity = ts;
          }
        }
      }
      if (subjects.length > 0 && passMark !== null) {
        trendLicences.push({
          world: w.world,
          label: worldName(w.world),
          passMark,
          subjects,
          lastActivity,
        });
      }
    }
  }

  return (
    <Card className="rounded-[30px] border-[#d7dee8] bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-[#0d213f]">{t('pgTitle')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {available === null ? (
          <p className="text-sm text-[#64748b]">{t('acnLoading')}</p>
        ) : hasServer ? (
          <>
            <ExamTrendCard licences={trendLicences} t={t} fmtDate={fmtDate} />
            {(summary?.agencies ?? []).map((agencySummary) => {
              const agency = PROGRESS_AGENCIES.find((a) => a.key === agencySummary.agency);
              return (
                <div key={agencySummary.agency} className="space-y-4">
                  <div className="flex items-center gap-2">
                    {agency && (
                      <Image
                        src={agency.emblem}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px] rounded-full object-cover"
                      />
                    )}
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-[#0d213f]">
                      {agency ? t(agency.nameKey) : agencySummary.agency}
                    </h3>
                  </div>

                  {agencySummary.worlds.map((world) => (
                    <div key={world.world} className="space-y-3 border-t border-[#eef1f5] pt-3">
                      <div className="text-sm font-semibold text-[#0d213f]">
                        {worldName(world.world)}
                      </div>

                      <ul className="space-y-3">
                        {world.modules.map((mod) => {
                          const trend =
                            mod.firstTestPct !== null &&
                            mod.latestTestPct !== null &&
                            mod.tests > 1
                              ? mod.latestTestPct - mod.firstTestPct
                              : null;
                          return (
                            <li key={mod.moduleId} className="space-y-1">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <span className="text-sm font-medium text-[#0d213f]">
                                  {moduleName(world.world, mod.moduleId)}
                                </span>
                                <span className="text-xs text-[#64748b]">
                                  {mod.pctMastered !== null && (
                                    <>
                                      <span className="font-semibold text-[#0d213f]">
                                        {mod.pctMastered}%
                                      </span>{' '}
                                      {t('pgMastered')}
                                      {' · '}
                                    </>
                                  )}
                                  {t('pgSeen')}:{' '}
                                  <span className="text-[#0d213f]">
                                    {mod.seen}
                                    {mod.total !== null ? `/${mod.total}` : ''}
                                  </span>
                                  {mod.tests > 0 && (
                                    <>
                                      {' · '}
                                      {t('acnTestsTaken')}:{' '}
                                      <span className="text-[#0d213f]">{mod.tests}</span>
                                    </>
                                  )}
                                  {mod.practices > 0 && (
                                    <>
                                      {' · '}
                                      {t('pgPractices')}:{' '}
                                      <span className="text-[#0d213f]">{mod.practices}</span>
                                    </>
                                  )}
                                </span>
                              </div>

                              {mod.pctMastered !== null && (
                                <div className="h-2 overflow-hidden rounded-full bg-[#e6ebf1]">
                                  <div
                                    className="h-full rounded-full bg-[#d97706]"
                                    style={{ width: `${Math.min(100, Math.max(0, mod.pctMastered))}%` }}
                                  />
                                </div>
                              )}

                              {mod.tests > 0 && mod.latestTestPct !== null && (
                                <p className="flex flex-wrap items-center gap-1 text-xs text-[#64748b]">
                                  {trend !== null && mod.firstTestPct !== null && (
                                    <>
                                      {t('pgFirst')}: {mod.firstTestPct}% · {t('acnLatest')}:{' '}
                                      {mod.latestTestPct}%{' '}
                                      {trend > 0 ? (
                                        <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
                                      ) : trend < 0 ? (
                                        <TrendingDown className="h-3.5 w-3.5 text-red-500" />
                                      ) : (
                                        <Minus className="h-3.5 w-3.5 text-[#64748b]" />
                                      )}
                                    </>
                                  )}
                                  {trend === null && (
                                    <>
                                      {t('acnLatest')}: {mod.latestTestPct}%
                                    </>
                                  )}
                                </p>
                              )}

                              {/* Média por prova (16/dez/2026): Best ·
                                  Average · Last 10 · Pass mark sobre as
                                  provas qualificantes (deck inteiro — a
                                  régua do Personal Best, no servidor). */}
                              {mod.avgExamPct !== null && mod.bestExamPct !== null && (
                                <div className="space-y-0.5">
                                  <p className="text-xs text-[#64748b]">
                                    {t('acnBest')}:{' '}
                                    <span className="font-medium text-[#0d213f]">
                                      {mod.bestExamPct}%
                                    </span>
                                    {' · '}
                                    {t('pgAverage')}:{' '}
                                    <span className="font-medium text-[#0d213f]">
                                      {mod.avgExamPct}%
                                    </span>
                                    {mod.examCount !== null &&
                                      mod.examCount > 10 &&
                                      mod.recentAvgExamPct !== null && (
                                        <>
                                          {' · '}
                                          {t('pgLastTen')}:{' '}
                                          <span className="font-medium text-[#0d213f]">
                                            {mod.recentAvgExamPct}%
                                          </span>
                                        </>
                                      )}
                                    {mod.passMark !== null && (
                                      <>
                                        {' · '}
                                        {t('pgPassMark')}:{' '}
                                        <span className="font-medium text-[#0d213f]">
                                          {mod.passMark}%
                                        </span>
                                      </>
                                    )}
                                  </p>
                                  <p className="text-[11px] text-[#94a3b8]">
                                    {t('pgAvgNote')}
                                    {mod.examCount !== null && (
                                      <>
                                        {' · '}
                                        {mod.examCount} {t('pgFullExams')}
                                      </>
                                    )}
                                  </p>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>

                      {world.sessions.length > 0 && (
                        <div className="space-y-1">
                          <div className="text-xs font-semibold uppercase tracking-wide text-[#64748b]">
                            {t('pgHistory')}
                          </div>
                          <ul className="divide-y divide-[#eef1f5]">
                            {world.sessions.map((s) => (
                              <li
                                key={s.id}
                                className="flex flex-wrap items-center justify-between gap-2 py-1.5"
                              >
                                <span className="text-xs text-[#64748b]">
                                  {fmtDate(s.createdAt)} · {moduleName(world.world, s.moduleId)} ·{' '}
                                  {s.mode === 'test' ? t('pgModeTest') : t('pgModePractice')}
                                </span>
                                <span className="text-xs font-medium text-[#0d213f]">
                                  {s.pct}%{' '}
                                  <span className="font-normal text-[#64748b]">
                                    ({s.correct}/{s.total})
                                  </span>
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              );
            })}
            <p className="text-xs text-[#64748b]">{t('pgSyncedNote')}</p>
          </>
        ) : localRows.length === 0 ? (
          <>
            {/* Conta nova / sem progresso no servidor: o cartão de
                evolução aparece ZERADO também aqui (nunca escondido)
                — só quando a API respondeu (available true); com a
                API em falha mantém-se o comportamento legado. */}
            {available === true && (
              <ExamTrendCard licences={trendLicences} t={t} fmtDate={fmtDate} />
            )}
            <p className="text-sm text-[#64748b]">{t('pgEmpty')}</p>
          </>
        ) : null}

        {/* Histórico que só existe NESTE aparelho (anterior ao sync ou
            de mundos ainda não abertos depois dele): some daqui quando
            a mescla subir os scores pro servidor. */}
        {available !== null && localOnlyRows.length > 0 && (
          <div className="space-y-2">
            {hasServer && (
              <div className="text-xs font-semibold uppercase tracking-wide text-[#64748b]">
                {t('acnStudyTitle')}
              </div>
            )}
            <ul className="divide-y divide-[#eef1f5]">
              {localOnlyRows.map((r) => (
                <li key={r.key} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <span className="text-sm font-medium text-[#0d213f]">{licenceTitle(r.key)}</span>
                  <span className="text-xs text-[#64748b]">
                    {t('acnTestsTaken')}: <span className="text-[#0d213f]">{r.tests}</span>
                    {r.best !== null && (
                      <>
                        {' · '}
                        {t('acnBest')}: <span className="text-[#0d213f]">{Math.round(r.best)}%</span>
                      </>
                    )}
                    {r.latest !== null && (
                      <>
                        {' · '}
                        {t('acnLatest')}: <span className="text-[#0d213f]">{Math.round(r.latest)}%</span>
                      </>
                    )}
                    {r.practiced > 0 && (
                      <>
                        {' · '}
                        {t('acnQuestionsPracticed')}:{' '}
                        <span className="text-[#0d213f]">{r.practiced}</span>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#64748b]">{t('acnStudyDevice')}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
