'use client';

/**
 * SheetFan — o leque de folhas reais que fecha a hero (Variante C
 * aprovada pelo dono, 20/dez/2026): 3 páginas desenhadas de verdade
 * (P05 págs. 1–2 das Study Sheets FAA e M2.3 do Math for Mechanics),
 * folheáveis por setas, clique no cartão do lado, dots ou arrastar.
 * As páginas são réplicas em escala das páginas aprovadas nos
 * mockups (conteúdo da casa); o esquema do magneto é um desenho
 * simplificado original da casa — o diagrama completo numerado vive
 * na folha P05. Textos das páginas: PT-BR e EN (master); o chrome do
 * leque segue o idioma do site (ES/FR veem as páginas em EN).
 */
import { useEffect, useRef, useState } from 'react';
import { useLang, type Lang } from '@/lib/i18n';

const CHROME: Record<Lang, { kicker: string; hint: string; prev: string; next: string; caps: [string, string, string] }> = {
  pt: {
    kicker: 'Folhas reais da casa',
    hint: 'Passe para folhear — são as páginas de verdade das Study Sheets, no formato desenhado',
    prev: 'Folha anterior',
    next: 'Próxima folha',
    caps: [
      'Folha P05 · Ignição: o essencial — página 1 de 2 · Powerplant FAA · handbook FAA-H-8083-32B',
      'Folha P05 · Ignição — página 2 de 2: o magneto por dentro, peça por peça · Powerplant FAA',
      'Folha M2.3 · Regra de três simples · Math for Mechanics · Nível 2 — Proporções',
    ],
  },
  en: {
    kicker: 'Real sheets from the house',
    hint: 'Swipe to leaf through — these are the actual Study Sheets pages, in the drawn format',
    prev: 'Previous sheet',
    next: 'Next sheet',
    caps: [
      'Sheet P05 · Ignition: the essentials — page 1 of 2 · FAA Powerplant · handbook FAA-H-8083-32B',
      'Sheet P05 · Ignition — page 2 of 2: the magneto inside, part by part · FAA Powerplant',
      'Sheet M2.3 · Simple rule of three · Math for Mechanics · Level 2 — Proportions',
    ],
  },
  es: {
    kicker: 'Hojas reales de la casa',
    hint: 'Desliza para hojear — son las páginas de verdad de las Study Sheets, en el formato dibujado',
    prev: 'Hoja anterior',
    next: 'Hoja siguiente',
    caps: [
      'Hoja P05 · Encendido: lo esencial — página 1 de 2 · Powerplant FAA · handbook FAA-H-8083-32B',
      'Hoja P05 · Encendido — página 2 de 2: el magneto por dentro, pieza por pieza · Powerplant FAA',
      'Hoja M2.3 · Regla de tres simple · Math for Mechanics · Nivel 2 — Proporciones',
    ],
  },
  fr: {
    kicker: 'De vraies fiches de la maison',
    hint: 'Faites défiler pour feuilleter — ce sont les vraies pages des Study Sheets, au format dessiné',
    prev: 'Fiche précédente',
    next: 'Fiche suivante',
    caps: [
      "Fiche P05 · Allumage : l'essentiel — page 1 sur 2 · Powerplant FAA · handbook FAA-H-8083-32B",
      'Fiche P05 · Allumage — page 2 sur 2 : le magnéto par dedans, pièce par pièce · Powerplant FAA',
      'Fiche M2.3 · Règle de trois simple · Math for Mechanics · Niveau 2 — Proportions',
    ],
  },
};

const FAN_CSS = `
.sfp-page{background:#fffdf7;color:#1e293b;font-family:'Public Sans',system-ui,sans-serif;width:1060px;padding:26px 28px 20px;border:1px solid #d9d3c3}
.sfp-phead{display:flex;gap:18px;border-bottom:3px solid #0b1e3a;padding-bottom:14px;margin-bottom:16px}
.sfp-code{background:#0b1e3a;color:#fff;font-family:Archivo,sans-serif;font-weight:900;font-size:30px;padding:10px 14px;border-radius:8px;text-align:center;line-height:1}
.sfp-code small{display:block;font-size:11px;letter-spacing:.12em;color:#fbbf24;margin-top:5px}
.sfp-modname{font-family:Archivo,sans-serif;font-weight:800;font-size:14px;color:#0b1e3a;text-align:center;margin-top:7px}
.sfp-ptitle{font-family:Archivo,sans-serif;font-weight:900;font-size:31px;color:#0b1e3a;margin:2px 0 5px;line-height:1.12}
.sfp-psyll{font-size:14.5px;color:#64748b;font-weight:600}
.sfp-lvl{display:inline-block;background:#fef3c7;color:#92400e;border:1px solid #f59e0b;border-radius:999px;font-size:11px;font-weight:800;letter-spacing:.07em;padding:2px 9px;margin-left:9px;vertical-align:2px}
.sfp-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
.sfp-grid2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.sfp-gridw{display:grid;grid-template-columns:1.5fr 1fr;gap:14px}
.sfp-col{display:flex;flex-direction:column;gap:14px}
.sfp-card{border:1.5px solid #e3ddcb;border-radius:10px;background:#fff;overflow:hidden}
.sfp-card-h{background:#0b1e3a;color:#fff;font-family:Archivo,sans-serif;font-weight:800;font-size:13.5px;letter-spacing:.1em;text-transform:uppercase;padding:8px 13px}
.sfp-card-b{padding:12px 14px;font-size:15px;line-height:1.55}
.sfp-card-b p{margin:0 0 9px}.sfp-card-b p:last-child{margin-bottom:0}
.sfp-card-b ul{margin:0;padding:0;list-style:none}
.sfp-card-b li{display:flex;gap:9px;margin-bottom:7px}
.sfp-card-b li:last-child{margin-bottom:0}
.sfp-dot{width:8px;height:8px;border-radius:50%;background:#f59e0b;flex:none;margin-top:7px}
.sfp-take{color:#b45309;font-weight:800}
.sfp-figure{border:1.5px solid #e3ddcb;border-radius:10px;background:#fff;overflow:hidden}
.sfp-figure img{width:100%;display:block}
.sfp-figcap{font-size:12.5px;color:#64748b;line-height:1.5;padding:9px 12px;border-top:1px solid #e3ddcb}
.sfp-hand{font-family:Caveat,cursive;font-size:21px;font-weight:700;color:#1d4ed8;line-height:1.25;padding:10px 14px 12px}
.sfp-numbers{display:flex;flex-wrap:wrap;gap:7px}
.sfp-num{font-family:'IBM Plex Mono',monospace;font-size:12.5px;font-weight:600;background:#fef3c7;border:1px solid #f59e0b;color:#92400e;border-radius:7px;padding:4px 9px}
.sfp-trap{border:2px solid #f59e0b;background:#fffbeb;border-radius:10px;padding:12px 14px}
.sfp-trap h4{margin:0 0 6px;font-family:Archivo,sans-serif;font-weight:900;font-size:16px;color:#92400e}
.sfp-trap p{margin:0;font-size:14.5px;line-height:1.55}
.sfp-takeaway{margin-top:16px;background:#0b1e3a;color:#fff;border-radius:9px;padding:13px 18px;font-size:16.5px;line-height:1.5}
.sfp-takeaway b{color:#fbbf24}
.sfp-pfoot{display:flex;align-items:center;gap:14px;margin-top:14px;border-top:1.5px solid #d9d3c3;padding-top:10px;font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:#64748b;letter-spacing:.05em}
.sfp-brand{font-family:Archivo,sans-serif;font-weight:900;letter-spacing:.12em;color:#0b1e3a;font-size:14px}
.sfp-brand span{color:#b45309}
.sfp-pnum{margin-left:auto;background:#0b1e3a;color:#fff;font-weight:700;border-radius:6px;padding:3px 10px;font-size:13px}
.sfp-legend{display:flex;flex-direction:column;gap:9px}
.sfp-li{display:flex;gap:10px;font-size:14.5px;line-height:1.5}
.sfp-numb{flex:none;width:24px;height:24px;border-radius:50%;background:#b45309;color:#fff;font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center;margin-top:1px}
`;

function MagnetoSchematic() {
  const seal = (x: number, y: number, n: number) => (
    <g key={n}>
      <circle cx={x} cy={y} r={11} fill="#b45309" stroke="#fff" strokeWidth={1.5} />
      <text x={x} y={y + 4} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700} fontFamily="IBM Plex Mono, monospace">
        {n}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="Magneto schematic" style={{ width: '100%', height: 'auto', background: '#081120', borderRadius: 8, display: 'block' }}>
      <circle cx={110} cy={110} r={42} fill="none" stroke="#e8eef7" strokeWidth={2.5} />
      <path d="M110 78 L122 110 L110 142 L98 110 Z" fill="#f59e0b" />
      {seal(110, 40, 1)}
      <rect x={185} y={70} width={110} height={26} rx={5} fill="none" stroke="#e8eef7" strokeWidth={2} />
      <path d="M190 83 h100 M196 76 v14 M208 76 v14 M220 76 v14 M232 76 v14 M244 76 v14 M256 76 v14 M268 76 v14 M280 76 v14" stroke="#9db1cc" strokeWidth={1.4} />
      {seal(240, 45, 2)}
      <rect x={185} y={118} width={110} height={22} rx={5} fill="none" stroke="#f59e0b" strokeWidth={2} />
      <path d="M190 129 h100 M198 122 v14 M210 122 v14 M222 122 v14 M234 122 v14 M246 122 v14 M258 122 v14 M270 122 v14 M282 122 v14" stroke="#f59e0b" strokeWidth={1.2} />
      {seal(240, 165, 5)}
      <path d="M160 150 l22 18 l-22 18" fill="none" stroke="#e8eef7" strokeWidth={2.5} />
      <circle cx={150} cy={205} r={7} fill="#f59e0b" />
      {seal(120, 168, 3)}
      <rect x={196} y={196} width={16} height={34} rx={3} fill="none" stroke="#9db1cc" strokeWidth={2} />
      {seal(204, 252, 4)}
      <circle cx={400} cy={105} r={34} fill="none" stroke="#e8eef7" strokeWidth={2.5} />
      <circle cx={400} cy={105} r={6} fill="#f59e0b" />
      <path d="M400 71 v-14 M434 105 h14 M400 139 v14 M366 105 h-14" stroke="#9db1cc" strokeWidth={2} />
      {seal(400, 40, 6)}
      <path d="M448 105 h60 M508 92 v26 M502 105 h12" stroke="#e8eef7" strokeWidth={2} />
      <path d="M540 84 l7 14 h-14 z M540 126 l7 -14 h-14 z" fill="#f59e0b" />
      {seal(545, 160, 7)}
      <path d="M240 230 v30 h210" fill="none" stroke="#38bdf8" strokeWidth={2.5} strokeDasharray="6 4" />
      {seal(330, 262, 8)}
      <rect x={452} y={238} width={52} height={34} rx={6} fill="none" stroke="#e8eef7" strokeWidth={2.5} />
      <path d="M464 255 l28 -10" stroke="#f59e0b" strokeWidth={2.5} />
      {seal(478, 224, 9)}
      <path d="M478 272 v14 M462 286 h32 M468 292 h20 M474 298 h8" stroke="#e8eef7" strokeWidth={2.5} />
      {seal(530, 286, 10)}
      <path d="M152 110 h33 M295 83 h60 l30 -8 M295 129 h55 l22 22" stroke="#9db1cc" strokeWidth={1.6} fill="none" />
    </svg>
  );
}

function PageP05One({ en }: { en: boolean }) {
  return (
    <section className="sfp-page">
      <header className="sfp-phead">
        <div>
          <div className="sfp-code">P05<small>FAA · PPL</small></div>
          <div className="sfp-modname">Powerplant</div>
        </div>
        <div>
          <h3 className="sfp-ptitle">{en ? 'Ignition: the essentials' : 'Ignição: o essencial'}</h3>
          <div className="sfp-psyll">
            {en ? 'Reciprocating-engine ignition and starting · FAA-H-8083-32B' : 'Ignição e partida de motores alternativos · FAA-H-8083-32B'}
            <span className="sfp-lvl">{en ? 'FAA WRITTEN' : 'ESCRITA FAA'}</span>
          </div>
        </div>
      </header>
      <div className="sfp-grid">
        <div className="sfp-col">
          <div className="sfp-card">
            <div className="sfp-card-h">{en ? 'The idea' : 'A ideia'}</div>
            <div className="sfp-card-b">
              <p>
                {en ? (
                  <>Magnetos rarely ask for help. They are <b>self-contained</b>: they generate their own energy, no battery, and make the spark that lights the mixture in each cylinder.</>
                ) : (
                  <>Os magnetos raramente pedem ajuda. São <b>autossuficientes</b>: geram a própria energia, sem bateria, e fazem a faísca que acende a mistura em cada cilindro.</>
                )}
              </p>
              <p>
                {en ? (
                  <>Switching a magneto OFF is not &quot;cutting the power&quot;: it is <b>grounding the primary circuit</b> through the P-lead wire at the switch.</>
                ) : (
                  <>Desligar um magneto não é &quot;cortar a corrente&quot;: é <b>aterrar o circuito primário</b> pelo fio P (P-lead) através do interruptor.</>
                )}
              </p>
              <p className="sfp-take">{en ? '→ Master the spark path and you master the sheet.' : '→ Quem domina o caminho da faísca, domina a folha.'}</p>
            </div>
          </div>
          <div className="sfp-card">
            <div className="sfp-card-h">{en ? 'What it covers' : 'O que abrange'}</div>
            <div className="sfp-card-b">
              <ul>
                {(en
                  ? ['The magneto and the P-lead wire', 'E-gap: the position that rules the spark', 'Starting aids: impulse coupling, vibrator, booster', 'Plugs: hot/cold and reach', 'The magneto check and its numbers', 'Starter motor: duty cycle']
                  : ['O magneto e o fio P (P-lead)', 'E-gap: a posição que manda na faísca', 'Auxiliares de partida: impulso, vibrador, booster', 'Velas: quente/fria e alcance (reach)', 'Cheque de magnetos e os seus números', 'Motor de partida: ciclo de trabalho']
                ).map((li) => (
                  <li key={li}><span className="sfp-dot" /><span>{li}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="sfp-card">
            <div className="sfp-card-h">{en ? 'Why maintenance cares' : 'Por que a manutenção'}</div>
            <div className="sfp-card-b">
              <p>
                {en ? (
                  <>In 2009, in Camas (USA), a pilot was turning the propeller of a Beech A23-24 by hand — keys out, switches off — when <b>the engine started by itself</b> and the aircraft moved into another parked one.</>
                ) : (
                  <>Em 2009, em Camas (EUA), um piloto girava a hélice à mão de um Beech A23-24 — chaves fora, interruptores desligados — quando <b>o motor ligou sozinho</b> e o avião avançou contra outro estacionado.</>
                )}
              </p>
              <p>
                {en ? (
                  <>The NTSB found the cause: the left magneto&apos;s P-lead was <b>broken</b>. Without it, the switch grounds nothing — and the propeller becomes a trap.</>
                ) : (
                  <>O NTSB encontrou a causa: o P-lead do magneto esquerdo estava <b>partido</b>. Sem ele, o interruptor não aterra nada — e a hélice vira uma armadilha.</>
                )}
              </p>
            </div>
          </div>
        </div>
        <div className="sfp-col">
          <figure className="sfp-figure" style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/study-sheets-art/p05.jpg" alt="Magneto cutaway" />
            <figcaption className="sfp-figcap">
              {en
                ? 'The magneto in section: rotor, coils, breaker points and distributor. Original Hangar 101 illustration — the full numbering is on page 2.'
                : 'O magneto em corte: rotor, bobinas, platinados e distribuidor. Ilustração original Hangar 101 — a numeração completa está na página 2.'}
            </figcaption>
            <div className="sfp-hand">
              {en ? <>the magneto does NOT need the battery:<br />it makes its own spark ✎</> : <>o magneto NÃO precisa da bateria:<br />ele gera a própria faísca ✎</>}
            </div>
          </figure>
          <div className="sfp-card">
            <div className="sfp-card-h">{en ? 'The numbers' : 'Os números'}</div>
            <div className="sfp-card-b">
              <div className="sfp-numbers">
                {(en
                  ? ['check drop: 25–75 rpm', 'distributor = ½ crankshaft', 'starter: 1 min on · 1 min off', 'turbine: ignition in joules', 'pneumatic starter: 30–50 psi']
                  : ['queda no cheque: 25–75 rpm', 'distribuidor = ½ do virabrequim', 'starter: 1 min on · 1 min off', 'turbina: ignição em joules', 'starter pneumático: 30–50 psi']
                ).map((n) => (
                  <span key={n} className="sfp-num">{n}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="sfp-col">
          <div className="sfp-card">
            <div className="sfp-card-h">{en ? 'Where it goes wrong' : 'Onde dá errado'}</div>
            <div className="sfp-card-b">
              <ul>
                {(en
                  ? [
                      ['Broken P-lead:', ' the switch loses its ground and the magneto stays live in OFF.'],
                      ['Wrong E-gap:', ' weak or mistimed spark — the engine loses performance.'],
                      ['Worn points:', ' the opening changes, and with it the spark timing.'],
                      ['Wrong plug:', ' hot/cold swapped fouls or overheats the cylinder.'],
                    ]
                  : [
                      ['P-lead partido:', ' o interruptor perde a terra e o magneto fica vivo em OFF.'],
                      ['E-gap errado:', ' faísca fraca ou fora do ponto — o motor perde rendimento.'],
                      ['Platinados gastos:', ' a abertura muda, e com ela o instante da faísca.'],
                      ['Vela errada:', ' quente/fria trocada suja ou superaquece o cilindro.'],
                    ]
                ).map(([b, rest]) => (
                  <li key={b}><span className="sfp-dot" /><span><b>{b}</b>{rest}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="sfp-trap">
            <h4>{en ? 'Exam trap!' : 'Armadilha de exame!'}</h4>
            <p>
              {en ? (
                <>A broken wire ≠ switched off. On a magneto it is the opposite: <b>OFF works by grounding</b> the primary through the P-lead. Break the wire and the magneto stays <b>LIVE</b> with the switch OFF.</>
              ) : (
                <>Fio partido ≠ desligado. No magneto é o contrário: <b>OFF funciona aterrando</b> o primário pelo P-lead. Partido o fio, o magneto fica <b>VIVO</b> com a chave em OFF.</>
              )}
            </p>
          </div>
          <div className="sfp-card">
            <div className="sfp-card-h">{en ? 'The case in numbers' : 'O caso em números'}</div>
            <div className="sfp-card-b">
              <ul>
                {(en
                  ? ['22 Dec 2009 — Camas, Washington', 'Beech A23-24 · propeller turned by hand', 'Cause: left magneto P-lead broken', 'Source: NTSB WPR10LA091']
                  : ['22 dez 2009 — Camas, Washington', 'Beech A23-24 · hélice girada à mão', 'Causa: P-lead do magneto esquerdo partido', 'Fonte: NTSB WPR10LA091']
                ).map((li) => (
                  <li key={li}><span className="sfp-dot" /><span>{li}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="sfp-takeaway">
        {en ? (
          <>A magneto switches off by <b>grounding the primary</b> — a broken P-lead means a hot magneto, <b>always</b>.</>
        ) : (
          <>Magneto desliga-se <b>aterrando o primário</b> — P-lead partido = magneto quente, <b>sempre</b>.</>
        )}
      </div>
      <footer className="sfp-pfoot">
        <span className="sfp-brand">HANGAR <span>101</span></span>
        <span>{en ? 'FAA POWERPLANT · IGNITION AND STARTING — FAA-H-8083-32B SYLLABUS' : 'FAA POWERPLANT · IGNIÇÃO E PARTIDA — PROGRAMA FAA-H-8083-32B'}</span>
        <span className="sfp-pnum">1</span>
      </footer>
    </section>
  );
}

function PageP05Two({ en }: { en: boolean }) {
  const legend: Array<[string, string]> = en
    ? [
        ['Magnetic rotor', ' — turns with the engine and generates the flux that feeds the coils. No battery — the magneto is self-contained.'],
        ['Primary coil', ' — few turns, thick wire. This is the circuit the P-lead grounds to switch off.'],
        ['Breaker points', ' — open and close the primary; the instant they open is what fires the spark.'],
        ['Capacitor', ' — in parallel with the points: absorbs the arc and speeds up the flux collapse.'],
        ['Secondary coil', ' — many turns, thin wire: turns the flux collapse into high voltage.'],
        ['Distributor', ' — shares the high voltage among the cylinders, in firing order.'],
        ['Lead and plug', ' — carry the high voltage to the plug; the spark jumps between the electrodes.'],
        ['P-lead wire', ' — links the primary to the switch. It carries no high voltage and powers nothing — it only grounds.'],
        ['Ignition switch', ' — in OFF, it closes the P-lead to ground and kills the spark. In ON, it opens that path.'],
        ['Ground', ' — magneto case and engine structure: the common return of both circuits.'],
      ]
    : [
        ['Rotor magnético', ' — gira com o motor e gera o fluxo que alimenta as bobinas. Sem bateria — o magneto é autossuficiente.'],
        ['Bobina primária', ' — poucas voltas, fio grosso. É este circuito que o P-lead aterra para desligar.'],
        ['Platinados', ' — abrem e fecham o primário; o instante da abertura é o que dispara a faísca.'],
        ['Condensador', ' — em paralelo com os platinados: absorve o arco e acelera o colapso do fluxo.'],
        ['Bobina secundária', ' — muitas voltas, fio fino: transforma o colapso do fluxo em alta tensão.'],
        ['Distribuidor', ' — reparte a alta tensão pelos cilindros, na ordem de ignição.'],
        ['Cabo e vela', ' — levam a alta tensão até a vela; a faísca salta entre os eletrodos.'],
        ['Fio P (P-lead)', ' — liga o primário ao interruptor. Não carrega alta tensão nem alimenta nada — só aterra.'],
        ['Interruptor de ignição', ' — em OFF, fecha o P-lead para a terra e mata a faísca. Em ON, abre esse caminho.'],
        ['Terra / massa', ' — carcaça do magneto e estrutura do motor: o retorno comum dos dois circuitos.'],
      ];
  return (
    <section className="sfp-page">
      <header className="sfp-phead">
        <div>
          <div className="sfp-code">P05<small>FAA · PPL</small></div>
          <div className="sfp-modname">Powerplant</div>
        </div>
        <div>
          <h3 className="sfp-ptitle">{en ? 'The magneto inside' : 'O magneto por dentro'}</h3>
          <div className="sfp-psyll">
            {en ? 'Magneto schematic — primary, secondary and P-lead' : 'Esquema do magneto — primário, secundário e P-lead'}
            <span className="sfp-lvl">{en ? 'TECHNICAL DIAGRAM' : 'DIAGRAMA TÉCNICO'}</span>
          </div>
        </div>
      </header>
      <MagnetoSchematic />
      <div className="sfp-figcap" style={{ border: '1.5px solid #292524', borderTop: 'none', borderRadius: '0 0 6px 6px', background: '#fff', marginTop: -4 }}>
        {en
          ? 'The exact circuit: the primary (2) closes through the points (3), with the capacitor (4) in parallel; the P-lead (8) links the primary to the switch (9). The secondary (5) goes to the distributor (6) and the plug (7).'
          : 'O circuito exato: o primário (2) fecha pelos platinados (3), com o condensador (4) em paralelo; o P-lead (8) liga o primário ao interruptor (9). O secundário (5) vai ao distribuidor (6) e à vela (7).'}
      </div>
      <div className="sfp-gridw" style={{ marginTop: 14 }}>
        <div className="sfp-card">
          <div className="sfp-card-h">{en ? 'The parts, by number' : 'As peças, por número'}</div>
          <div className="sfp-card-b">
            <div className="sfp-legend">
              {legend.map(([b, rest], i) => (
                <div key={b} className="sfp-li">
                  <span className="sfp-numb">{i + 1}</span>
                  <span><b>{b}</b>{rest}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="sfp-col">
          <div className="sfp-card">
            <div className="sfp-card-h">{en ? 'How it works' : 'Como funciona'}</div>
            <div className="sfp-card-b">
              <p>
                {en
                  ? 'The rotor (1) turns and the flux crosses the primary coil (2). While the points (3) are closed, current flows and the field grows.'
                  : 'O rotor (1) gira e o fluxo atravessa a bobina primária (2). Enquanto os platinados (3) estão fechados, a corrente circula e o campo cresce.'}
              </p>
              <p>
                {en ? (
                  <>The instant the points <b>open</b> — the E-gap position — the flux collapses suddenly. That collapse induces the high voltage in the secondary (5) and fires the spark at the plug (7).</>
                ) : (
                  <>No instante em que os platinados <b>abrem</b> — a posição E-gap — o fluxo colapsa de repente. É esse colapso que induz a alta tensão no secundário (5) e dispara a faísca na vela (7).</>
                )}
              </p>
              <p>
                {en ? (
                  <>Switching off means stopping the collapse from becoming a spark: in OFF, the switch (9) grounds the primary through the P-lead (8), and the magneto goes silent. <b>Broken P-lead (✕): the switch loses its ground — and the magneto stays LIVE.</b></>
                ) : (
                  <>Desligar é impedir o colapso de virar faísca: em OFF, o interruptor (9) aterra o primário pelo P-lead (8), e o magneto fica mudo. <b>P-lead partido (✕): o interruptor perde a terra — e o magneto fica VIVO.</b></>
                )}
              </p>
            </div>
          </div>
          <div className="sfp-hand" style={{ padding: 0 }}>
            {en ? 'in OFF, the switch GROUNDS the primary — it does not "cut the power" ✎' : 'em OFF, o interruptor ATERRA o primário — não "corta a corrente" ✎'}
          </div>
          <div className="sfp-trap">
            <h4>{en ? 'Exam trap!' : 'Armadilha de exame!'}</h4>
            <p>
              {en ? (
                <><b>E-gap is a POSITION, not a gap:</b> it is where the rotor is when the points have just opened — a few degrees past neutral, the point of greatest flux change and the strongest spark.</>
              ) : (
                <><b>E-gap é POSIÇÃO, não folga:</b> é onde o rotor está quando os platinados acabaram de abrir — alguns graus após o neutro, o ponto de maior variação de fluxo e da faísca mais forte.</>
              )}
            </p>
          </div>
        </div>
      </div>
      <div className="sfp-takeaway">
        {en ? (
          <>The P-lead carries no high voltage — <b>it only grounds</b>. What rules the spark is the <b>opening of the points</b>.</>
        ) : (
          <>O P-lead não carrega alta tensão — <b>só aterra</b>. Quem manda na faísca é a <b>abertura dos platinados</b>.</>
        )}
      </div>
      <footer className="sfp-pfoot">
        <span className="sfp-brand">HANGAR <span>101</span></span>
        <span>{en ? 'FAA POWERPLANT · IGNITION AND STARTING — FAA-H-8083-32B SYLLABUS' : 'FAA POWERPLANT · IGNIÇÃO E PARTIDA — PROGRAMA FAA-H-8083-32B'}</span>
        <span className="sfp-pnum">2</span>
      </footer>
    </section>
  );
}

function PageM23({ en }: { en: boolean }) {
  return (
    <section className="sfp-page">
      <header className="sfp-phead">
        <div>
          <div className="sfp-code">M2.3<small>MATH</small></div>
          <div className="sfp-modname">Math for<br />Mechanics</div>
        </div>
        <div>
          <h3 className="sfp-ptitle">{en ? 'Simple rule of three' : 'Regra de três simples'}</h3>
          <div className="sfp-psyll">
            {en ? 'Level 2 · Proportions' : 'Nível 2 · Proporções'}
            <span className="sfp-lvl">{en ? 'SHEET 3 OF 14' : 'FOLHA 3 DE 14'}</span>
          </div>
        </div>
      </header>
      <div className="sfp-grid2">
        <div className="sfp-col">
          <div className="sfp-card">
            <div className="sfp-card-h">{en ? 'The idea' : 'A ideia'}</div>
            <div className="sfp-card-b">
              <p>
                {en ? (
                  <>If two quantities grow <strong>together</strong>, the ratio between them does not change. Knowing three values, the fourth shows up on its own.</>
                ) : (
                  <>Se duas grandezas crescem <strong>juntas</strong>, a razão entre elas não muda. Sabendo três valores, o quarto aparece sozinho.</>
                )}
              </p>
              <p className="sfp-take">
                {en ? '→ It is the same math as the oil mixture, the drawing scale and the fuel burn per hour.' : '→ É a mesma conta da mistura de óleo, da escala do desenho e do consumo por hora.'}
              </p>
            </div>
          </div>
          <div className="sfp-trap">
            <h4>{en ? 'Classic trap!' : 'Armadilha clássica!'}</h4>
            <p>
              {en
                ? 'Flipping the ratio halfway through the math. Always write the units above each number — if the units do not match, the ratio is upside down.'
                : 'Inverter a razão no meio da conta. Escreva sempre as unidades por cima de cada número — se as unidades não batem, a razão está ao contrário.'}
            </p>
          </div>
        </div>
        <div className="sfp-col">
          <div className="sfp-card">
            <div className="sfp-card-h">{en ? 'The numbers' : 'Os números'}</div>
            <div className="sfp-card-b">
              <p>
                <strong>{en ? 'Bench example:' : 'Exemplo da bancada:'}</strong>{' '}
                {en ? '4 L of mixture take 100 mL of oil. How many mL do 10 L take?' : '4 L de mistura levam 100 mL de óleo. Quantos mL levam 10 L?'}
              </p>
              <div className="sfp-numbers">
                {['4 L → 100 mL', '10 L → x', 'x = 100 × 10 ÷ 4', 'x = 250 mL'].map((n) => (
                  <span key={n} className="sfp-num">{n}</span>
                ))}
              </div>
              <div className="sfp-hand" style={{ padding: '10px 0 0' }}>
                {en ? 'ratio first, then the math — never the other way around ✎' : 'primeiro a razão, depois a conta — nunca ao contrário ✎'}
              </div>
            </div>
          </div>
          <div className="sfp-card">
            <div className="sfp-card-h">{en ? 'Why this is maintenance' : 'Por que isto é manutenção'}</div>
            <div className="sfp-card-b">
              <p>
                {en
                  ? 'Mixture ratio, torque with an extension, fuel burn per hour: the rule of three is the math a mechanic does without noticing.'
                  : 'Razão de mistura, torque por comprimento de extensão, consumo de combustível por hora: a regra de três é a conta que o mecânico faz sem perceber.'}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="sfp-takeaway">
        {en ? <>If the ratio is right, <b>the math comes out on its own</b></> : <>Se a razão está certa, <b>a conta sai sozinha</b></>}
      </div>
      <footer className="sfp-pfoot">
        <span className="sfp-brand">HANGAR <span>101</span></span>
        <span>{en ? 'MATH FOR MECHANICS · LEVEL 2 · HANGAR METHOD' : 'MATH FOR MECHANICS · NÍVEL 2 · MÉTODO HANGAR'}</span>
        <span className="sfp-pnum">3</span>
      </footer>
    </section>
  );
}

export default function SheetFan() {
  const { lang } = useLang();
  const chrome = CHROME[lang] ?? CHROME.en;
  const en = lang !== 'pt';
  const [cur, setCur] = useState(0);
  const [scale, setScale] = useState(0.6);
  const [viewH, setViewH] = useState(420);
  const wrapRef = useRef<HTMLDivElement>(null);
  const scopeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dragX = useRef<number | null>(null);
  const dragged = useRef(false);

  const N = 3;

  useEffect(() => {
    function fit() {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const cardW = Math.min(wrap.clientWidth * 0.86, 900);
      const s = cardW / 1060;
      setScale(s);
      let maxH = 0;
      scopeRefs.current.forEach((el) => {
        if (el) maxH = Math.max(maxH, Math.min(el.offsetHeight * s, 500));
      });
      if (maxH) setViewH(maxH);
    }
    fit();
    window.addEventListener('resize', fit);
    if (document.fonts?.ready) document.fonts.ready.then(() => fit());
    return () => window.removeEventListener('resize', fit);
  }, []);

  function go(i: number) {
    setCur(((i % N) + N) % N);
  }

  const pages = [
    <PageP05One key="p1" en={en} />,
    <PageP05Two key="p2" en={en} />,
    <PageM23 key="p3" en={en} />,
  ];

  return (
    <div className="mt-10">
      <style>{FAN_CSS}</style>
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#b45309]">
          {chrome.kicker}
        </span>
        <span className="text-[13px] font-semibold text-[#64748b]">{chrome.hint}</span>
      </div>
      <div ref={wrapRef} className="relative mt-3 select-none overflow-hidden">
        <div
          className="relative"
          style={{ height: viewH + 36 }}
          onPointerDown={(e) => {
            dragX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragX.current === null) return;
            const dx = e.clientX - dragX.current;
            dragX.current = null;
            if (Math.abs(dx) > 45) {
              dragged.current = true;
              go(cur + (dx < 0 ? 1 : -1));
              setTimeout(() => {
                dragged.current = false;
              }, 80);
            }
          }}
        >
          {pages.map((page, i) => {
            let off = i - cur;
            if (off < -1) off += N;
            if (off > 1) off -= N;
            return (
              <div
                key={i}
                onClick={() => {
                  if (!dragged.current && i !== cur) go(i);
                }}
                className="absolute left-1/2 top-3"
                style={{
                  width: `${Math.min(86, (900 / 1060) * 100)}%`,
                  maxWidth: 900,
                  height: viewH,
                  zIndex: off === 0 ? 30 : 20 - Math.abs(off),
                  opacity: off === 0 ? 1 : 0.94,
                  transform: `translateX(calc(-50% + ${off * 60}%)) rotate(${off * -7}deg) scale(${off === 0 ? 1 : 0.93})`,
                  transition: 'transform .45s cubic-bezier(.22,.8,.3,1)',
                  cursor: off === 0 ? 'default' : 'pointer',
                }}
              >
                <div className="absolute inset-0 overflow-hidden rounded-[10px] shadow-[0_18px_44px_rgba(11,30,58,0.28)]">
                  <div
                    ref={(el) => {
                      scopeRefs.current[i] = el;
                    }}
                    style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: 1060 }}
                  >
                    {page}
                  </div>
                </div>
                <span className="absolute -top-3 left-4 z-20 rounded-full bg-[#0b1e3a] px-3 py-1 font-mono text-[11px] font-bold text-white shadow">
                  {['P05 · Powerplant FAA', en ? 'P05 · page 2' : 'P05 · página 2', en ? 'M2.3 · Math for Mechanics' : 'M2.3 · Math for Mechanics'][i]}
                </span>
              </div>
            );
          })}
          <button
            type="button"
            aria-label={chrome.prev}
            onClick={() => go(cur - 1)}
            className="absolute left-1 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#d9d3c3] bg-white text-2xl font-bold text-[#0b1e3a] shadow-md"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label={chrome.next}
            onClick={() => go(cur + 1)}
            className="absolute right-1 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#d9d3c3] bg-white text-2xl font-bold text-[#0b1e3a] shadow-md"
          >
            ›
          </button>
        </div>
        <p className="mt-2 text-center text-[13px] font-semibold text-[#475569]" aria-live="polite">
          {chrome.caps[cur]}
        </p>
        <div className="mt-2 flex justify-center gap-2">
          {pages.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${chrome.next} ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2.5 w-2.5 rounded-full ${i === cur ? 'bg-[#b45309]' : 'bg-[#d9d3c3]'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
