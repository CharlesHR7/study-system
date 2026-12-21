'use client';

// src/components/study/ModuleAttemptRecords.tsx
//
// Registo das últimas tentativas DESTE módulo (dono, 21/dez/2026
// 13:12): dentro dos separadores Prática e Exame da página do
// módulo, a lista das sessões mais recentes com DATA e RESULTADO
// — "pra se ter métrica". No Exame, cada tentativa leva ainda o
// veredito face à nota de corte (Aprovado / Reprovado).
//
// Fonte ÚNICA: as sessões do payload de GET /api/progress (via
// useModuleProgress) — as mesmas linhas que a conta e os espaços
// mostram; nada é calculado nem guardado localmente aqui. A lista
// é a das mais recentes (o servidor limita as sessões por
// licença, os contadores não): quando o contador total é maior
// que o listado, o cartão diz que está a mostrar as mais
// recentes, sem prometer a lista inteira.

import React, { useMemo } from 'react';

import { useLang } from '@/lib/i18n';
import type { ProgressSessionRow } from '@/lib/progress';

export default function ModuleAttemptRecords({
  mode,
  sessions,
  totalCount,
  passMark,
}: {
  mode: 'practice' | 'test';
  /** Sessões deste módulo já filtradas pelo modo, mais recente primeiro. */
  sessions: ProgressSessionRow[];
  /** Contador total do modo (não limitado, do resumo do servidor). */
  totalCount: number;
  /** Nota de corte do exame deste módulo (só usada no modo teste). */
  passMark: number;
}) {
  const { t, lang } = useLang();

  const locale =
    lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr-CA' : 'en-CA';

  // Sessões: data + hora (várias sessões no mesmo dia distinguem-se).
  const fmtSession = useMemo(
    () =>
      (iso: string): string => {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '';
        return new Intl.DateTimeFormat(locale, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }).format(d);
      },
    [locale],
  );

  return (
    <div className="rounded-[26px] border border-[#d7dee8] bg-white p-5 shadow-sm">
      <h3 className="font-display text-base font-extrabold text-[#0d213f]">
        {mode === 'practice' ? t('mdAttemptsPractice') : t('mdAttemptsExam')}
      </h3>
      {sessions.length < totalCount && (
        <p className="mt-1 text-[11px] text-[#64748b]">{t('mdPerfMostRecent')}</p>
      )}
      {sessions.length === 0 ? (
        <p className="mt-2 text-sm text-[#64748b]">{t('mdPerfNoRecent')}</p>
      ) : (
        <ul className="mt-2 divide-y divide-[#eef1f5]">
          {sessions.map((s) => {
            const passed = s.pct >= passMark;
            return (
              <li
                key={s.id}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2"
              >
                <span className="text-xs text-[#64748b]">{fmtSession(s.createdAt)}</span>
                {mode === 'practice' ? (
                  <span className="text-xs text-[#0d213f]">
                    <span className="font-semibold">{s.total}</span>{' '}
                    {t('mdPerfQuestionsWord')} · {s.correct} {t('mdPerfCorrectWord')} ·{' '}
                    <span className="font-semibold">{s.pct}%</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-xs text-[#0d213f]">
                    <span>
                      <span className="font-semibold">{s.pct}%</span> · {s.correct}/{s.total}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                        passed
                          ? 'border-emerald-600/30 bg-emerald-50 text-emerald-700'
                          : 'border-rose-600/30 bg-rose-50 text-rose-700'
                      }`}
                    >
                      {passed ? t('ltPassed') : t('mdNotPassed')}
                    </span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
