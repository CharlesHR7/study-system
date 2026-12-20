'use client';
import { useEffect, useRef, useState } from 'react';
import { chunkUsed, recordMission } from '@/lib/english-srs';

// Missão de voz: grava 30–60s, transcreve no navegador (Web Speech API),
// mostra quais dos 5 chunks saíram da boca e agenda a revisão espaçada.
export default function VoiceMission({ lesson, mission, chunks }: { lesson: number; mission: string; chunks: [string, string][] }) {
  const [state, setState] = useState<'idle' | 'rec' | 'done'>('idle');
  const [transcript, setTranscript] = useState('');
  const [secs, setSecs] = useState(0);
  const [audioUrl, setAudioUrl] = useState('');
  const [supported, setSupported] = useState(true);
  const recRef = useRef<any>(null); const mrRef = useRef<any>(null); const timer = useRef<any>(null);

  useEffect(() => { const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition; setSupported(!!SR); }, []);

  async function start() {
    setTranscript(''); setAudioUrl(''); setSecs(0); setState('rec');
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SR) {
      const r = new SR(); r.lang = 'en-US'; r.continuous = true; r.interimResults = true;
      r.onresult = (e: any) => setTranscript(Array.from(e.results).map((x: any) => x[0].transcript).join(' '));
      r.onerror = () => {}; try { r.start(); } catch {} recRef.current = r;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream); const parts: Blob[] = [];
      mr.ondataavailable = (e) => parts.push(e.data);
      mr.onstop = () => { setAudioUrl(URL.createObjectURL(new Blob(parts, { type: mr.mimeType }))); stream.getTracks().forEach((t) => t.stop()); };
      mr.start(); mrRef.current = mr;
    } catch {}
    timer.current = setInterval(() => setSecs((s) => { if (s >= 59) { stop(); return 60; } return s + 1; }), 1000);
  }
  function stop() {
    clearInterval(timer.current);
    try { recRef.current?.stop(); } catch {} try { mrRef.current?.stop(); } catch {}
    setState('done');
  }
  const used = chunks.map(([en]) => chunkUsed(en, transcript));
  const score = used.filter(Boolean).length;
  useEffect(() => { if (state === 'done' && transcript.trim()) recordMission(lesson, chunks, used); }, [state]); // eslint-disable-line

  return (
    <div className="mt-3 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-4">
      <p className="font-bold text-[#0c1f3f]">🎙️ Missão de voz — fale, não leia</p>
      <p className="mt-1 text-slate-700">Responda à missão em voz alta, 30 a 60 segundos, usando os 5 chunks da lição. A casa transcreve e mostra quais chunks saíram da sua boca — os que faltarem voltam na revisão de amanhã.</p>
      {!supported && <p className="mt-1 text-sm text-slate-600">Seu navegador não transcreve (use o Chrome). Grave mesmo assim, ouça-se e escreva abaixo o que você disse.</p>}
      <div className="mt-3 flex items-center gap-3">
        {state !== 'rec'
          ? <button onClick={start} className="rounded-full bg-orange-500 px-5 py-2 font-bold text-white">{state === 'done' ? 'Gravar de novo' : '● Gravar'}</button>
          : <button onClick={stop} className="rounded-full bg-red-600 px-5 py-2 font-bold text-white">■ Parar · {secs}s</button>}
        {audioUrl && <audio controls src={audioUrl} className="h-10" />}
      </div>
      {(state === 'rec' || transcript) && <p className="mt-3 rounded-xl bg-white px-4 py-3 text-slate-800">{transcript || 'Ouvindo… fale em inglês.'}</p>}
      {state === 'done' && !supported && (
        <textarea value={transcript} onChange={(e) => setTranscript(e.target.value)} placeholder="Escreva aqui o que você disse…" className="mt-3 w-full rounded-xl border px-4 py-3" rows={3} />
      )}
      {state === 'done' && transcript.trim() && (
        <div className="mt-3">
          <p className="font-extrabold text-[#0c1f3f]">{score}/5 chunks usados {score === 5 ? '— missão cumprida. 🏆' : score >= 3 ? '— quase. Repete os que faltaram em voz alta.' : '— volta ao shadowing e tenta de novo. Repetir é o método.'}</p>
          <ul className="mt-2 space-y-1.5">
            {chunks.map(([en, pt], i) => (
              <li key={i} className={`rounded-xl px-4 py-2 ${used[i] ? 'bg-green-100 text-green-900' : 'bg-red-50 text-red-900'}`}>
                {used[i] ? '✓' : '✗ faltou:'} <b>{en}</b> <span className="text-sm opacity-70">{pt}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-slate-600">Revisão espaçada agendada: chunk usado volta em 3–30 dias, chunk que faltou volta amanhã. A fila fica na página do curso, em “Revisão de hoje”.</p>
        </div>
      )}
    </div>
  );
}
