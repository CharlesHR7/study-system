'use client';
import { useEffect, useRef, useState } from 'react';
import { norm } from '@/lib/english-srs';

// Drill "Say what you hear" (modelo CELPIP AI Coach, pedido do Charles
// 19/dez/2026): ouve a frase (chunk da lição), repete no microfone e
// recebe feedback palavra a palavra — verde = saiu, laranja = polir —
// com Words said / Pronunciation / Fluency e lista "Words to polish"
// com botão de ouvir cada palavra. Transcrição no navegador (Web Speech).
function speak(text: string, rate = 0.92) {
  try {
    const u = new SpeechSynthesisUtterance(text.replace(/\.\.\./g, ''));
    u.lang = 'en-US'; u.rate = rate;
    const v = speechSynthesis.getVoices().find((x) => x.lang.startsWith('en'));
    if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch {}
}

export default function RepeatDrill({ chunks }: { chunks: [string, string][] }) {
  const [idx, setIdx] = useState(0);
  const [combo, setCombo] = useState(0);
  const [rec, setRec] = useState(false);
  const [heard, setHeard] = useState('');
  const [done, setDone] = useState(false);
  const [conf, setConf] = useState(0);
  const [dur, setDur] = useState(0);
  const [typed, setTyped] = useState('');
  const [supported, setSupported] = useState(true);
  const recRef = useRef<any>(null); const startRef = useRef(0);
  const target = chunks[idx]?.[0] || '';
  useEffect(() => { const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition; setSupported(!!SR); }, []);
  useEffect(() => () => { try { recRef.current?.abort(); } catch {} }, []);

  const tWords = target.replace(/\.\.\./g, '').split(/\s+/).filter(Boolean);
  const saidWords = norm(heard).split(' ').filter(Boolean);
  // Casa em ordem: palavra-alvo verde se aparece na sequência dita.
  let pos = 0; const matched = tWords.map((w) => {
    const n = norm(w); const at = saidWords.indexOf(n, pos);
    if (at >= 0) { pos = at + 1; return true; } return false;
  });
  const hits = matched.filter(Boolean).length;
  const pct = tWords.length ? hits / tWords.length : 0;
  const pronunciation = Math.round(100 * pct * (conf ? 0.75 + 0.25 * conf : 1));
  const expected = Math.max(1.2, tWords.length / 2.2);
  const fluency = done ? Math.max(30, Math.min(100, Math.round(100 * pct * (dur ? Math.min(1, expected / Math.max(dur, expected * 0.6)) : 1)))) : 0;
  const polish = tWords.filter((_, i) => !matched[i]);

  function record() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    setHeard(''); setDone(false); setConf(0); setRec(true); startRef.current = Date.now();
    const r = new SR(); r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 1;
    r.onresult = (e: any) => {
      let t = ''; let c = 0;
      for (let i = 0; i < e.results.length; i++) { t += e.results[i][0].transcript + ' '; c = e.results[i][0].confidence || c; }
      setHeard(t.trim()); if (c) setConf(c);
    };
    r.onerror = () => {};
    r.onend = () => { setRec(false); setDur((Date.now() - startRef.current) / 1000); setDone(true); };
    try { r.start(); } catch { setRec(false); }
    recRef.current = r;
  }
  function stopRec() { try { recRef.current?.stop(); } catch {} }
  useEffect(() => { if (done && pct >= 0.8) setCombo((c) => c + 1); }, [done]); // eslint-disable-line
  function next() { setIdx((i) => (i + 1) % chunks.length); setHeard(''); setDone(false); setTyped(''); setConf(0); }

  return (
    <div className="mt-3 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-4">
      <div className="flex items-center justify-between text-sm font-bold text-slate-600">
        <span>SAY WHAT YOU HEAR · CHUNKS</span><span>{idx + 1} / {chunks.length} · Combo {combo}</span>
      </div>
      <p className="mt-1 font-extrabold text-[#0c1f3f]">{done ? (polish.length ? `Great job! ${polish.length} word${polish.length > 1 ? 's' : ''} to polish.` : 'Perfect — every word landed. 🏆') : 'Listen, then say the sentence.'}</p>

      {!done && (
        <div className="mt-3 rounded-2xl bg-white px-4 py-4 text-center">
          <button onClick={() => speak(target)} aria-label="Play the sentence" className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl text-white">🔊</button>
          <div className="mt-2 flex justify-center gap-2">
            <button onClick={() => speak(target)} className="rounded-full border px-4 py-1 font-semibold">Replay</button>
            <button onClick={() => speak(target, 0.62)} className="rounded-full border px-4 py-1 font-semibold">Slow</button>
          </div>
          <p className="mt-2 text-sm text-slate-500">{chunks[idx]?.[1]}</p>
        </div>
      )}

      {done && (
        <div className="mt-3">
          <div className="rounded-2xl bg-white px-4 py-4">
            <p className="flex flex-wrap gap-1.5">
              {tWords.map((w, i) => (
                <span key={i} className={`rounded-lg px-2 py-1 font-semibold ${matched[i] ? 'bg-green-400 text-green-950' : 'bg-orange-200 text-orange-950 underline decoration-wavy decoration-orange-500'}`}>{w}</span>
              ))}
            </p>
            <p className="mt-3 text-sm text-slate-600"><b>What we heard</b><br />“{heard || '—'}”</p>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl bg-white px-2 py-3"><p className="text-xl font-extrabold">{hits}/{tWords.length}</p><p className="text-xs text-slate-500">Words said</p></div>
            <div className="rounded-2xl bg-white px-2 py-3"><p className="text-xl font-extrabold">{pronunciation}</p><p className="text-xs text-slate-500">Pronunciation</p></div>
            <div className="rounded-2xl bg-white px-2 py-3"><p className="text-xl font-extrabold">{fluency}</p><p className="text-xs text-slate-500">Fluency</p></div>
          </div>
          {polish.length > 0 && (
            <div className="mt-3">
              <p className="font-bold text-[#0c1f3f]">Words to polish</p>
              <ul className="mt-1 space-y-1.5">
                {polish.map((w, i) => (
                  <li key={i} className="flex items-center justify-between rounded-xl bg-white px-4 py-2 font-semibold">
                    {w}<button onClick={() => speak(w, 0.75)} aria-label={`Hear ${w}`} className="rounded-full border px-3 py-1">🔊</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {supported ? (
        <div className="mt-3 flex items-center gap-3">
          <button onClick={rec ? stopRec : record} aria-label="Start recording" className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-2xl text-white ${rec ? 'bg-red-600' : 'bg-green-500'}`}>🎙️</button>
          {done
            ? <button onClick={next} className="flex-1 rounded-full bg-slate-900 px-5 py-3 font-bold text-white">Next sentence</button>
            : <p className="text-sm text-slate-600">{rec ? `Ouvindo… ${heard || 'fale agora.'}` : 'Tap the microphone and say the sentence. Find a quiet place — background noise lowers the score.'}</p>}
        </div>
      ) : (
        <div className="mt-3 flex gap-2">
          <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Sem transcrição neste navegador: escreva o que você disse" className="flex-1 rounded-xl border px-4 py-2" />
          <button onClick={() => { setHeard(typed); setDone(true); }} className="rounded-full bg-slate-900 px-5 py-2 font-bold text-white">Conferir</button>
          {done && <button onClick={next} className="rounded-full border px-4 py-2 font-bold">Next</button>}
        </div>
      )}
      {!done && <button onClick={next} className="mt-3 w-full rounded-full bg-white px-5 py-2 font-semibold text-slate-600">Skip</button>}
    </div>
  );
}
