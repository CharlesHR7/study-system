'use client';
import { useEffect, useRef, useState } from 'react';
import { normSpeech, normSpeechParts, recordMission, speechTokens } from '@/lib/english-srs';
import { CHUNK_DONE_PCT, chunksDone, loadProgress, recordAttempt } from '@/lib/english-progress';

// Drill "Say what you hear" — layout igual ao modelo que o Charles
// mostrou (CELPIP AI Coach, 19/dez/2026): fundo azul claro, barra de
// progresso, cartão branco de ouvir (alto-falante verde grande +
// Replay/Slow), cartão branco de gravar (microfone verde GRANDE no
// centro — é ali que se aperta) e Skip largo em baixo. Feedback
// palavra a palavra: verde = saiu, laranja ondulado = polir, com
// Words said / Pronunciation / Fluency e "Words to polish".
// Transcrição no navegador (Web Speech API), sem custo nem chave.
// Cada tentativa alimenta o tracking de progresso + fila SRS
// (english-progress.ts). Sem microfone extra em baixo: o drill é
// o único passo falado da lição (Charles, 19/dez/2026).

function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-11 w-11" fill="currentColor" aria-hidden="true">
      <path d="M3 9v6h4l5 5V4L7 9H3z" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
function MicIcon({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-5a3.5 3.5 0 1 0-7 0v5A3.5 3.5 0 0 0 12 15z" />
      <path d="M5 11a7 7 0 0 0 14 0h-2a5 5 0 0 1-10 0H5zm6 7.9V22h2v-3.1a7 7 0 0 1-2 0z" />
    </svg>
  );
}

export default function RepeatDrill({ lesson, chunks, nextHref, nextLabel }: { lesson: number; chunks: [string, string][]; nextHref?: string; nextLabel?: string }) {
  const [idx, setIdx] = useState(0);
  const [combo, setCombo] = useState(0);
  const [rec, setRec] = useState(false);
  const [heard, setHeard] = useState('');
  const [done, setDone] = useState(false);
  const [conf, setConf] = useState(0);
  const [dur, setDur] = useState(0);
  const [typed, setTyped] = useState('');
  const [supported, setSupported] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(0);
  const [error, setError] = useState('');
  const [closed, setClosed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [savedChunks, setSavedChunks] = useState<number | null>(null);
  const [attempt, setAttempt] = useState(0);
  const recordedRef = useRef(false);
  const recRef = useRef<any>(null); const startRef = useRef(0);
  // Refs espelho: o onend do reconhecimento precisa do valor ATUAL
  // (o state capturado no closure pode estar velho).
  const heardRef = useRef(''); const errorRef = useRef('');
  // Sessao de gravacao paciente (Charles, 19/dez/2026 22:42: "estou
  // falando calmamente e ela encerra antes que eu possa terminar"):
  // sem continuous, o navegador encerra na primeira pausa/final. Agora
  // a sessao so termina quando ELE toca para parar, apos silencio
  // longo, ou no teto de seguranca — e se o navegador encerrar
  // sozinho no meio, reiniciamos e juntamos a transcricao.
  const wantStopRef = useRef(true);
  const timersRef = useRef<any[]>([]);
  const activeRecRef = useRef(false); const finishRef = useRef<(() => void) | null>(null);
  const target = chunks[idx]?.[0] || '';
  useEffect(() => { const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition; setSupported(!!SR); }, []);
  useEffect(() => () => { wantStopRef.current = true; timersRef.current.forEach((t) => clearTimeout(t)); try { recRef.current?.abort(); } catch {} try { speechSynthesis.cancel(); } catch {} }, []);
  // Pré-carrega a lista de vozes: no Chrome ela chega assíncrona, e sem
  // isto o primeiro toque caía na voz padrão (a robótica).
  useEffect(() => {
    try {
      speechSynthesis.getVoices();
      const warm = () => speechSynthesis.getVoices();
      speechSynthesis.addEventListener?.('voiceschanged', warm);
      return () => speechSynthesis.removeEventListener?.('voiceschanged', warm);
    } catch { return undefined; }
  }, []);

  // Voz natural (Charles, 19/dez/2026: "vozes muito robóticas"): antes
  // pegávamos a PRIMEIRA voz em inglês da lista — em geral a mais
  // robótica do sistema (David/eSpeak). Agora pontuamos as vozes:
  // neural/natural e as vozes boas conhecidas primeiro, en-US na
  // frente, e as robóticas conhecidas por último.
  function pickNaturalVoice() {
    const voices = speechSynthesis.getVoices().filter((x) => x.lang.toLowerCase().startsWith('en'));
    if (!voices.length) return undefined;
    const good = ['natural', 'neural', 'google us english', 'microsoft aria', 'microsoft jenny', 'microsoft guy', 'microsoft christopher', 'microsoft eric', 'samantha', 'alex', 'daniel', 'karen', 'moira', 'tessa', 'zira'];
    const robotic = ['espeak', 'microsoft david', 'david', 'fred', 'albert', 'zarvox', 'compact'];
    const score = (v: SpeechSynthesisVoice) => {
      const name = v.name.toLowerCase();
      let s = 0;
      good.forEach((g, i) => { if (name.includes(g)) s += 100 - i; });
      robotic.forEach((r) => { if (name.includes(r)) s -= 80; });
      if (v.lang.toLowerCase() === 'en-us') s += 20;
      else if (v.lang.toLowerCase().startsWith('en-ca')) s += 12;
      if (!v.localService) s += 10; // vozes online tendem a ser neurais
      if (v.default) s += 2;
      return s;
    };
    return [...voices].sort((a, b) => score(b) - score(a))[0];
  }

  function speak(text: string, rate = 0.95) {
    try {
      // Prosódia: "..." vira pausa de verdade e a frase ganha ponto
      // final — sem isto a voz lê tudo corrido, feito robô.
      let clean = text.replace(/\.\.\./g, ', ').replace(/\s+/g, ' ').trim();
      if (clean && !/[.!?]$/.test(clean)) clean += '.';
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'en-US'; u.rate = rate; u.pitch = 1; u.volume = 1;
      const v = pickNaturalVoice();
      if (v) { u.voice = v; u.lang = v.lang; }
      u.onstart = () => setPlaying(true);
      u.onend = () => setPlaying(false);
      u.onerror = () => setPlaying(false);
      speechSynthesis.cancel(); speechSynthesis.speak(u);
      setPlayed((p) => p + 1);
    } catch { setPlaying(false); }
  }

  const tWords = target.replace(/\.\.\./g, '').split(/\s+/).filter(Boolean);
  // Numeros: "two" dito certo pode vir transcrito "2" (e vice-versa)
  // — comparar na forma canonica (normSpeech: twenty-one = 21, first
  // = 1st, seven thirty = 7:30...), pintando TODAS as palavras do
  // numero composto quando ele sai. Charles, 19/dez/2026.
  const saidWords = normSpeech(heard).split(' ').filter(Boolean);
  const baseTokens: string[] = []; const tokenWord: number[] = [];
  tWords.forEach((w, wi) => speechTokens(w).forEach((t) => { baseTokens.push(t); tokenWord.push(wi); }));
  const matched = tWords.map(() => false);
  let pos = 0;
  for (const part of normSpeechParts(baseTokens)) {
    const at = saidWords.indexOf(part.token, pos);
    if (at >= 0) {
      pos = at + 1;
      for (let k = part.from; k <= part.to; k++) matched[tokenWord[k]] = true;
    }
  }
  const hits = matched.filter(Boolean).length;
  const pct = tWords.length ? hits / tWords.length : 0;
  const pronunciation = Math.round(100 * pct * (conf ? 0.75 + 0.25 * conf : 1));
  const expected = Math.max(1.2, tWords.length / 2.2);
  const fluency = done ? Math.max(30, Math.min(100, Math.round(100 * pct * (dur ? Math.min(1, expected / Math.max(dur, expected * 0.6)) : 1)))) : 0;
  const polish = tWords.filter((_, i) => !matched[i]);

  function record() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    try { speechSynthesis.cancel(); } catch {}
    // Repeticao (Charles, 19/dez/2026: "quando eu clico em gravar ele
    // puxa pra tela anterior o que acaba avacalhando; ja na repeticao
    // ele pode so seguir de onde esta"): regravar a partir do feedback
    // fica NO feedback — done continua true, o resultado anterior fica
    // visivel e o microfone so fica vermelho no lugar. Antes o
    // setDone(false) desmontava o feedback e voltava aos cartoes de
    // ouvir/gravar (tela anterior), com salto de scroll.
    const retry = done;
    const prevHeard = heard; const prevConf = conf;
    if (!retry) { setHeard(''); setDone(false); setConf(0); }
    setError(''); setRec(true); recordedRef.current = false; startRef.current = Date.now();
    heardRef.current = ''; errorRef.current = '';

    // Paciencia com quem fala calmamente (Charles, 19/dez/2026 22:42):
    // continuous + reinicio automatico se o navegador encerrar sozinho
    // numa pausa, juntando o que ja foi transcrito. A sessao termina
    // quando ele toca para parar, apos 3,5s de silencio depois da fala
    // (8s para comecar), ou no teto de 60s. Ajuste 19/dez/2026 22:48
    // (Charles: "agora ta paciente demais"): 8s/15s fazia esperar demais
    // pelo feedback; 3,5s ainda tolera pausa calma entre chunks, porque
    // cada palavra nova reinicia o relogio do silencio.
    const SILENCE_AFTER_SPEECH_MS = 3500;
    const SILENCE_BEFORE_SPEECH_MS = 8000;
    const MAX_RECORD_MS = 60000;
    wantStopRef.current = false;
    let base = ''; // transcricao consolidada das instancias anteriores
    let firstSpeechAt = 0; let lastSpeechAt = 0;
    let fatal = false; let fastFails = 0; let finished = false;

    const later = (fn: () => void, ms: number) => { const t = setTimeout(fn, ms); timersRef.current.push(t); return t; };
    const clearTimers = () => { timersRef.current.forEach((t) => clearTimeout(t)); timersRef.current = []; };
    const stopSession = () => { wantStopRef.current = true; if (activeRecRef.current) { try { recRef.current?.stop(); } catch {} } else finishRef.current?.(); };
    let silenceTimer: any = null;
    const armSilence = () => {
      if (silenceTimer) clearTimeout(silenceTimer);
      silenceTimer = later(stopSession, firstSpeechAt ? SILENCE_AFTER_SPEECH_MS : SILENCE_BEFORE_SPEECH_MS);
    };
    later(stopSession, MAX_RECORD_MS);
    armSilence();

    const finish = () => {
      if (finished) return; finished = true; activeRecRef.current = false;
      clearTimers();
      setRec(false);
      // Fluencia mede a janela de fala, nao a espera: quem fala
      // calmamente nao pode ser punido pelo silencio final.
      setDur(firstSpeechAt ? Math.max(0.8, (lastSpeechAt - firstSpeechAt) / 1000 + 1) : 0);
      // Correção 19/dez/2026 (Charles: "aperto no botão verde e já dá
      // sucesso antes de eu gravar"): feedback/sucesso SO depois de
      // fala real transcrita; sem fala, volta ao cartão de gravar com
      // o aviso visível — nunca sucesso vazio.
      if (heardRef.current.trim()) {
        setError(''); errorRef.current = '';
        setDone(true);
        setAttempt((a) => a + 1);
      } else if (retry) {
        // Sem fala na repeticao: o feedback anterior volta como estava
        // (nada se perde) e o aviso aparece no proprio feedback.
        heardRef.current = prevHeard; setHeard(prevHeard); setConf(prevConf);
        const msg = errorRef.current || 'Não ouvi fala. Toque no microfone e diga a frase em voz alta.';
        errorRef.current = msg; setError(msg);
      } else {
        setDone(false);
        const msg = errorRef.current || 'Não ouvi fala. Toque no microfone e diga a frase em voz alta.';
        errorRef.current = msg; setError(msg);
      }
    };

    finishRef.current = finish;
    const startInstance = () => {
      if (wantStopRef.current || finished) return;
      const instanceStart = Date.now();
      let spokeThisInstance = false;
      const r = new SR(); r.lang = 'en-US'; r.continuous = true; r.interimResults = true; r.maxAlternatives = 1;
      r.onresult = (e: any) => {
        let t = ''; let c = 0;
        for (let i = 0; i < e.results.length; i++) { t += e.results[i][0].transcript + ' '; c = e.results[i][0].confidence || c; }
        const full = `${base} ${t}`.replace(/\s+/g, ' ').trim();
        if (!full || full === heardRef.current) return; // repeticao do mesmo final nao reinicia o silencio
        spokeThisInstance = true;
        const now = Date.now();
        if (!firstSpeechAt) firstSpeechAt = now;
        lastSpeechAt = now;
        heardRef.current = full; setHeard(full); if (c) setConf(c);
        armSilence();
      };
      r.onerror = (e: any) => {
        const code = e?.error || '';
        if (code === 'not-allowed' || code === 'audio-capture' || code === 'service-not-allowed') {
          fatal = true;
          const msg = 'Microfone bloqueado. Permita o microfone para hangar101.app no cadeado da barra de endereço e tente de novo.';
          errorRef.current = msg; setError(msg);
        } else if (code === 'network') {
          // Pode ser transitorio: guardamos o aviso, mas o reinicio no
          // onend tenta de novo; so aparece se a sessao acabar sem fala.
          errorRef.current = 'A transcrição precisa de internet e a conexão falhou. Verifique a rede e tente de novo.';
        }
        // 'no-speech'/'aborted': normais numa pausa — nao sao erro para
        // o aluno enquanto a sessao continua viva.
      };
      r.onend = () => {
        activeRecRef.current = false;
        const elapsed = Date.now() - startRef.current;
        const silenceFor = Date.now() - (lastSpeechAt || startRef.current);
        const silenceLimit = firstSpeechAt ? SILENCE_AFTER_SPEECH_MS : SILENCE_BEFORE_SPEECH_MS;
        if (!wantStopRef.current && !fatal && elapsed < MAX_RECORD_MS && silenceFor < silenceLimit) {
          // O navegador encerrou sozinho no meio da frase: consolida o
          // que ja ouviu e reabre o microfone sem o aluno perceber.
          // Protecao contra loop: instancias que morrem instantaneas
          // sem fala contam como falha rapida; 3 seguidas encerram.
          if (Date.now() - instanceStart < 700 && !spokeThisInstance) fastFails += 1; else fastFails = 0;
          if (fastFails < 3) {
            base = heardRef.current;
            later(startInstance, 250);
            return;
          }
        }
        finish();
      };
      recRef.current = r; activeRecRef.current = true;
      try { r.start(); } catch { activeRecRef.current = false; later(startInstance, 400); }
    };
    startInstance();
  }
  function stopRec() { wantStopRef.current = true; timersRef.current.forEach((t) => clearTimeout(t)); timersRef.current = []; if (activeRecRef.current) { try { recRef.current?.stop(); } catch {} } else finishRef.current?.(); }
  useEffect(() => { if (done && pct >= 0.8) setCombo((c) => c + 1); }, [done, attempt]); // eslint-disable-line
  // Tracking (19/dez/2026): cada tentativa com fala real fica salva —
  // melhor nota do chunk, dia de prática, médias — e alimenta a fila SRS
  // (1x/dia por chunk: acertou ≥80% sobe de caixa, travou volta amanhã).
  // É isto que o aluno vê depois em "Meu progresso" na página do curso.
  useEffect(() => {
    if (!done || recordedRef.current || !heard.trim()) return;
    recordedRef.current = true;
    const { progress, srsToday } = recordAttempt(lesson, idx, pct, pronunciation, fluency);
    if (srsToday && chunks[idx]) recordMission(lesson, [chunks[idx]], [pct >= CHUNK_DONE_PCT]);
    setSavedChunks(chunksDone(progress.lessons[String(lesson)], chunks.length));
  }, [done, attempt]); // eslint-disable-line
  function go(nextIdx: number) {
    setIdx(nextIdx); setHeard(''); setDone(false); setTyped(''); setConf(0); setError(''); setPlayed(0); setSavedChunks(null); recordedRef.current = false;
    heardRef.current = ''; errorRef.current = '';
    // Como no modelo: a frase seguinte toca sozinha (o clique é o gesto).
    speak(chunks[nextIdx]?.[0] || '');
  }
  const next = () => { if (idx + 1 >= chunks.length) { setFinished(true); try { speechSynthesis.cancel(); } catch {} } else go(idx + 1); };
  const restart = () => { setFinished(false); setCombo(0); go(0); };

  if (closed) {
    return (
      <button onClick={() => setClosed(false)} className="mt-3 w-full rounded-[20px] bg-[#0b1e3a] px-5 py-3 font-bold text-white">
        🎧 Abrir drill — Say what you hear
      </button>
    );
  }

  if (finished) {
    const lp = typeof window !== 'undefined' ? loadProgress().lessons[String(lesson)] : undefined;
    const doneCount = chunksDone(lp, chunks.length);
    const complete = doneCount >= chunks.length;
    return (
      <div className="mt-3 rounded-[24px] bg-[#0b1e3a] px-4 py-6 text-center sm:px-6">
        <p className="text-4xl">{complete ? '🏆' : '💪'}</p>
        <p className="mt-2 font-display text-2xl font-black tracking-tight text-white">{complete ? 'Lição concluída!' : 'Drill terminado — quase lá.'}</p>
        <p className="mx-auto mt-1 max-w-md text-slate-200">
          {doneCount}/{chunks.length} chunks com 80% ou mais{complete ? ' — progresso salvo, lição marcada como feita.' : '. Repete os que faltaram para fechar a lição — progresso salvo.'}
          {' '}Os chunks voltam na revisão espaçada (1 → 3 → 7 → 14 → 30 dias).
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {nextHref && <a href={nextHref} className="rounded-full bg-amber-500 px-6 py-3 font-bold text-[#0b1e3a] hover:bg-amber-400">{nextLabel || 'Próxima lição →'}</a>}
          <a href="/app/english" className="rounded-full bg-white px-6 py-3 font-bold text-[#0b1e3a]">📈 Ver meu progresso</a>
          <button onClick={restart} className="rounded-full bg-white px-6 py-3 font-bold text-[#0b1e3a]">Refazer drill</button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3 rounded-[24px] bg-[#0b1e3a] px-4 py-4 [overflow-anchor:none] sm:px-6 sm:py-5">
      {/* Barra de progresso + combo, como no modelo */}
      <div className="flex items-center gap-2">
        <button onClick={() => setClosed(true)} aria-label="Close drills" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg font-bold text-slate-700 shadow-sm">✕</button>
        <div className="relative h-9 flex-1 overflow-hidden rounded-full bg-white shadow-sm">
          <div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: `${((idx + (done ? 1 : 0)) / chunks.length) * 100}%` }} />
          <span className="absolute inset-y-0 right-3 flex items-center text-sm font-bold text-slate-700">{idx + 1} / {chunks.length}</span>
        </div>
        <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-slate-700 shadow-sm">Combo {combo}</span>
      </div>

      <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">Say what you hear · Chunks</p>
      <p className="mt-1 font-display text-2xl font-black tracking-tight text-white sm:text-3xl">
        {done
          ? (!polish.length
              ? 'Perfect — every word landed. 🏆'
              : pct >= 0.8
                ? `Great job! ${polish.length} word${polish.length > 1 ? 's' : ''} to polish.`
                : pct >= 0.5
                  ? `Good — ${polish.length} word${polish.length > 1 ? 's' : ''} to polish.`
                  : `Keep going — ${polish.length} word${polish.length > 1 ? 's' : ''} to polish. Try again.`)
          : 'Listen, then say the sentence.'}
      </p>

      {!done && (
        <>
          {/* Cartão de ouvir */}
          <div className="mt-4 rounded-[20px] bg-white px-4 py-7 text-center shadow-sm">
            <button onClick={() => speak(target)} aria-label="Play the sentence again" className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-amber-500 text-[#0b1e3a] shadow-md transition active:scale-95">
              <SpeakerIcon />
            </button>
            <div className="mt-4 flex justify-center gap-2">
              <button onClick={() => speak(target)} className="rounded-full border-2 border-slate-200 px-5 py-1.5 font-semibold text-slate-700">Replay</button>
              <button onClick={() => speak(target, 0.72)} className="rounded-full border-2 border-slate-200 px-5 py-1.5 font-semibold text-slate-700">Slow</button>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              {playing ? 'Playing…' : played ? `Played ${played} time${played > 1 ? 's' : ''}.` : 'Tap the speaker to listen.'}
            </p>
            {chunks[idx]?.[1] && <p className="mt-1 text-sm text-slate-400">{chunks[idx][1]}</p>}
          </div>

          {/* Cartão de gravar — microfone grande no centro, é aqui que se aperta */}
          <div className="mt-4 rounded-[20px] bg-white px-4 py-7 text-center shadow-sm">
            {supported ? (
              <>
                <button
                  onClick={rec ? stopRec : record}
                  aria-label={rec ? 'Stop recording' : 'Start recording'}
                  className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full text-white shadow-md transition active:scale-95 ${rec ? 'animate-pulse bg-red-600 ring-8 ring-red-200' : 'bg-amber-500'}`}
                >
                  <MicIcon />
                </button>
                <p className="mt-4 font-semibold text-slate-700">
                  {rec ? 'Listening… take your time, speak calmly. Tap to stop when you finish.' : 'Tap the microphone and say the sentence.'}
                </p>
                <p className="mt-1 text-sm text-slate-500">Find a quiet place. Background noise lowers the score.</p>
                {rec && heard && <p className="mt-2 text-slate-800">“{heard}”</p>}
              </>
            ) : (
              <>
                <p className="font-semibold text-slate-700">Este navegador não transcreve (use o Chrome). Escreva o que você disse:</p>
                <div className="mt-3 flex gap-2">
                  <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Escreva a frase que você ouviu…" className="flex-1 rounded-xl border px-4 py-2" />
                  <button onClick={() => { if (!typed.trim()) { setError('Escreva a frase que você disse antes de conferir.'); return; } heardRef.current = typed.trim(); setHeard(typed.trim()); setError(''); recordedRef.current = false; setDone(true); }} className="rounded-full bg-[#0b1e3a] px-5 py-2 font-bold text-white">Conferir</button>
                </div>
              </>
            )}
            {error && <p className="mt-3 rounded-xl bg-red-100 px-4 py-2 font-semibold text-red-900">⚠️ {error}</p>}
          </div>

          <button onClick={next} disabled={rec} className="mt-4 w-full rounded-2xl bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm disabled:opacity-40">Skip</button>
        </>
      )}

      {done && (
        <div className="mt-4">
          <div className="rounded-[20px] bg-white px-5 py-5 shadow-sm">
            <p className="flex flex-wrap gap-1.5">
              {tWords.map((w, i) => (
                <span key={i} className={`rounded-lg px-2 py-1 font-semibold ${matched[i] ? 'bg-green-400 text-green-950' : 'bg-amber-200 text-amber-950 underline decoration-wavy decoration-amber-500'}`}>{w}</span>
              ))}
            </p>
            <p className="mt-3 text-sm text-slate-600"><b>What we heard</b><br />“{heard || '—'}”</p>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl bg-white px-2 py-3 shadow-sm"><p className="text-xl font-extrabold">{hits}/{tWords.length}</p><p className="text-xs text-slate-500">Words said</p></div>
            <div className="rounded-2xl bg-white px-2 py-3 shadow-sm"><p className="text-xl font-extrabold">{pronunciation}</p><p className="text-xs text-slate-500">Pronunciation</p></div>
            <div className="rounded-2xl bg-white px-2 py-3 shadow-sm"><p className="text-xl font-extrabold">{fluency}</p><p className="text-xs text-slate-500">Fluency</p></div>
          </div>
          {polish.length > 0 && (
            <div className="mt-3">
              <p className="font-display font-extrabold text-white">Words to polish</p>
              <ul className="mt-1 space-y-1.5">
                {polish.map((w, i) => (
                  <li key={i} className="flex items-center justify-between rounded-xl bg-white px-4 py-2 font-semibold shadow-sm">
                    {w}
                    <button onClick={() => speak(w, 0.8)} aria-label={`Hear ${w}`} className="flex h-9 w-11 items-center justify-center rounded-xl bg-amber-100 text-slate-700">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z" /><path d="M16.5 8.5a5 5 0 0 1 0 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {savedChunks !== null && <p className="mt-3 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">✓ Progresso salvo — lição {lesson > 100 ? `entrevista ${lesson - 100}` : lesson}: {savedChunks}/{chunks.length} chunks feitos. Veja o total em “Meu progresso”, na página do curso.</p>}
          {/* Replay no feedback (Charles, 19/dez/2026: "não consigo
              voltar para escutar o áudio outra vez para ajustar minha
              fala") — ouvir a frase outra vez, normal ou devagar,
              ANTES de gravar de novo. Sem isto o aluno tinha de
              avançar ou gravar às cegas. */}
          <div className="mt-4 rounded-[20px] bg-white px-4 py-5 text-center shadow-sm">
            <p className="font-semibold text-slate-700">Ouça outra vez para ajustar a fala:</p>
            <button onClick={() => speak(target)} disabled={rec} aria-label="Replay the sentence" className="mx-auto mt-3 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500 text-[#0b1e3a] shadow-md transition active:scale-95 disabled:opacity-40">
              <SpeakerIcon />
            </button>
            <div className="mt-3 flex justify-center gap-2">
              <button onClick={() => speak(target)} disabled={rec} className="rounded-full border-2 border-slate-200 px-5 py-1.5 font-semibold text-slate-700 disabled:opacity-40">Replay</button>
              <button onClick={() => speak(target, 0.72)} disabled={rec} className="rounded-full border-2 border-slate-200 px-5 py-1.5 font-semibold text-slate-700 disabled:opacity-40">Slow</button>
            </div>
            <p className="mt-2 text-sm text-slate-500">{playing ? 'Playing…' : `Played ${played} time${played === 1 ? '' : 's'}.`}</p>
          </div>
          <p className="mt-4 text-sm text-slate-300">{rec ? 'Listening… take your time. Tap to stop when you finish.' : 'Tap the microphone to try again — you stay right here.'}</p>
          {error && <p className="mt-2 rounded-xl bg-red-100 px-4 py-2 font-semibold text-red-900">⚠️ {error}</p>}
          <div className="mt-2 flex items-center gap-3">
            <button onClick={rec ? stopRec : record} aria-label={rec ? 'Stop recording' : 'Start recording'} className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-white shadow-md transition active:scale-95 ${rec ? 'animate-pulse bg-red-600 ring-8 ring-red-200' : 'bg-amber-500'}`}>
              <MicIcon className="h-8 w-8" />
            </button>
            <button onClick={next} disabled={rec} className="flex-1 rounded-full bg-amber-500 px-5 py-4 font-bold text-[#0b1e3a] hover:bg-amber-400 disabled:opacity-40">Next sentence</button>
          </div>
        </div>
      )}
    </div>
  );
}
