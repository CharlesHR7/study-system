'use client';

import { useLang } from '@/lib/i18n';

/**
 * Navegação de salto por área do Hub One (emenda aprovada pelo dono,
 * 4/dez/2026 ~21:03): três chips âncora com os nomes das áreas, FIXOS
 * (sticky) durante o scroll, em telemóvel e desktop — quem nunca desce
 * a página vê as três áreas como pares no primeiro ecrã e chega a
 * qualquer uma com um toque, sem correr a página. A página continua
 * empilhada, com listagens separadas por área (nunca feed misto).
 */
export default function HubAreaNav() {
  const { t } = useLang();
  const chips = [
    { href: '#hub-cases', label: t('huChipCases') },
    { href: '#hub-qa', label: t('huChipQA') },
    { href: '#hub-rooms', label: t('huChipRooms') },
  ];
  return (
    <nav
      aria-label={t('huAreasLine')}
      className="sticky top-16 z-20 -mx-4 border-b border-[#d7dee8] bg-[#f4f6f9]/95 px-4 py-2 backdrop-blur"
    >
      <div className="flex gap-2 overflow-x-auto">
        {chips.map((c) => (
          <a
            key={c.href}
            href={c.href}
            className="inline-flex shrink-0 items-center rounded-full border border-[#d7dee8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0d213f] shadow-sm transition hover:bg-[#eef4ff]"
          >
            {c.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
