'use client';

import React from 'react';
import type { Hf1Diagram } from '@/lib/fam/hf1Media';

// Diagramas exatos do Human Factors One, desenhados pela casa a partir
// do texto das próprias lições (registo: lib/fam/hf1Media.ts). HTML/CSS
// na paleta da casa para os diagramas de caixas; SVG de viewBox fixo
// para os que pedem geometria (queijo suíço, intenção, linha do tempo,
// três passos atrás, ritmo circadiano, correntes de fatores, jackscrew).

const NAVY = '#0b1e3a';
const AMBER = '#b45309';

function Footer({ text }: { text: string }) {
  return (
    <div className="mt-3 rounded-[10px] bg-[#0b1e3a] px-4 py-2.5 text-[13px] font-semibold leading-snug text-white">
      {text}
    </div>
  );
}

function ColsDiagram({ d }: { d: Extract<Hf1Diagram, { kind: 'cols' }> }) {
  const n = d.cols.length;
  const grid =
    n === 2 ? 'sm:grid-cols-2' : n === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3';
  return (
    <div>
      <div className={`grid gap-2.5 ${grid}`}>
        {d.cols.map((c) => (
          <div key={c.title} className="rounded-[10px] border border-[#d7dee8] bg-[#f7f8fa] p-3">
            <div className="font-display text-[13px] font-extrabold uppercase tracking-wide text-[#0b1e3a]">
              {c.title}
            </div>
            <ul className="mt-1.5 space-y-1">
              {c.lines.map((l, i) => (
                <li key={i} className="text-[13px] leading-snug text-[#334155]">{l}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {d.footer && <Footer text={d.footer} />}
    </div>
  );
}

function StackDiagram({ d }: { d: Extract<Hf1Diagram, { kind: 'stack' }> }) {
  return (
    <div>
      <div className="space-y-2">
        {d.items.map((it, i) => (
          <React.Fragment key={it.title}>
            <div className="rounded-[10px] border border-[#d7dee8] bg-[#f7f8fa] p-3">
              <div className="font-display text-[13px] font-extrabold uppercase tracking-wide text-[#0b1e3a]">
                {it.title}
              </div>
              {it.lines?.map((l, j) => (
                <p key={j} className="mt-1 text-[13px] leading-snug text-[#334155]">{l}</p>
              ))}
            </div>
            {i < d.items.length - 1 && (
              <div className="flex justify-center text-[#b45309]" aria-hidden>
                <svg width="16" height="14" viewBox="0 0 16 14"><path d="M8 0v10M3 6l5 6 5-6" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      {d.footer && <Footer text={d.footer} />}
    </div>
  );
}

function StepsDiagram({ d }: { d: Extract<Hf1Diagram, { kind: 'steps' }> }) {
  return (
    <div>
      <ol className="space-y-2">
        {d.steps.map((s, i) => (
          <li key={s.title} className="flex items-start gap-3 rounded-[10px] border border-[#d7dee8] bg-[#f7f8fa] p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0b1e3a] font-display text-[13px] font-extrabold text-white">
              {i + 1}
            </span>
            <span>
              <span className="block font-display text-[13px] font-extrabold uppercase tracking-wide text-[#0b1e3a]">
                {s.title}
              </span>
              {s.sub && <span className="mt-0.5 block text-[13px] leading-snug text-[#334155]">{s.sub}</span>}
            </span>
          </li>
        ))}
      </ol>
      {d.footer && <Footer text={d.footer} />}
    </div>
  );
}

function GridDiagram({ d }: { d: Extract<Hf1Diagram, { kind: 'grid' }> }) {
  const many = d.items.length > 8;
  return (
    <div>
      <div className={`grid gap-2 ${many ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {d.items.map((it) => (
          <div
            key={it.n}
            className={`flex items-start gap-2.5 rounded-[10px] border p-3 ${
              it.here
                ? 'border-[#b45309] bg-[#fef3c7]'
                : 'border-[#d7dee8] bg-[#f7f8fa]'
            }`}
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-display text-[12px] font-extrabold text-white ${
                it.here ? 'bg-[#b45309]' : 'bg-[#0b1e3a]'
              }`}
            >
              {it.n}
            </span>
            <span className="text-[13px] font-semibold leading-snug text-[#0b1e3a]">{it.title}</span>
          </div>
        ))}
      </div>
      {many && (
        <p className="mt-2 text-[12px] font-semibold text-[#b45309]">
          Highlighted: the four factors this module teaches.
        </p>
      )}
      {d.footer && <Footer text={d.footer} />}
    </div>
  );
}

function IntentDiagram() {
  return (
    <svg viewBox="0 0 720 250" className="w-full" role="img" aria-label="The intent line: slips and mistakes are unintentional errors; a violation is intentional">
      <rect x="10" y="10" width="440" height="150" rx="12" fill="#f7f8fa" stroke="#d7dee8" />
      <text x="30" y="42" fontSize="15" fontWeight="800" fill={NAVY}>UNINTENTIONAL — ERROR</text>
      <rect x="30" y="58" width="195" height="82" rx="8" fill="#ffffff" stroke="#0b1e3a" />
      <text x="44" y="84" fontSize="14" fontWeight="800" fill={NAVY}>SLIP</text>
      <text x="44" y="106" fontSize="12.5" fill="#334155">Error in ACTION</text>
      <text x="44" y="126" fontSize="12.5" fill="#334155">Reads 26, torques 62</text>
      <rect x="240" y="58" width="195" height="82" rx="8" fill="#ffffff" stroke="#0b1e3a" />
      <text x="254" y="84" fontSize="14" fontWeight="800" fill={NAVY}>MISTAKE</text>
      <text x="254" y="106" fontSize="12.5" fill="#334155">Error in JUDGMENT</text>
      <text x="254" y="126" fontSize="12.5" fill="#334155">Selects the wrong work card</text>
      <line x1="470" y1="10" x2="470" y2="160" stroke={AMBER} strokeWidth="3" strokeDasharray="7 5" />
      <text x="478" y="30" fontSize="12" fontWeight="800" fill={AMBER}>THE INTENT LINE</text>
      <rect x="490" y="58" width="220" height="82" rx="8" fill="#fef3c7" stroke={AMBER} />
      <text x="504" y="84" fontSize="14" fontWeight="800" fill={AMBER}>VIOLATION</text>
      <text x="504" y="106" fontSize="12.5" fill="#334155">INTENTIONAL deviation</text>
      <text x="504" y="126" fontSize="12.5" fill="#334155">Knowingly departs from procedure</text>
      <text x="10" y="195" fontSize="13" fontWeight="700" fill={NAVY}>Errors are managed with design, training and visibility.</text>
      <text x="10" y="220" fontSize="13" fontWeight="700" fill={AMBER}>Violations are a conduct matter.</text>
      <text x="370" y="195" fontSize="13" fill="#334155">Human error is not avoidable —</text>
      <text x="370" y="220" fontSize="13" fill="#334155">but it is manageable.</text>
    </svg>
  );
}

function TimelineDiagram() {
  return (
    <svg viewBox="0 0 720 210" className="w-full" role="img" aria-label="Latent error dormant for months, then the active error in a second">
      <line x1="20" y1="110" x2="700" y2="110" stroke="#94a3b8" strokeWidth="2" />
      <rect x="30" y="60" width="430" height="100" rx="10" fill="#fef3c7" stroke={AMBER} />
      <text x="50" y="90" fontSize="14" fontWeight="800" fill={AMBER}>LATENT ERROR — DORMANT</text>
      <text x="50" y="114" fontSize="12.5" fill="#334155">The broken ladder: it should have been replaced long before,</text>
      <text x="50" y="134" fontSize="12.5" fill="#334155">by someone, under some process that did not work.</text>
      <text x="50" y="180" fontSize="12" fontWeight="700" fill="#64748b">weeks · months · years</text>
      <circle cx="600" cy="110" r="10" fill={NAVY} />
      <rect x="520" y="18" width="180" height="52" rx="8" fill={NAVY} />
      <text x="610" y="40" fontSize="13" fontWeight="800" fill="#ffffff" textAnchor="middle">ACTIVE ERROR</text>
      <text x="610" y="59" fontSize="11.5" fill="#e2e8f0" textAnchor="middle">The fall — one second</text>
      <text x="520" y="180" fontSize="12" fontWeight="700" fill="#64748b">immediate · obvious</text>
    </svg>
  );
}

function ShelDiagram() {
  const box = (x: number, y: number, letter: string, title: string, lines: string[]) => (
    <g key={letter}>
      <rect x={x} y={y} width="240" height="86" rx="10" fill="#f7f8fa" stroke="#0b1e3a" />
      <text x={x + 16} y={y + 30} fontSize="15" fontWeight="800" fill={NAVY}>{letter} — {title}</text>
      {lines.map((l, i) => (
        <text key={i} x={x + 16} y={y + 52 + i * 18} fontSize="12" fill="#334155">{l}</text>
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 720 300" className="w-full" role="img" aria-label="SHEL model: Software, Hardware and Environment act on the Liveware — the human at the centre">
      {box(20, 20, 'S', 'Software', ['Procedures · card layout', 'Symbology · language · programs'])}
      {box(460, 20, 'H', 'Hardware', ['Machines · tooling', 'Location and accessibility'])}
      {box(240, 195, 'E', 'Environment', ['Temperature · humidity · sound', 'Light · time of day'])}
      <line x1="260" y1="80" x2="310" y2="120" stroke="#94a3b8" strokeWidth="2" />
      <line x1="460" y1="80" x2="410" y2="120" stroke="#94a3b8" strokeWidth="2" />
      <line x1="360" y1="195" x2="360" y2="168" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="360" cy="140" r="42" fill={NAVY} />
      <text x="360" y="136" fontSize="17" fontWeight="800" fill="#ffffff" textAnchor="middle">L</text>
      <text x="360" y="157" fontSize="11.5" fontWeight="700" fill="#fbbf24" textAnchor="middle">LIVEWARE</text>
      <text x="360" y="292" fontSize="12" fill="#64748b" textAnchor="middle">The human is the centre the other three act upon — one L, never “SHELL”.</text>
    </svg>
  );
}

function CheeseDiagram() {
  const slice = (x: number, holes: [number, number, number][]) => (
    <g key={x}>
      <rect x={x} y="30" width="52" height="150" rx="10" fill="#fde68a" stroke={AMBER} strokeWidth="1.5" />
      {holes.map(([cx, cy, r], i) => (
        <circle key={i} cx={x + cx} cy={cy} r={r} fill="#fffbeb" stroke={AMBER} />
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 720 230" className="w-full" role="img" aria-label="Swiss cheese model: an incident happens only when the holes in every slice align">
      <text x="20" y="22" fontSize="13" fontWeight="800" fill={NAVY}>HAZARD</text>
      {slice(90, [[26, 105, 13]])}
      {slice(210, [[26, 105, 11], [20, 55, 8]])}
      {slice(330, [[26, 105, 14], [30, 155, 8]])}
      {slice(450, [[26, 105, 12], [18, 60, 7]])}
      <line x1="30" y1="105" x2="660" y2="105" stroke="#dc2626" strokeWidth="3" />
      <path d="M660 105 l-14 -6 v12 z" fill="#dc2626" />
      <rect x="600" y="150" width="110" height="34" rx="8" fill="#dc2626" />
      <text x="655" y="172" fontSize="13" fontWeight="800" fill="#ffffff" textAnchor="middle">INCIDENT</text>
      <text x="116" y="205" fontSize="11.5" fill="#64748b">Procedures</text>
      <text x="228" y="205" fontSize="11.5" fill="#64748b">Supervision</text>
      <text x="340" y="205" fontSize="11.5" fill="#64748b">Checks</text>
      <text x="452" y="205" fontSize="11.5" fill="#64748b">The technician</text>
      <text x="20" y="52" fontSize="11.5" fill="#64748b">One hole alone does not produce the event. Alignment does.</text>
    </svg>
  );
}

function Back3Diagram() {
  const steps = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <svg viewBox="0 0 720 240" className="w-full" role="img" aria-label="After a distraction at step 6, go back three steps and resume from step 3">
      {steps.map((n, i) => (
        <g key={n}>
          <rect x={30 + i * 84} y="90" width="64" height="52" rx="8" fill={n === 3 ? NAVY : '#f7f8fa'} stroke={n === 6 ? '#dc2626' : '#0b1e3a'} strokeWidth={n === 6 ? 2.5 : 1.2} />
          <text x={62 + i * 84} y="122" fontSize="16" fontWeight="800" fill={n === 3 ? '#ffffff' : NAVY} textAnchor="middle">{n}</text>
        </g>
      ))}
      <text x="30" y="70" fontSize="12.5" fontWeight="700" fill="#64748b">THE PROCEDURE, STEP BY STEP — SIGN EACH STEP ONLY AFTER IT IS COMPLETED</text>
      <text x={62 + 5 * 84} y="168" fontSize="12.5" fontWeight="800" fill="#dc2626" textAnchor="middle">⚡ DISTRACTION</text>
      <path d="M 482 185 C 400 225, 250 225, 150 190" stroke={AMBER} strokeWidth="3" fill="none" markerEnd="url(#b3arrow)" />
      <defs>
        <marker id="b3arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L7 3 L0 6 z" fill={AMBER} />
        </marker>
      </defs>
      <text x="300" y="232" fontSize="13" fontWeight="800" fill={AMBER} textAnchor="middle">GO BACK THREE STEPS — AND RESUME FROM THERE</text>
      <text x="640" y="70" fontSize="12" fill="#64748b" textAnchor="end">≈15% of maintenance errors</text>
    </svg>
  );
}

function CircadianDiagram() {
  return (
    <svg viewBox="0 0 720 260" className="w-full" role="img" aria-label="Circadian rhythm over 24 hours: alertness rises and falls; avoid complex tasks at the bottom of the cycle">
      <rect x="430" y="30" width="180" height="150" fill="#fef3c7" opacity="0.7" />
      <line x1="50" y1="180" x2="690" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="50" y1="30" x2="50" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
      <path d="M50 90 C 150 40, 220 45, 300 80 C 380 115, 430 165, 520 168 C 600 170, 650 120, 690 95" stroke={NAVY} strokeWidth="3" fill="none" />
      <text x="60" y="24" fontSize="12" fontWeight="700" fill="#64748b">ALERTNESS / PERFORMANCE</text>
      {[0, 4, 8, 12, 16, 20, 24].map((h) => (
        <text key={h} x={50 + (h / 24) * 640} y="202" fontSize="12" fill="#64748b" textAnchor="middle">{String(h).padStart(2, '0')}:00</text>
      ))}
      <text x="520" y="200" fontSize="12.5" fontWeight="800" fill={AMBER} textAnchor="middle">THE BOTTOM OF THE CYCLE</text>
      <text x="520" y="222" fontSize="12" fill="#334155" textAnchor="middle">Avoid complex tasks here · have others check your work</text>
      <text x="50" y="245" fontSize="12.5" fontWeight="700" fill={NAVY}>The remedy: 8–9 hours of sleep, daily. Stimulants only rent alertness — the debt compounds.</text>
    </svg>
  );
}

function ChainsDiagram({ footer }: { footer: string }) {
  const chain = (y: number, from: string, verb: string, tos: string[]) => (
    <g key={from}>
      <rect x="20" y={y} width="150" height="40" rx="9" fill={NAVY} />
      <text x="95" y={y + 25} fontSize="13" fontWeight="800" fill="#ffffff" textAnchor="middle">{from}</text>
      <text x="255" y={y + 25} fontSize="12.5" fontStyle="italic" fill={AMBER} textAnchor="middle">{verb}</text>
      <line x1="172" y1={y + 20} x2="330" y2={y + 20} stroke={AMBER} strokeWidth="2" />
      {tos.map((t, i) => (
        <g key={t}>
          <rect x={345 + i * 185} y={y} width="175" height="40" rx="9" fill="#fef3c7" stroke={AMBER} />
          <text x={345 + i * 185 + 87} y={y + 25} fontSize="12" fontWeight="700" fill="#92400e" textAnchor="middle">{t}</text>
        </g>
      ))}
    </g>
  );
  return (
    <div>
      <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="The Dirty Dozen factors cause each other: pressure suppresses communication and assertiveness; norms license complacency and working from memory; fatigue and stress feed each other">
        {chain(10, 'PRESSURE', 'suppresses', ['Communication', 'Assertiveness'])}
        {chain(70, 'NORMS', 'license', ['Complacency', 'Working from memory'])}
        {chain(130, 'FATIGUE', 'feeds — and is fed by', ['Stress', 'Distraction strikes hardest'])}
      </svg>
      <Footer text={footer} />
    </div>
  );
}

function JackscrewDiagram() {
  return (
    <svg viewBox="0 0 720 270" className="w-full" role="img" aria-label="MD-83 jackscrew and acme nut: insufficient lubrication wore the nut threads away until the assembly failed">
      <rect x="60" y="40" width="330" height="190" rx="12" fill="#f7f8fa" stroke="#d7dee8" />
      <text x="80" y="68" fontSize="13" fontWeight="800" fill={NAVY}>THE JACKSCREW ASSEMBLY (MD-83 TRIM)</text>
      {/* screw */}
      <rect x="110" y="120" width="230" height="26" fill="#94a3b8" />
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1={122 + i * 20} y1="118" x2={110 + i * 20} y2="148" stroke="#64748b" strokeWidth="2" />
      ))}
      <text x="225" y="108" fontSize="12" fill="#334155" textAnchor="middle">Jackscrew — rotates, drives the stabilizer</text>
      {/* nut with worn threads */}
      <rect x="180" y="88" width="90" height="90" rx="8" fill="#fef3c7" stroke={AMBER} strokeWidth="2" />
      <text x="225" y="200" fontSize="12" fontWeight="700" fill={AMBER} textAnchor="middle">ACME NUT</text>
      <path d="M188 120 l14 10 M188 133 l14 10 M248 120 l-14 10 M248 133 l-14 10" stroke="#dc2626" strokeWidth="2" />
      <text x="225" y="222" fontSize="11.5" fill="#dc2626" textAnchor="middle">threads worn away</text>
      {/* grease path blocked */}
      <circle cx="330" cy="70" r="9" fill="#dc2626" />
      <text x="348" y="66" fontSize="12" fontWeight="700" fill="#dc2626">GREASE FITTING</text>
      <text x="348" y="84" fontSize="12" fill="#334155">passage plugged — lubrication never arrived</text>
      <line x1="330" y1="79" x2="290" y2="105" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 3" />
      {/* chain of failure */}
      <g fontSize="13">
        <rect x="430" y="50" width="270" height="44" rx="9" fill="#ffffff" stroke={NAVY} />
        <text x="448" y="77" fontWeight="800" fill={NAVY}>1 · Insufficient lubrication (OMISSION)</text>
        <rect x="430" y="108" width="270" height="44" rx="9" fill="#ffffff" stroke={NAVY} />
        <text x="448" y="135" fontWeight="800" fill={NAVY}>2 · Excessive wear — dormant, invisible</text>
        <rect x="430" y="166" width="270" height="44" rx="9" fill="#dc2626" />
        <text x="448" y="193" fontWeight="800" fill="#ffffff">3 · Thread failure → loss of pitch control</text>
      </g>
      <text x="60" y="258" fontSize="12.5" fontWeight="700" fill={NAVY}>Flight 261 (2000): CAA error 5 — failure to lubricate. A latent error in its purest industrial form.</text>
    </svg>
  );
}

export default function Hf1DiagramView({ diagram }: { diagram: Hf1Diagram }) {
  switch (diagram.kind) {
    case 'cols':
      return <ColsDiagram d={diagram} />;
    case 'stack':
      return <StackDiagram d={diagram} />;
    case 'steps':
      return <StepsDiagram d={diagram} />;
    case 'grid':
      return <GridDiagram d={diagram} />;
    case 'intent':
      return <IntentDiagram />;
    case 'timeline':
      return <TimelineDiagram />;
    case 'shel':
      return <ShelDiagram />;
    case 'cheese':
      return <CheeseDiagram />;
    case 'back3':
      return <Back3Diagram />;
    case 'circadian':
      return <CircadianDiagram />;
    case 'chains':
      return <ChainsDiagram footer={diagram.footer} />;
    case 'jackscrew':
      return <JackscrewDiagram />;
    default:
      return null;
  }
}
