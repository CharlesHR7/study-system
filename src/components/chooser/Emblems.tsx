import React from 'react';

/**
 * Emblemas das portas da ante-sala (portaria da família, Charles,
 * 2026-11-29): um emblema por mundo, desenhados no MESMO traço de
 * linha navy/âmbar da identidade da família (favicon, pins do Hub).
 * O suricato continua sendo o rosto da família — os emblemas marcam
 * os mundos, não competem com a marca.
 *
 *   AME  → folha de bordo (maple leaf)
 *   FAM  → hélice dentro do anel (a marca da linha de familiarização)
 *   Hub  → arco de hangar com a comunidade dentro
 *   FAA  → águia (bald eagle)
 *   ANAC → harpia (a crista dupla é a assinatura dela)
 *   EASA → círculo de 12 estrelas da UE
 */

const NAVY = '#0b1e3a';
const AMBER = '#d97706';
const AMBER_FILL = '#f59e0b';

type P = { className?: string };

function base(props: P) {
  return {
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: NAVY,
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: props.className ?? 'h-12 w-12',
    'aria-hidden': true,
  };
}

export function MapleLeafEmblem(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M24 3.5 27.5 11l6-3.5-1 7 6.5-2-4 6.5 6.5.5-5.5 5 3.5 4.5-7.5-.5 1 7-5-4.5-1.2 8h-5.6L20 36l-5 4.5 1-7-7.5.5L12 29.5 6.5 24l6.5-.5-4-6.5 6.5 2-1-7 6 3.5Z" />
      <path d="M24 14v22" stroke={AMBER} />
    </svg>
  );
}

export function FamEmblem(props: P) {
  return (
    <svg {...base(props)}>
      <circle cx="24" cy="24" r="17.5" />
      <circle cx="24" cy="24" r="3.2" fill={AMBER_FILL} stroke="none" />
      <path d="M24 21.5c-1.7-3.4-1.7-8 0-11.5 1.7 3.5 1.7 8.1 0 11.5Z" fill={NAVY} stroke="none" />
      <path d="M24 26.5c1.7 3.4 1.7 8 0 11.5-1.7-3.5-1.7-8.1 0-11.5Z" fill={NAVY} stroke="none" />
      <path d="M21.5 24c-3.4 1.7-8 1.7-11.5 0 3.5-1.7 8.1-1.7 11.5 0Z" fill={NAVY} stroke="none" />
      <path d="M26.5 24c3.4-1.7 8-1.7 11.5 0-3.5 1.7-8.1 1.7-11.5 0Z" fill={NAVY} stroke="none" />
    </svg>
  );
}

export function HubEmblem(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M7 41V23a17 13.5 0 0 1 34 0v18" />
      <path d="M4 41h40" stroke={AMBER} />
      <circle cx="18.5" cy="29" r="3" />
      <circle cx="29.5" cy="29" r="3" />
      <path d="M13.5 38c.6-3 2.6-4.5 5-4.5s4.4 1.5 5 4.5" />
      <path d="M24.5 38c.6-3 2.6-4.5 5-4.5s4.4 1.5 5 4.5" />
    </svg>
  );
}

export function EagleEmblem(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M13 8l6.5 4L24 5l4.5 7L35 8l-1.5 9.5L37 24l-6-.5 1 7.5L24 26.5 16 31l1-7.5-6 .5 3.5-6.5Z" />
      <path d="M19.5 29.5h9L24 39z" fill={AMBER_FILL} stroke={AMBER} />
      <circle cx="19" cy="20.5" r="1.4" fill={AMBER} stroke="none" />
      <circle cx="29" cy="20.5" r="1.4" fill={AMBER} stroke="none" />
    </svg>
  );
}

export function HarpyEmblem(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M15 15c-1-4.5 1.5-8 5-9-.5 2 .5 4 2 5-.5-2.5.5-5 2-6.5C25.5 6 26.5 8.5 26 11c1.5-1 2.5-3 2-5 3.5 1 6 4.5 5 9" stroke={AMBER} />
      <circle cx="24" cy="26" r="11.5" />
      <circle cx="20" cy="24" r="1.4" fill={AMBER} stroke="none" />
      <circle cx="28" cy="24" r="1.4" fill={AMBER} stroke="none" />
      <path d="M21.5 29.5h5L24 34z" fill={AMBER_FILL} stroke={AMBER} />
    </svg>
  );
}

function starPoints(cx: number, cy: number, rOuter: number, rInner: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
}

export function EasaEmblem(props: P) {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const a = (Math.PI / 6) * i - Math.PI / 2;
    return { cx: 24 + 13.5 * Math.cos(a), cy: 24 + 13.5 * Math.sin(a) };
  });
  return (
    <svg {...base(props)}>
      <circle cx="24" cy="24" r="19" />
      {stars.map((s, i) => (
        <polygon key={i} points={starPoints(s.cx, s.cy, 2.7, 1.1)} fill={AMBER_FILL} stroke="none" />
      ))}
    </svg>
  );
}
