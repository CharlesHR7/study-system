'use client';

/**
 * PagePrints — a vitrine de prints da secção "Dentro do curso"
 * (22/dez/2026, instrução do dono ao ver a homepage no telemóvel:
 * "você pode colocar print das páginas, fica mais fácil · É só
 * vitrine · Fazer isso como uma imagem · Sem link com o conteúdo ·
 * Não precisa tá amarrado").
 *
 * Substitui o SheetFan (capas com cadeado montadas a partir dos
 * dados das folhas, frente das demos de 22/dez). A vitrine é agora
 * exactamente o que o nome diz: TRÊS IMAGENS ESTÁTICAS — prints de
 * páginas reais desenhadas da casa (folha P05 pág. 1, aula 0.1 do
 * Human Factors One, folha C06 pág. 1), capturados da app a correr
 * — servidas de /public/showcase. As imagens NÃO têm link nenhum
 * para conteúdo, não lêem dados de folhas/cursos e não mudam com
 * o conteúdo: são fotografias da montra. As únicas âncoras da
 * secção são os dois CTA de sempre sob o leque ("Ver os passes" →
 * /pricing · "Experimentar a demo" → /sample-quiz), herdados das
 * capas antigas. O leque (setas/dots/arrastar/clicar no cartão do
 * lado) é só navegação da montra — não abre página nenhuma.
 * Guarda permanente: scripts/test-public-demos.mjs.
 */
import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLang, type Lang } from '@/lib/i18n';

type Chrome = {
  kicker: string;
  hint: string;
  prev: string;
  next: string;
  caps: [string, string, string];
  alts: [string, string, string];
  ctaPass: string;
  ctaDemo: string;
};

const CHROME: Record<Lang, Chrome> = {
  pt: {
    kicker: 'As folhas da casa',
    hint: 'Prints das páginas reais — folhas e aulas abrem completas dentro do passe',
    prev: 'Página anterior',
    next: 'Página seguinte',
    caps: [
      'Folha P05 · Ignição: o essencial · Powerplant FAA',
      'Aula 0.1 · Human Factors One · o curso demo da casa',
      'Folha C06 · Corrosão · AME Transport Canada',
    ],
    alts: [
      'Print da folha de estudo desenhada P05 — Ignição e partida de motores alternativos (FAA Powerplant): o caso real, o painel do magneto e as armadilhas de prova',
      'Print de uma aula desenhada do Human Factors One — fotografia, citações, cartão "On the ramp" e termos-chave em post-its',
      'Print da folha de estudo desenhada C06 — Corrosão (AME Transport Canada · Standard Practices): a célula de corrosão peça por peça',
    ],
    ctaPass: 'Ver os passes',
    ctaDemo: 'Experimentar a demo',
  },
  en: {
    kicker: 'The house sheets',
    hint: 'Prints of the real pages — sheets and lessons open in full inside the pass',
    prev: 'Previous page',
    next: 'Next page',
    caps: [
      'Sheet P05 · Ignition: the essentials · FAA Powerplant',
      'Lesson 0.1 · Human Factors One · the house demo course',
      'Sheet C06 · Corrosion · Transport Canada AME',
    ],
    alts: [
      'Print of the designed study sheet P05 — Engine Ignition & Starting (FAA Powerplant): the real case, the magneto panel and the exam traps',
      'Print of a designed Human Factors One lesson — photograph, quotations, the "On the ramp" card and key terms on post-its',
      'Print of the designed study sheet C06 — Corrosion (Transport Canada AME · Standard Practices): the corrosion cell part by part',
    ],
    ctaPass: 'See the passes',
    ctaDemo: 'Try the demo',
  },
  es: {
    kicker: 'Las hojas de la casa',
    hint: 'Capturas de las páginas reales — las hojas y lecciones se abren completas dentro del pase',
    prev: 'Página anterior',
    next: 'Página siguiente',
    caps: [
      'Hoja P05 · Encendido: lo esencial · Powerplant FAA',
      'Lección 0.1 · Human Factors One · el curso demo de la casa',
      'Hoja C06 · Corrosión · AME Transport Canada',
    ],
    alts: [
      'Captura de la hoja de estudio diseñada P05 — Encendido y arranque de motores alternativos (FAA Powerplant): el caso real, el panel del magneto y las trampas de examen',
      'Captura de una lección diseñada de Human Factors One — fotografía, citas, tarjeta "On the ramp" y términos clave en post-its',
      'Captura de la hoja de estudio diseñada C06 — Corrosión (AME Transport Canada · Standard Practices): la célula de corrosión pieza por pieza',
    ],
    ctaPass: 'Ver los pases',
    ctaDemo: 'Probar la demo',
  },
  fr: {
    kicker: 'Les fiches de la maison',
    hint: 'Captures des pages réelles — fiches et leçons s’ouvrent en entier dans le pass',
    prev: 'Page précédente',
    next: 'Page suivante',
    caps: [
      "Fiche P05 · Allumage : l'essentiel · Powerplant FAA",
      'Leçon 0.1 · Human Factors One · le cours démo de la maison',
      'Fiche C06 · Corrosion · AME Transports Canada',
    ],
    alts: [
      "Capture de la fiche d'étude dessinée P05 — Allumage et démarrage des moteurs alternatifs (FAA Powerplant) : le cas réel, le panneau du magnéto et les pièges d'examen",
      'Capture d’une leçon dessinée de Human Factors One — photographie, citations, carte « On the ramp » et termes clés en post-its',
      'Capture de la fiche d’étude dessinée C06 — Corrosion (AME Transports Canada · Standard Practices) : la cellule de corrosion pièce par pièce',
    ],
    ctaPass: 'Voir les pass',
    ctaDemo: 'Essayer la démo',
  },
};

const PRINTS = [
  { src: '/showcase/folha-p05.webp', width: 1040, height: 2771, badge: 'P05 · Powerplant FAA' },
  { src: '/showcase/aula-hf1.webp', width: 1040, height: 1993, badge: 'HF1 · Human Factors One' },
  { src: '/showcase/folha-c06.webp', width: 1040, height: 2607, badge: 'C06 · AME Transport Canada' },
] as const;

export default function PagePrints() {
  const { lang } = useLang();
  const chrome = CHROME[lang] ?? CHROME.en;
  const [cur, setCur] = useState(0);
  const dragX = useRef<number | null>(null);
  const dragged = useRef(false);

  const N = PRINTS.length;

  function go(i: number) {
    setCur(((i % N) + N) % N);
  }

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#b45309]">
          {chrome.kicker}
        </span>
        <span className="text-[13px] font-semibold text-[#64748b]">{chrome.hint}</span>
      </div>

      <div className="relative mt-3 select-none overflow-hidden">
        <div
          className="relative h-[470px] sm:h-[550px]"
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
          {PRINTS.map((p, i) => {
            let off = i - cur;
            if (off < -1) off += N;
            if (off > 1) off -= N;
            return (
              <div
                key={p.src}
                onClick={() => {
                  if (!dragged.current && i !== cur) go(i);
                }}
                className="absolute left-1/2 top-3 h-[430px] w-[min(86%,900px)] sm:h-[510px]"
                style={{
                  zIndex: off === 0 ? 30 : 20 - Math.abs(off),
                  opacity: off === 0 ? 1 : 0.94,
                  transform: `translateX(calc(-50% + ${off * 60}%)) rotate(${off * -7}deg) scale(${off === 0 ? 1 : 0.93})`,
                  transition: 'transform .45s cubic-bezier(.22,.8,.3,1)',
                  cursor: off === 0 ? 'default' : 'pointer',
                }}
              >
                <div className="absolute inset-0 overflow-hidden rounded-[10px] bg-[#fffdf7] shadow-[0_18px_44px_rgba(11,30,58,0.28)] ring-1 ring-[#d9d3c3]">
                  <Image
                    src={p.src}
                    alt={chrome.alts[i]}
                    width={p.width}
                    height={p.height}
                    sizes="(max-width: 640px) 86vw, 900px"
                    className="block h-auto w-full"
                    draggable={false}
                  />
                </div>
                <span className="absolute -top-3 left-4 z-20 rounded-full bg-[#0b1e3a] px-3 py-1 font-mono text-[11px] font-bold text-white shadow">
                  {p.badge}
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
          {PRINTS.map((p, i) => (
            <button
              key={p.src}
              type="button"
              aria-label={`${chrome.next} ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2.5 w-2.5 rounded-full ${i === cur ? 'bg-[#b45309]' : 'bg-[#d9d3c3]'}`}
            />
          ))}
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/pricing"
            className="rounded-full bg-[#0b1e3a] px-[22px] py-[11px] font-display text-[15px] font-extrabold text-white"
          >
            {chrome.ctaPass}
          </Link>
          <Link
            href="/sample-quiz"
            className="rounded-full border-[1.5px] border-[#0b1e3a] bg-white px-[22px] py-[11px] font-display text-[15px] font-extrabold text-[#0b1e3a]"
          >
            {chrome.ctaDemo}
          </Link>
        </div>
      </div>
    </div>
  );
}
