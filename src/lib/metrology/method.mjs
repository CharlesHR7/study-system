// Método Hangar — lógica pura (testável, sem DOM): exemplo anotado, fading de
// trás para frente, escada de dicas, domínio em 2 dias, diagnóstico, pacote
// diário e telemetria local. Mecanismo de aprendizagem, conteúdo nosso.

export function annotateSteps(ex, sheet) {
  const n = ex.steps.length;
  return ex.steps.map((text, i) => ({
    text,
    why: i === 0
      ? 'Porquê: é o dado que decide o resto — comece sempre por aqui.'
      : i === n - 1
        ? 'Porquê: feche conferindo sinal, casa decimal e unidade antes de registrar.'
        : `Porquê: um passo de cada vez, sem misturar casas — ${sheet ? sheet.method : 'siga a ordem da folha'}`,
  }));
}

// Backward fading: ex.2 falta o último passo, ex.3 faltam os dois últimos.
export function fadingFor(ex, index) {
  if (index === 0) return { shown: ex.steps.slice(), missing: 0, label: 'Quase igual ao exemplo — tente inferir antes de abrir a resolução' };
  if (index === 1) return { shown: ex.steps.slice(0, -1), missing: 1, label: 'Falta o último passo — ele é seu' };
  if (index === 2) return { shown: ex.steps.slice(0, -2), missing: 2, label: 'Faltam os dois últimos passos — eles são seus' };
  return { shown: [], missing: ex.steps.length, label: 'Sozinho' };
}

// Escada de dicas: pergunta → apontar o passo → exemplo paralelo → solução.
// Só o nível máximo (solução) retira o crédito de "sozinho".
export function hintLadder(sheet, ex, parallel, fmtFn) {
  const f = fmtFn || ((n) => String(n).replace('.', ','));
  return [
    { level: 1, title: 'Pergunta', body: `O que mudou em relação ao exemplo resolvido? Qual é o primeiro dado que entra? (${sheet.formula})` },
    { level: 2, title: 'Apontar o passo', body: `${ex.hint} Volte ao exemplo anotado e ache o passo equivalente — é o mesmo movimento, com números novos.` },
    { level: 3, title: 'Exemplo paralelo resolvido', body: parallel ? `${parallel.prompt} ${parallel.steps.join(' ')} Resposta do paralelo: ${f(parallel.answer)} ${parallel.unit}. Agora o seu, com os seus números.` : 'Gere um exemplo paralelo com números novos e estude o movimento.' },
    { level: 4, title: 'Solução (não conta como sozinho)', body: `${ex.steps.join(' ')} Resposta: ${f(ex.answer)} ${ex.unit}. Refaça no rascunho sem olhar para fechar a correção.` },
  ];
}

export function errorKindCounts(results) {
  const out = {};
  for (const r of results) if (!r.ok) out[r.kind] = (out[r.kind] || 0) + 1;
  return out;
}

// Domínio: 6/7 sozinho na 1ª tentativa em 2 dias diferentes, números novos.
export function recordQualifyingDay(prevDays, date, qualifies, freshSeed) {
  const days = [...new Set(prevDays || [])];
  const alreadyToday = days.includes(date);
  if (qualifies && freshSeed && !alreadyToday) days.push(date);
  return { days, alreadyToday, countedToday: qualifies && freshSeed && !alreadyToday, mastered: days.length >= 2 };
}

// Diagnóstico: partida um passo abaixo do limite (primeiro checkpoint falhado).
export function placementFromCheckpoints(checkpoints) {
  const failAt = checkpoints.findIndex((c) => !c.passed);
  if (failAt === -1) {
    const last = checkpoints[checkpoints.length - 1];
    return { startId: String(last.sheetId), passed: checkpoints.length, reason: 'Passou todos os checkpoints — confirme a partir do último nível, sem pular a confirmação.' };
  }
  if (failAt === 0) return { startId: String(checkpoints[0].sheetId), passed: 0, reason: 'O limite apareceu já no primeiro checkpoint — partida do início, fácil e sozinho.' };
  return {
    startId: String(Number(checkpoints[failAt].sheetId) - 1),
    passed: failAt,
    reason: `Limite no checkpoint da folha ${checkpoints[failAt].sheetId} — partida um passo abaixo, para começar acertando sozinho.`,
  };
}

// Pacote diário fechado (~20 min): revisões devidas + confirmação/reforço + 1 folha nova.
export function buildDailyPackage(sheets, states, today, placementStartId) {
  const st = (id) => states[id] || {};
  const items = [];
  const due = sheets.filter((sh) => st(sh.id).mastered && st(sh.id).due && st(sh.id).due <= today);
  if (due.length) {
    const take = due.slice(0, 4);
    items.push({ kind: 'review', sheetIds: take.map((s) => s.id), minutes: Math.max(2, take.length), label: `Revisão espaçada (${take.length} padrão${take.length > 1 ? 'ões' : ''})`, done: false });
  }
  const confirm = sheets.find((sh) => !st(sh.id).mastered && (st(sh.id).qualifyingDays || []).length === 1 && !(st(sh.id).qualifyingDays || []).includes(today));
  if (confirm) {
    items.push({ kind: 'confirm', sheetId: confirm.id, minutes: 10, label: `Confirmar domínio (dia 2): Folha ${confirm.id} · ${confirm.title}`, done: false });
  } else {
    const stuck = sheets.find((sh) => !st(sh.id).mastered && st(sh.id).attempts > 0 && (st(sh.id).lastSolo ?? 7) < 6);
    if (stuck) items.push({ kind: 'short', sheetId: stuck.id, minutes: 3, label: `Conjunto curto de reforço (5 itens): Folha ${stuck.id} · ${stuck.title}`, done: false });
    const placed = placementStartId ? sheets.find((sh) => sh.id === String(placementStartId) && !st(sh.id).mastered && !st(sh.id).attempts) : null;
    const next = placed || sheets.find((sh) => !st(sh.id).mastered && sh.id !== (stuck && stuck.id));
    if (next) items.push({ kind: 'new', sheetId: next.id, minutes: 10, label: `Folha nova: Folha ${next.id} · ${next.title}`, done: false });
  }
  if (!items.length) items.push({ kind: 'review', sheetIds: sheets.slice(-4).map((s) => s.id), minutes: 4, label: 'Revisão mista de manutenção', done: false });
  return { date: today, items, totalMinutes: items.reduce((a, i) => a + i.minutes, 0) };
}

// Telemetria local: folha com erro alto repetido = passo grande demais.
// Corrige-se o material (partir/reforçar), não o aluno.
export function summarizeTelemetry(events) {
  const bySheet = {};
  for (const e of events || []) {
    if (!e.sheetId || e.type === 'diagnostic') continue;
    const b = bySheet[e.sheetId] = bySheet[e.sheetId] || { sheetId: e.sheetId, attempts: 0, firstTotal: 0, firstSolo: 0, hints: 0, seconds: 0, errors: {} };
    b.attempts++;
    b.firstTotal += e.firstTotal ?? 0;
    b.firstSolo += e.firstSolo ?? 0;
    b.hints += e.hintLevelsUsed ?? 0;
    b.seconds += e.durationSec ?? 0;
    for (const [k, v] of Object.entries(e.errorKinds || {})) b.errors[k] = (b.errors[k] || 0) + v;
  }
  return Object.values(bySheet).map((b) => {
    const items = b.attempts * 10;
    const errorRate = items ? 1 - b.firstTotal / items : 0;
    return {
      ...b,
      errorRate: Math.round(errorRate * 100) / 100,
      avgSolo: b.attempts ? Math.round((b.firstSolo / b.attempts) * 10) / 10 : 0,
      avgSeconds: b.attempts ? Math.round(b.seconds / b.attempts) : 0,
      flag: b.attempts >= 2 && errorRate >= 0.4 ? 'passo-grande: partir a folha ou acrescentar conjunto curto' : null,
    };
  }).sort((a, b) => b.errorRate - a.errorRate);
}

// Tendência de tempo suave (nunca reprova por tempo): compara médias recentes.
export function timeTrend(times) {
  if (!times || times.length < 2) return 'sem tendência ainda';
  const first = times.slice(0, Math.ceil(times.length / 2));
  const last = times.slice(Math.ceil(times.length / 2));
  const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  if (!last.length) return 'sem tendência ainda';
  const d = avg(last) - avg(first);
  return d < -10 ? 'tempo caindo — fluência a chegar' : d > 10 ? 'tempo subindo — sem pressa, precisão primeiro' : 'tempo estável';
}
