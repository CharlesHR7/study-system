'use client';

/**
 * SheetFan — o leque de capas de folhas que fecha a hero (Variante C
 * aprovada pelo dono, 20/dez/2026; conteúdo FECHADO a 22/dez/2026).
 *
 * Até 22/dez/2026 o leque mostrava as páginas REAIS e legíveis da
 * folha P05 (págs. 1–2) e da folha M2.3 do Math — o corpo inteiro de
 * ensino (caso, nota, diagrama, armadilhas, exemplo resolvido) servido
 * ao visitante anónimo na homepage. A decisão do dono de 21–22/dez
 * ("sem folhas grátis também"; "a demo era só do banco que criou e um
 * curso, o Human Factors — o resto tudo pago") fechou isso: o leque
 * continua como vitrina do formato desenhado, mas cada página é agora
 * uma CAPA com cadeado — cabeçalho público da folha (código, título,
 * programa: os mesmos metadados da porta pública /study-sheets/[folha])
 * e o corpo substituído pelo estado trancado da casa, com a porta do
 * passe e a porta da demo. Nenhum texto de ensino da folha vive aqui.
 * Guarda permanente: scripts/test-public-demos.mjs.
 */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Lock } from 'lucide-react';
import { useLang, type Lang } from '@/lib/i18n';

const CHROME: Record<Lang, { kicker: string; hint: string; prev: string; next: string; caps: [string, string, string] }> = {
  pt: {
    kicker: 'As folhas da casa',
    hint: 'Folheie as capas — cada folha abre completa dentro do passe da licença',
    prev: 'Folha anterior',
    next: 'Próxima folha',
    caps: [
      'Folha P05 · Ignição: o essencial · Powerplant FAA · incluída no passe FAA',
      'Folha P05 · Ignição — o magneto por dentro · incluída no passe FAA',
      'Folha M2.3 · Regra de três simples · Math for Mechanics · abre com o passe do curso',
    ],
  },
  en: {
    kicker: 'The house sheets',
    hint: 'Leaf through the covers — every sheet opens in full inside its licence pass',
    prev: 'Previous sheet',
    next: 'Next sheet',
    caps: [
      'Sheet P05 · Ignition: the essentials · FAA Powerplant · included in the FAA pass',
      'Sheet P05 · Ignition — the magneto inside · included in the FAA pass',
      'Sheet M2.3 · Simple rule of three · Math for Mechanics · opens with the course pass',
    ],
  },
  es: {
    kicker: 'Las hojas de la casa',
    hint: 'Hojea las portadas — cada hoja se abre completa dentro del pase de la licencia',
    prev: 'Hoja anterior',
    next: 'Hoja siguiente',
    caps: [
      'Hoja P05 · Encendido: lo esencial · Powerplant FAA · incluida en el pase FAA',
      'Hoja P05 · Encendido — el magneto por dentro · incluida en el pase FAA',
      'Hoja M2.3 · Regla de tres simple · Math for Mechanics · se abre con el pase del curso',
    ],
  },
  fr: {
    kicker: 'Les fiches de la maison',
    hint: 'Feuilletez les couvertures — chaque fiche s’ouvre en entier dans le pass de la licence',
    prev: 'Fiche précédente',
    next: 'Fiche suivante',
    caps: [
      "Fiche P05 · Allumage : l'essentiel · Powerplant FAA · incluse dans le pass FAA",
      'Fiche P05 · Allumage — le magnéto par dedans · incluse dans le pass FAA',
      'Fiche M2.3 · Règle de trois simple · Math for Mechanics · s’ouvre avec le pass du cours',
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
.sfp-lock{min-height:430px;border:1.5px dashed #d9d3c3;border-radius:10px;background:repeating-linear-gradient(-45deg,#fffdf7 0 26px,#faf6ea 26px 52px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:34px 30px}
.sfp-lockicon{width:74px;height:74px;border-radius:50%;background:#0b1e3a;color:#fbbf24;display:flex;align-items:center;justify-content:center}
.sfp-locktitle{font-family:Archivo,sans-serif;font-weight:900;font-size:25px;color:#0b1e3a;margin:18px 0 8px}
.sfp-lockbody{font-size:15.5px;line-height:1.6;color:#64748b;max-width:56ch;margin:0}
.sfp-lockctas{display:flex;gap:12px;margin-top:22px;flex-wrap:wrap;justify-content:center}
.sfp-cta1{background:#0b1e3a;color:#fff;font-family:Archivo,sans-serif;font-weight:800;font-size:15px;border-radius:999px;padding:11px 22px;text-decoration:none}
.sfp-cta2{background:#fff;color:#0b1e3a;border:1.5px solid #0b1e3a;font-family:Archivo,sans-serif;font-weight:800;font-size:15px;border-radius:999px;padding:11px 22px;text-decoration:none}
.sfp-skel{display:flex;flex-direction:column;gap:10px;width:100%;max-width:640px;margin-top:26px}
.sfp-skel span{display:block;height:11px;border-radius:6px;background:#e9e2cf}
.sfp-pfoot{display:flex;align-items:center;gap:14px;margin-top:14px;border-top:1.5px solid #d9d3c3;padding-top:10px;font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:#64748b;letter-spacing:.05em}
.sfp-brand{font-family:Archivo,sans-serif;font-weight:900;letter-spacing:.12em;color:#0b1e3a;font-size:14px}
.sfp-brand span{color:#b45309}
.sfp-pnum{margin-left:auto;background:#0b1e3a;color:#fff;font-weight:700;border-radius:6px;padding:3px 10px;font-size:13px}
`;

type CoverSpec = {
  code: string;
  codeSmall: string;
  modname: string;
  title: { pt: string; en: string };
  syll: { pt: string; en: string };
  lvl: { pt: string; en: string };
  foot: { pt: string; en: string };
  pageNum: string;
};

const LOCK_COPY = {
  pt: {
    title: 'Esta folha abre com o passe',
    body: 'O caso, a nota completa, o diagrama, as armadilhas marcadas e as questões de fixação vivem dentro do passe da licença — a folha ensina, o banco treina, o simulado prova. A amostra grátis da casa é a demo.',
    ctaPass: 'Ver os passes',
    ctaDemo: 'Experimentar a demo',
  },
  en: {
    title: 'This sheet opens with the pass',
    body: 'The case, the full note, the diagram, the marked traps and the fixation questions live inside the licence pass — the sheet teaches, the bank trains, the mock proves. The house’s free sample is the demo.',
    ctaPass: 'See the passes',
    ctaDemo: 'Try the demo',
  },
} as const;

function LockedCover({ spec, en }: { spec: CoverSpec; en: boolean }) {
  const copy = en ? LOCK_COPY.en : LOCK_COPY.pt;
  return (
    <section className="sfp-page">
      <header className="sfp-phead">
        <div>
          <div className="sfp-code">
            {spec.code}
            <small>{spec.codeSmall}</small>
          </div>
          <div className="sfp-modname">{spec.modname}</div>
        </div>
        <div>
          <h3 className="sfp-ptitle">{en ? spec.title.en : spec.title.pt}</h3>
          <div className="sfp-psyll">
            {en ? spec.syll.en : spec.syll.pt}
            <span className="sfp-lvl">{en ? spec.lvl.en : spec.lvl.pt}</span>
          </div>
        </div>
      </header>
      <div className="sfp-lock">
        <div className="sfp-lockicon">
          <Lock size={34} strokeWidth={2.2} />
        </div>
        <div className="sfp-locktitle">{copy.title}</div>
        <p className="sfp-lockbody">{copy.body}</p>
        <div className="sfp-lockctas">
          <Link href="/pricing" className="sfp-cta1">
            {copy.ctaPass}
          </Link>
          <Link href="/sample-quiz" className="sfp-cta2">
            {copy.ctaDemo}
          </Link>
        </div>
        <div className="sfp-skel" aria-hidden="true">
          <span style={{ width: '92%' }} />
          <span style={{ width: '78%' }} />
          <span style={{ width: '85%' }} />
          <span style={{ width: '60%' }} />
        </div>
      </div>
      <footer className="sfp-pfoot">
        <span className="sfp-brand">
          HANGAR <span>101</span>
        </span>
        <span>{en ? spec.foot.en : spec.foot.pt}</span>
        <span className="sfp-pnum">{spec.pageNum}</span>
      </footer>
    </section>
  );
}

const COVERS: CoverSpec[] = [
  {
    code: 'P05',
    codeSmall: 'FAA · PPL',
    modname: 'Powerplant',
    title: { pt: 'Ignição: o essencial', en: 'Ignition: the essentials' },
    syll: {
      pt: 'Ignição e partida de motores alternativos · FAA-H-8083-32B',
      en: 'Reciprocating-engine ignition and starting · FAA-H-8083-32B',
    },
    lvl: { pt: 'ESCRITA FAA', en: 'FAA WRITTEN' },
    foot: {
      pt: 'FAA POWERPLANT · IGNIÇÃO E PARTIDA — PROGRAMA FAA-H-8083-32B',
      en: 'FAA POWERPLANT · IGNITION AND STARTING — FAA-H-8083-32B SYLLABUS',
    },
    pageNum: '1',
  },
  {
    code: 'P05',
    codeSmall: 'FAA · PPL',
    modname: 'Powerplant',
    title: { pt: 'O magneto por dentro', en: 'The magneto inside' },
    syll: {
      pt: 'Esquema do magneto — diagrama técnico da folha',
      en: 'Magneto schematic — the sheet’s technical diagram',
    },
    lvl: { pt: 'DIAGRAMA TÉCNICO', en: 'TECHNICAL DIAGRAM' },
    foot: {
      pt: 'FAA POWERPLANT · IGNIÇÃO E PARTIDA — PROGRAMA FAA-H-8083-32B',
      en: 'FAA POWERPLANT · IGNITION AND STARTING — FAA-H-8083-32B SYLLABUS',
    },
    pageNum: '2',
  },
  {
    code: 'M2.3',
    codeSmall: 'MATH',
    modname: 'Math for Mechanics',
    title: { pt: 'Regra de três simples', en: 'Simple rule of three' },
    syll: { pt: 'Nível 2 · Proporções', en: 'Level 2 · Proportions' },
    lvl: { pt: 'FOLHA 3 DE 14', en: 'SHEET 3 OF 14' },
    foot: {
      pt: 'MATH FOR MECHANICS · NÍVEL 2 · MÉTODO HANGAR',
      en: 'MATH FOR MECHANICS · LEVEL 2 · HANGAR METHOD',
    },
    pageNum: '3',
  },
];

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

  const N = COVERS.length;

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

  const pages = COVERS.map((spec, i) => <LockedCover key={i} spec={spec} en={en} />);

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
