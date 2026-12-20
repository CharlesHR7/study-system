// English for Mechanics — drill ouve-e-repete + repetição espaçada (19/dez/2026)
// Desenho: no fim de cada lição o aluno ouve e repete cada chunk, a
// transcrição (Web Speech API, no navegador, sem custo/chave) é comparada
// palavra a palavra, e cada chunk entra na fila de revisão espaçada:
// acertou sobe de caixa (1→3→7→14→30 dias), travou volta para amanhã.
// Estado em localStorage (sem tabela nova/SQL); sincronização entre
// aparelhos fica para quando houver tabela própria aprovada.
export const SRS_KEY = 'hangar-english-srs-v1';
export const SRS_INTERVALS = [1, 3, 7, 14, 30]; // dias por caixa 0..4
export type SrsCard = { id: string; lesson: number; en: string; pt: string; box: number; due: string; reps: number };
export const norm = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

// Numeros falados = numeros escritos (Charles, 19/dez/2026: "two = 2,
// todos os numeros"): a transcricao devolve "2" quando o chunk diz
// "two" (ou o contrario) e a palavra caia em "to polish" mesmo dita
// certa. normSpeech canoniza os DOIS lados para digitos: cardinais,
// compostos (twenty-one = 21), centenas/milhares (one hundred twenty
// three = 123, two thousand twenty-six = 2026), ordinais (first =
// 1st, twenty-first = 21st), sequencias digito a digito (one two
// three = 123, double oh seven = 7), anos/horas em pares (twenty
// twenty-six = 2026, seven thirty = 7:30), decimais (three point
// five = 3.5) e percentagem (fifty percent = 50%). So a COMPARACAO
// usa isto; o id do cartao SRS continua com norm() para nao orfanar
// os cartoes ja guardados no aparelho do aluno.
const ONES: Record<string, number> = { zero: 0, oh: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 };
const TEENS: Record<string, number> = { ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 };
const TENS: Record<string, number> = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const ORDINALS: Record<string, number> = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17, eighteenth: 18, nineteenth: 19, twentieth: 20, thirtieth: 30, fortieth: 40, fiftieth: 50, sixtieth: 60, seventieth: 70, eightieth: 80, ninetieth: 90 };
const SCALES: Record<string, number> = { thousand: 1000, million: 1000000, billion: 1000000000 };
const ordinalSuffix = (n: number) => (n % 100 >= 11 && n % 100 <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th');
const isNumberWord = (t: string) => t in ONES || t in TEENS || t in TENS || t in ORDINALS || t in SCALES || t === 'hundred' || t === 'hundredth' || t === 'thousandth' || t === 'dozen';

// Le uma frase numerica a partir de tokens[i]; devolve o token
// canonico e quantos tokens consumiu, ou null se nao comeca numero.
function parseNumber(tokens: string[], i: number): { token: string; used: number } | null {
  const t = tokens[i];
  // Digitos ja escritos: 2, 21st, 3point5 (decimal protegido no normSpeech)
  const digit = t.match(/^(\d+)(?:point(\d+))?(st|nd|rd|th)?$/);
  if (digit) {
    const base = digit[2] ? `${Number(digit[1])}.${digit[2]}` : String(Number(digit[1]));
    return { token: digit[3] ? `${Number(digit[1])}${ordinalSuffix(Number(digit[1]))}` : base, used: 1 };
  }
  // double/triple + digito falado (double oh seven, triple five)
  if ((t === 'double' || t === 'triple') && tokens[i + 1] in ONES) {
    return { token: String(ONES[tokens[i + 1]]).repeat(t === 'double' ? 2 : 3), used: 2 };
  }
  const aScale = (t === 'a' || t === 'an') && (tokens[i + 1] === 'hundred' || tokens[i + 1] in SCALES || tokens[i + 1] === 'dozen');
  if (!isNumberWord(t) && !aScale) return null;

  let total = 0; let current = 0; let lastScale = 1; let ordinal = false;
  let j = i; let lastKind = ''; // ones|teens|tens|hundred|scale
  if (aScale) { current = 1; lastKind = 'ones'; j++; }
  while (j < tokens.length) {
    const w = tokens[j];
    if (w === 'and' && (lastKind === 'hundred' || lastKind === 'scale') && isNumberWord(tokens[j + 1] || '')) { j++; continue; }
    if (w === 'point' && j > i && (tokens[j + 1] in ONES || /^\d+$/.test(tokens[j + 1] || ''))) {
      // Decimal: three point one four = 3.14
      let frac = ''; j++;
      while (j < tokens.length && (tokens[j] in ONES || /^\d+$/.test(tokens[j]))) { frac += tokens[j] in ONES ? String(ONES[tokens[j]]) : tokens[j]; j++; }
      return { token: `${total + current}.${frac}`, used: j - i };
    }
    if (w in ORDINALS) {
      const v = ORDINALS[w];
      // twenty-first: as dezenas ja estao em current; first sozinho: current=0
      if (v < 20 && current % 100 !== 0 && lastKind !== 'tens') break;
      current += v; ordinal = true; j++; break;
    }
    if (w === 'hundredth' || w === 'thousandth') {
      current = (current || 1) * (w === 'hundredth' ? 100 : 1000); ordinal = true; j++; break;
    }
    if (w in ONES || w in TEENS) {
      // one two / twenty twenty: nao e composto, e sequencia — para aqui
      // e o merge de pares junta depois (one two three = 123).
      if (lastKind === 'ones' || lastKind === 'teens') break;
      current += w in ONES ? ONES[w] : TEENS[w]; lastKind = w in ONES ? 'ones' : 'teens'; j++; continue;
    }
    if (w in TENS) {
      if (current % 100 !== 0) break; // seven thirty = hora, nao composto
      current += TENS[w]; lastKind = 'tens'; j++; continue;
    }
    if (w === 'hundred') {
      if (lastKind === 'hundred' || current >= 100) break;
      current = (current || 1) * 100; lastKind = 'hundred'; j++; continue;
    }
    if (w === 'dozen') { current = (current || 1) * 12; j++; break; }
    if (w in SCALES) {
      if (SCALES[w] <= lastScale && total > 0) break;
      total += (current || 1) * SCALES[w]; current = 0; lastScale = SCALES[w]; lastKind = 'scale'; j++; continue;
    }
    break;
  }
  if (j === i) return null;
  const value = total + current;
  return { token: ordinal ? `${value}${ordinalSuffix(value)}` : String(value), used: j - i };
}

export type SpeechPart = { token: string; from: number; to: number };
// Canoniza uma lista de tokens ja normalizados; from/to sao indices
// na lista de entrada (o drill usa isto para pintar as palavras
// certas: "twenty one" sao duas palavras, um so numero).
export function normSpeechParts(tokens: string[]): SpeechPart[] {
  const parts: SpeechPart[] = [];
  for (let i = 0; i < tokens.length;) {
    const num = parseNumber(tokens, i);
    if (num) { parts.push({ token: num.token, from: i, to: i + num.used - 1 }); i += num.used; }
    else { parts.push({ token: tokens[i], from: i, to: i }); i++; }
  }
  // Pares/sequencias que o parser nao compoe: twenty twenty-six
  // (2026), seven thirty (7:30), one two three (123), 20 30, 1 2 3.
  // Junta inteiros vizinhos de ate 2 digitos por concatenacao.
  const merged: SpeechPart[] = [];
  for (const part of parts) {
    const prev = merged[merged.length - 1];
    if (prev && /^\d{1,2}$/.test(prev.token) && /^\d{1,2}$/.test(part.token) && prev.to + 1 === part.from) {
      prev.token = String(Number(prev.token + part.token)); prev.to = part.to;
    } else merged.push({ ...part });
  }
  return mergeSpelledAcronyms(merged);
}

// Siglas soletradas (Charles, 19/dez/2026: "FOD = f o d"): diz-se
// letra a letra, e a transcricao devolve "f o d" ou "eff oh dee"
// quando o chunk diz "FOD" — a sigla caia em "to polish" mesmo dita
// certa. Junta sequencias de letras/nomes de letras num token so
// (f o d = eff oh dee = fod; em ee el = mel; pee pee ee = ppe;
// ay oh gee = aog), sem tocar em frases normais: "I see you" e
// "where are you" nao viram sigla (see/you/are sao ambiguos e nao
// arrancam sequencia; e preciso pelo menos duas letras claras).
const LETTER_NAMES: Record<string, string> = { ay: 'a', bee: 'b', cee: 'c', dee: 'd', ee: 'e', eff: 'f', gee: 'g', aitch: 'h', eye: 'i', jay: 'j', kay: 'k', el: 'l', em: 'm', en: 'n', oh: 'o', pee: 'p', cue: 'q', ar: 'r', ess: 's', tee: 't', you: 'u', vee: 'v', ex: 'x', why: 'y', zee: 'z', zed: 'z' };
const CLEAR_LETTER_NAMES = new Set(['ay', 'cee', 'dee', 'ee', 'eff', 'gee', 'aitch', 'pee', 'ess', 'tee', 'vee', 'zee', 'zed', 'em', 'en', 'el']);
const letterOf = (t: string) => (/^[a-z]$/.test(t) ? t : t === '0' ? 'o' : LETTER_NAMES[t]);
function mergeSpelledAcronyms(parts: SpeechPart[]): SpeechPart[] {
  const out: SpeechPart[] = [];
  for (let i = 0; i < parts.length;) {
    // Sequencia candidata: letras soltas, nomes de letras, ou o "0"
    // em que o parser de numeros transformou o "oh".
    let j = i;
    while (j < parts.length && letterOf(parts[j].token) && (j === i || parts[j - 1].to + 1 === parts[j].from)) j++;
    const run = parts.slice(i, j);
    const pureLetters = run.every((p) => /^[a-z]$/.test(p.token));
    const clear = run.filter((p) => /^[a-z]$/.test(p.token) || CLEAR_LETTER_NAMES.has(p.token)).length;
    const starter = parts[i].token;
    const starterOk = CLEAR_LETTER_NAMES.has(starter) || (/^[a-z]$/.test(starter) && (pureLetters || (starter !== 'i' && starter !== 'a')));
    if (run.length >= 2 && clear >= 2 && starterOk) {
      out.push({ token: run.map((p) => letterOf(p.token)).join(''), from: run[0].from, to: run[run.length - 1].to });
      i = j;
    } else { out.push(parts[i]); i++; }
  }
  return out;
}
export const speechTokens = (s: string) =>
  norm(s.replace(/(\d)\.(\d)/g, '$1point$2').replace(/%/g, ' percent ')).split(' ').filter(Boolean);
export const normSpeech = (s: string) => normSpeechParts(speechTokens(s)).map((p) => p.token).join(' ');

// Chunk "usado" se aparece inteiro ou se ≥60% das palavras significativas
// aparecem na transcrição (fala real nunca sai igual ao texto).
// Numeros contam como significativos mesmo curtos ("gate 2").
export function chunkUsed(chunk: string, transcript: string): boolean {
  const c = normSpeech(chunk), t = ' ' + normSpeech(transcript) + ' ';
  if (!c) return false;
  if (t.includes(' ' + c + ' ') || t.trim().includes(c)) return true;
  const words = c.split(' ').filter((w) => w.length > 2 || /\d/.test(w));
  if (!words.length) return false;
  const hit = words.filter((w) => t.includes(' ' + w + ' ')).length;
  return hit / words.length >= 0.6;
}
export function nextDue(box: number, from = new Date()): string {
  const d = new Date(from); d.setDate(d.getDate() + SRS_INTERVALS[Math.min(box, SRS_INTERVALS.length - 1)]);
  return d.toISOString().slice(0, 10);
}
export function loadSrs(): SrsCard[] {
  try { return JSON.parse(localStorage.getItem(SRS_KEY) || '[]'); } catch { return []; }
}
export function saveSrs(cards: SrsCard[]) { try { localStorage.setItem(SRS_KEY, JSON.stringify(cards)); } catch {} }
// Grava o resultado do chunk: acertou sobe de caixa, travou volta à caixa 0.
export function recordMission(lesson: number, chunks: [string, string][], used: boolean[]): SrsCard[] {
  const cards = loadSrs();
  chunks.forEach(([en, pt], i) => {
    const id = `${lesson}:${norm(en)}`;
    const old = cards.find((c) => c.id === id);
    const box = used[i] ? Math.min((old?.box ?? 0) + (old ? 1 : 0), SRS_INTERVALS.length - 1) : 0;
    const card: SrsCard = { id, lesson, en, pt, box, due: nextDue(box), reps: (old?.reps ?? 0) + 1 };
    if (old) Object.assign(old, card); else cards.push(card);
  });
  saveSrs(cards); return cards;
}
export function gradeCard(id: string, knew: boolean): SrsCard[] {
  const cards = loadSrs(); const c = cards.find((x) => x.id === id);
  if (c) { c.box = knew ? Math.min(c.box + 1, SRS_INTERVALS.length - 1) : 0; c.due = nextDue(c.box); c.reps++; saveSrs(cards); }
  return cards;
}
export const dueCards = (cards: SrsCard[], today = new Date().toISOString().slice(0, 10)) =>
  cards.filter((c) => c.due <= today).sort((a, b) => a.due.localeCompare(b.due));
