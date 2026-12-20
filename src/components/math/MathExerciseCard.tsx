'use client';
import type { MathCheckResult, MathExercise } from '@/lib/math/sheets.mjs';

// Cartão de exercício — porte do exCard vanilla: ex. 1 passo a passo,
// ex. 2 parcial (2 passos + lacuna), ex. 3 só dica, ex. 4–10 sozinho.
// A mãozinha some; no rascunho faz-se a conta, aqui digita-se só a
// solução.
export default function MathExerciseCard({
  ex,
  i,
  mode,
  value,
  onChange,
  result,
}: {
  ex: MathExercise;
  i: number;
  mode: 'sheet' | 'review';
  value: string;
  onChange: (v: string) => void;
  result?: MathCheckResult | null;
}) {
  const guided = mode === 'sheet' && i < 3;
  const kind =
    mode === 'review'
      ? 'Revisão'
      : i === 0
        ? 'Guiado · passo a passo — Guided'
        : i === 1
          ? 'Guiado · parcial — Guided'
          : i === 2
            ? 'Guiado · só dica — Hint only'
            : 'Sozinho — Solo';
  return (
    <article
      className={`rounded-[18px] border bg-white px-5 py-5 ${
        result ? (result.ok ? 'border-green-300' : 'border-red-300') : guided ? 'border-amber-200 bg-amber-50/40' : 'border-[#d7dee8]'
      }`}
    >
      <header className="mb-2 flex items-center gap-2.5">
        <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#0c1f3f] font-black text-white">
          {i + 1}
        </span>
        <span className="text-xs font-extrabold uppercase tracking-[0.1em] text-orange-700">{kind}</span>
      </header>
      <p className="mb-3 text-[17px] font-semibold text-slate-800">{ex.prompt}</p>
      {ex.svg ? (
        <div
          className="mb-3 overflow-x-auto rounded-xl border border-[#d7dee8] bg-white p-2.5 [&>svg]:mx-auto [&>svg]:h-auto [&>svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: ex.svg }}
        />
      ) : null}
      {mode === 'sheet' && i === 0 ? (
        <div className="mb-3 rounded-xl border border-[#d7dee8] bg-sky-50 px-4 py-3">
          <p className="font-extrabold text-[#0c1f3f]">Passo a passo — lê e depois digita a solução:</p>
          <ol className="mt-1 list-decimal space-y-2 pl-5 text-slate-700">
            {ex.steps.map((s, k) => (
              <li key={k}>
                {s
                  .split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú0-9(])/)
                  .map((frase, j) => (
                    <span key={j} className="block">
                      {frase}
                    </span>
                  ))}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
      {mode === 'sheet' && i === 1 ? (
        <div className="mb-3 rounded-xl border border-[#d7dee8] bg-sky-50 px-4 py-3">
          <p className="font-extrabold text-[#0c1f3f]">Começo guiado — complete você:</p>
          <ol className="mt-1 list-decimal space-y-2 pl-5 text-slate-700">
            {ex.steps.slice(0, 2).map((s, k) => (
              <li key={k}>
                {s
                  .split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú0-9(])/)
                  .map((frase, j) => (
                    <span key={j} className="block">
                      {frase}
                    </span>
                  ))}
              </li>
            ))}
            <li className="font-extrabold text-orange-700">
              … agora você: faça a conta no rascunho e digite a solução.
            </li>
          </ol>
        </div>
      ) : null}
      {mode === 'sheet' && i === 2 ? (
        <p className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-slate-700">
          💡 Dica: {ex.hint}
        </p>
      ) : null}
      <label className="flex flex-wrap items-center gap-2.5">
        <span className="text-sm font-extrabold uppercase tracking-wide text-slate-500">Solução · Solution</span>
        <input
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="só a solução · solution only"
          aria-label={`Solução do exercício ${i + 1}`}
          className="w-[200px] max-w-[60vw] rounded-xl border-2 border-[#d7dee8] px-3.5 py-2.5 text-lg font-bold text-[#0c1f3f] focus:border-[#0c1f3f] focus:outline-none"
        />
        <b className="text-[#0c1f3f]">{ex.unit}</b>
      </label>
      {result ? (
        <p
          className={`math-no-print mt-3 rounded-xl px-4 py-3 font-semibold ${
            result.ok ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}
        >
          {result.ok ? '✓ ' : '✗ '}
          {result.msg}
        </p>
      ) : null}
    </article>
  );
}
