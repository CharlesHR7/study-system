'use client';
import { useEffect, useRef, useState } from 'react';
import { chunkUsed, recordMission } from '@/lib/english-srs';
import RepeatDrill from './RepeatDrill';

// Missão de voz: grava 30–60s, transcreve no navegador (Web Speech API),
// mostra quais dos 5 chunks saíram da boca e agenda a revisão espaçada.
//
// Correção 19/dez/2026 (Charles gravou a lição 1 e não recebeu feedback):
// o feedback só aparecia se houvesse transcrição, e os erros do
// reconhecimento eram engolidos em silêncio — se a transcrição falhasse,
// o aluno ficava sem nada. Agora:
//  1. o feedback aparece SEMPRE ao parar (mesmo 0/5 sem transcrição);
//  2. erros de microfone/reconhecimento são mostrados em português;
//  3. a caixa "escreva o que você disse" fica sempre disponível ao parar,
//     e o placar recalcula ao digitar;
//  4. com transcrição suportada, NÃO gravamos áudio em paralelo —
//     MediaRecorder + SpeechRecognition disputando o microfone faz a
//     transcrição falhar em vários navegadores (principalmente Android);
//     a gravação para se ouvir fica para o navegador sem transcrição;
//  5. se o reconhecimento encerrar sozinho no meio (pausa na fala),
//     ele reinicia enquanto a missão estiver gravando, sem perder o
//     que já foi transcrito.
const SR_ERRORS: Record<string, string> = {
  'not-allowed': 'O navegador bloqueou o microfone. Toque no cadeado da barra de endereço, permita o microfone para hangar101.app e grave de novo.',
  'service-not-allowed': 'Este navegador não permite a transcrição de voz. Use o Chrome, ou grave e escreva abaixo o que você disse.',
  'audio-capture': 'Não encontrei microfone. Verifique se ele está conectado e permitido, e grave de novo.',
  'network': 'A transcrição precisa de internet e a conexão falhou. Verifique a rede e grave de novo, ou escreva abaixo o que você disse.',
  'no-speech': 'Não ouvi fala. Chegue mais perto do microfone e grave de novo, falando em inglês.',
  'language-not-supported': 'Este navegador não transcreve em inglês. Use o Chrome, ou escreva abaixo o que você disse.',
};

export default function VoiceMission({ lesson, mission, chunks }: { lesson: number; mission: string; chunks: [string, string][] }) {
  const [state, setState] = useState<'idle' | 'rec' | 'done'>('idle');
  const [transcript, setTranscript] = useState('');
  const [secs, setSecs] = useState(0);
  const [audioUrl, setAudioUrl] = useState('');
  const [supported, setSupported] = useState(true);
  const [error, setError] = useState('');
  const recRef = useRef<any>(null); const mrRef = useRef<any>(null); const timer = useRef<any>(null);
  const recordingRef = useRef(false); const finalRef = useRef(''); const recordedRef = useRef(false);
  const restartsRef = useRef(0);

  useEffect(() => { const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition; setSupported(!!SR); }, []);
  useEffect(() => () => { recordingRef.current = false; clearInterval(timer.current); try { recRef.current?.abort(); } catch {} try { mrRef.current?.stop(); } catch {} }, []);

  function startRecognition() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    const r = new SR(); r.lang = 'en-US'; r.continuous = true; r.interimResults = true;
    r.onresult = (e: any) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) finalRef.current = (finalRef.current + ' ' + res[0].transcript).trim();
        else interim += res[0].transcript;
      }
      setTranscript((finalRef.current + ' ' + interim).trim());
    };
    r.onerror = (e: any) => {
      const code = e?.error || '';
      if (code === 'aborted') return; // paramos nós mesmos
      if (SR_ERRORS[code]) setError(SR_ERRORS[code]);
      // 'no-speech'/'network' podem ser passageiros: o onend reinicia.
      if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture') recordingRef.current = false;
    };
    r.onend = () => {
      // Chrome encerra sozinho após pausa; enquanto gravando, reinicia.
      if (recordingRef.current && restartsRef.current < 20) {
        restartsRef.current++;
        try { r.start(); } catch { setTimeout(() => { if (recordingRef.current) startRecognition(); }, 300); }
      }
    };
    try { r.start(); } catch {}
    recRef.current = r;
  }

  async function start() {
    setTranscript(''); setAudioUrl(''); setSecs(0); setError('');
    finalRef.current = ''; recordedRef.current = false; restartsRef.current = 0;
    recordingRef.current = true; setState('rec');
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SR) {
      startRecognition();
    } else {
      // Sem transcrição: grava para o aluno se ouvir e escrever o que disse.
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mr = new MediaRecorder(stream); const parts: Blob[] = [];
        mr.ondataavailable = (e) => parts.push(e.data);
        mr.onstop = () => { setAudioUrl(URL.createObjectURL(new Blob(parts, { type: mr.mimeType }))); stream.getTracks().forEach((t) => t.stop()); };
        mr.start(); mrRef.current = mr;
      } catch {
        setError('O navegador bloqueou o microfone. Toque no cadeado da barra de endereço, permita o microfone para hangar101.app e grave de novo — ou escreva abaixo o que você diria.');
      }
    }
    clearInterval(timer.current);
    timer.current = setInterval(() => setSecs((s) => s + 1), 1000);
  }

  function stop() {
    recordingRef.current = false;
    clearInterval(timer.current);
    try { recRef.current?.stop(); } catch {}
    try { mrRef.current?.stop(); } catch {}
    setState('done');
  }
  useEffect(() => { if (state === 'rec' && secs >= 60) stop(); }, [secs, state]); // eslint-disable-line

  const used = chunks.map(([en]) => chunkUsed(en, transcript));
  const score = used.filter(Boolean).length;
  // Agenda a revisão uma vez por gravação, quando já há transcrição
  // (inclusive se ela chegar depois de parar, ou for digitada).
  useEffect(() => {
    if (state === 'done' && transcript.trim() && !recordedRef.current) {
      recordedRef.current = true;
      recordMission(lesson, chunks, chunks.map(([en]) => chunkUsed(en, transcript)));
    }
  }, [state, transcript]); // eslint-disable-line

  return (
    <div className="mt-3 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-4">
      <p className="font-bold text-[#0c1f3f]">🎙️ Missão de voz — fale, não leia</p>
      <p className="mt-1 text-slate-700">Responda à missão em voz alta, 30 a 60 segundos, usando os 5 chunks da lição. A casa transcreve e mostra quais chunks saíram da sua boca — os que faltarem voltam na revisão de amanhã.</p>
      <RepeatDrill chunks={chunks} />
      {!supported && <p className="mt-1 text-sm text-slate-600">Seu navegador não transcreve (use o Chrome). Grave mesmo assim, ouça-se e escreva abaixo o que você disse.</p>}
      {error && <p className="mt-2 rounded-xl bg-red-100 px-4 py-3 font-semibold text-red-900">⚠️ {error}</p>}
      <div className="mt-3 flex items-center gap-3">
        {state !== 'rec'
          ? <button onClick={start} className="rounded-full bg-orange-500 px-5 py-2 font-bold text-white">{state === 'done' ? 'Gravar de novo' : '● Gravar'}</button>
          : <button onClick={stop} className="rounded-full bg-red-600 px-5 py-2 font-bold text-white">■ Parar · {secs}s</button>}
        {audioUrl && <audio controls src={audioUrl} className="h-10" />}
      </div>
      {(state === 'rec' || transcript) && <p className="mt-3 rounded-xl bg-white px-4 py-3 text-slate-800">{transcript || 'Ouvindo… fale em inglês.'}</p>}
      {state === 'done' && (
        <div className="mt-3">
          {!transcript.trim() && !error && (
            <p className="rounded-xl bg-amber-100 px-4 py-3 font-semibold text-amber-900">Não consegui transcrever sua fala desta vez. Grave de novo (Chrome, microfone permitido, falando perto dele) ou escreva abaixo o que você disse — o feedback sai na hora.</p>
          )}
          <label className="mt-3 block text-sm font-semibold text-slate-700">O que você disse (pode corrigir ou escrever aqui):</label>
          <textarea value={transcript} onChange={(e) => setTranscript(e.target.value)} placeholder="Escreva aqui o que você disse…" className="mt-1 w-full rounded-xl border px-4 py-3" rows={3} />
          <p className="mt-3 font-extrabold text-[#0c1f3f]">{score}/5 chunks usados {score === 5 ? '— missão cumprida. 🏆' : score >= 3 ? '— quase. Repete os que faltaram em voz alta.' : '— volta ao shadowing e tenta de novo. Repetir é o método.'}</p>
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
