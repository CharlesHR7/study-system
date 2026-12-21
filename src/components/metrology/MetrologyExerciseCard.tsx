'use client';
import { useState } from 'react';
import {
  fetchMetrologyHint,
  type MetrologyCheckResult,
  type MetrologyExerciseView,
  type MetrologyHintRung,
} from '@/lib/metrology/client';

// Cartão de exercício — método Hangar refinado (20/dez/2026), porte
// do app revisável: exemplo resolvido anotado abre a folha (fora do
// cartão); ex.1 quase idêntico (resolução anotada só depois de
// tentar inferir); ex.2 falta o último passo, ex.3 faltam os dois
// últimos (backward fading); ex.4–10 solo. Escada de dicas em
// qualquer exercício travado: pergunta → apontar o passo → exemplo
// paralelo resolvido → solução (dica máxima não conta como
// sozinho). Na correção, o certo fica trancado e só o errado se
// mexe, até 100%.
// Desde 21/dez/2026 os passos anotados/fading vêm na vista servida
// pela API e cada degrau da escada é pedido a /api/metrology/hint —
// o motor e as respostas vivem no servidor (auditoria, §2.3).
function StepText({ s }: { s: string }) {
  return (
    <>
      {s.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú0-9(])/).map((frase, j) => (
        <span key={j} className="block">{frase}</span>
      ))}
    </>
  );
}

export default function MetrologyExerciseCard({
  ex, i, mode, sheetLevel, value, onChange, result,
  hintTarget = null, hintLevel = 0, onHint, locked = false,
}: {
  ex: MetrologyExerciseView;
  i: number;
  mode: 'sheet' | 'review' | 'short' | 'diagnostic';
  sheetLevel?: string;
  value: string;
  onChange: (v: string) => void;
  result?: MetrologyCheckResult | null;
  hintTarget?: { sheetId: string; seed: string; index: number } | null;
  hintLevel?: number;
  onHint?: (level: number) => void;
  locked?: boolean;
}) {
  const [rungs, setRungs] = useState<MetrologyHintRung[]>([]);
  const [loadingHint, setLoadingHint] = useState(false);
  const guided = mode === 'sheet' && i < 3;
  const kind = mode === 'review' ? 'Revisão — solo'
    : mode === 'short' ? 'Conjunto curto · sozinho'
    : mode === 'diagnostic' ? `Diagnóstico · ${sheetLevel ?? ''}`
    : i === 0 ? 'Quase igual ao exemplo — Almost like the example'
    : i === 1 ? 'Falta o último passo — Last step is yours'
    : i === 2 ? 'Faltam os dois últimos passos — Last two steps are yours'
    : 'Sozinho — Solo';
  const fade = mode === 'sheet' ? ex.fade : null;
  const showLadder = !!onHint && !!hintTarget && mode !== 'diagnostic';

  async function nextHint() {
    if (!hintTarget || loadingHint) return;
    const level = rungs.length + 1;
    setLoadingHint(true);
    try {
      const rung = await fetchMetrologyHint(hintTarget.sheetId, hintTarget.seed, hintTarget.index, level);
      if (rung) {
        setRungs((r) => [...r, rung]);
        onHint?.(level);
      }
    } catch {
      // Sem rede/servidor: a escada fica onde está.
    } finally {
      setLoadingHint(false);
    }
  }

  return (
    <article className={`rounded-[20px] border bg-white px-5 py-5 ${result ? (result.ok ? 'border-green-300' : 'border-red-300') : guided ? 'border-amber-200 bg-amber-50/40' : 'border-[#d7dee8]'}`}>
      <header className="mb-2 flex items-center gap-2.5">
        <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#0b1e3a] font-display font-black text-white">{i + 1}</span>
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">{kind}</span>
        {locked ? <span className="text-xs font-bold text-green-700">✓ certo — trancado</span> : null}
      </header>
      <p className="mb-3 text-[17px] font-semibold text-slate-800">{ex.prompt}</p>
      {ex.svg ? (
        <div className="mb-3 overflow-x-auto rounded-xl border border-[#d7dee8] bg-white p-2.5 [&>svg]:mx-auto [&>svg]:h-auto [&>svg]:max-w-full" dangerouslySetInnerHTML={{ __html: ex.svg }} />
      ) : null}
      {mode === 'sheet' && i === 0 && ex.annotated ? (
        <details className="metrology-no-print mb-3 rounded-xl border border-[#d7dee8] bg-slate-50 px-4 py-3">
          <summary className="cursor-pointer font-extrabold text-[#0b1e3a]">
            Resolução anotada — abra só depois de tentar inferir
          </summary>
          <ol className="mt-1 list-decimal space-y-2 pl-5 text-slate-700">
            {ex.annotated.map((a, k) => (
              <li key={k}>
                <StepText s={a.text} />
                <small className="block text-slate-500">{a.why}</small>
              </li>
            ))}
          </ol>
        </details>
      ) : null}
      {mode === 'sheet' && (i === 1 || i === 2) && fade ? (
        <div className="mb-3 rounded-xl border border-[#d7dee8] bg-slate-50 px-4 py-3">
          <p className="font-extrabold text-[#0b1e3a]">{fade.label}:</p>
          <ol className="mt-1 list-decimal space-y-2 pl-5 text-slate-700">
            {fade.shown.map((s, k) => (<li key={k}><StepText s={s} /></li>))}
            {Array.from({ length: fade.missing }).map((_, k) => (
              <li key={`m${k}`} className="font-extrabold text-[#b45309]">
                … este passo é seu: faça no rascunho.
              </li>
            ))}
          </ol>
        </div>
      ) : null}
      {showLadder ? (
        <div className="metrology-no-print mb-3 space-y-2">
          {rungs.slice(0, hintLevel).map((rung) => (
            <div key={rung.level} className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-slate-700">
              <p className="font-extrabold text-[#0b1e3a]">💡 Dica {rung.level}/4 · {rung.title}</p>
              <p className="mt-0.5">{rung.body}</p>
            </div>
          ))}
          {hintLevel < 4 ? (
            <button type="button" onClick={nextHint} disabled={loadingHint} className="rounded-full border-2 border-amber-300 bg-white px-4 py-1.5 text-sm font-extrabold text-[#b45309] disabled:opacity-60">
              {loadingHint ? 'A trazer a ajuda…'
                : hintLevel === 0 ? 'Travei — ajuda aos poucos'
                : hintLevel === 1 ? 'Ainda travado — aponta o passo'
                : hintLevel === 2 ? 'Mostra um exemplo paralelo'
                : 'Mostra a solução (não conta solo)'}
            </button>
          ) : (
            <p className="text-sm font-semibold text-slate-500">dica máxima usada — este item não conta como sozinho</p>
          )}
        </div>
      ) : null}
      <label className="flex flex-wrap items-center gap-2.5">
        <span className="text-sm font-extrabold uppercase tracking-wide text-slate-500">Solução · Solution</span>
        <input inputMode="decimal" autoComplete="off" value={value} disabled={locked}
          onChange={(e) => onChange(e.target.value)}
          placeholder="só a solução · solution only"
          aria-label={`Solução do exercício ${i + 1}`}
          className="w-[200px] max-w-[60vw] rounded-xl border-2 border-[#d7dee8] px-3.5 py-2.5 text-lg font-bold text-[#0b1e3a] focus:border-[#0b1e3a] focus:outline-none disabled:bg-green-50 disabled:text-green-800" />
        <b className="text-[#0b1e3a]">{ex.unit}</b>
      </label>
      {result ? (
        result.ok ? (
          <div className="metrology-no-print mt-3 rounded-[12px] border border-emerald-200 bg-emerald-50 px-4 py-3">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-emerald-800">Por que está certa</div>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-emerald-900">✓ {result.msg}</p>
          </div>
        ) : result.kind === 'trap' ? (
          <div className="metrology-no-print mt-3 rounded-[12px] border-2 border-[#f59e0b] bg-[#fef3c7] px-4 py-3">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#92400e]">A armadilha</div>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-[#92400e]">✗ {result.msg}</p>
          </div>
        ) : (
          <p className="metrology-no-print mt-3 rounded-[12px] bg-red-100 px-4 py-3 font-semibold text-red-800">✗ {result.msg}</p>
        )
      ) : null}
    </article>
  );
}
