import React from "react";
import AppShellHeader from "@/components/AppShellHeader";
import type { DictKey } from "@/lib/i18n";

type AppShellProps = {
  title?: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  // Variantes por chave do dicionário — ver AppShellHeader (QA 21/dez).
  titleKey?: DictKey;
  subtitleKey?: DictKey;
  backLabelKey?: DictKey;
  maxWidthClass?: string; // ex.: "max-w-5xl" | "max-w-6xl"
  children: React.ReactNode;
};

// AppShell is a page column, NOT a panel. It used to render a fixed-height
// rounded-[48px] white panel with its own internal scroll area, so every
// page inside a section layout sat inside a giant card — and module layouts
// that rendered a second AppShell stacked panel-inside-panel (the study
// session ended up as card → panel → panel → page, with the inner panel's
// top clipped by the outer one's overflow-hidden). Pages now render
// directly on the app background (body .ame-bg) with natural page scroll:
// the shell contributes only the header row (one back link + section
// title), and content keeps at most ONE card level of its own (the
// question card, a lesson card, the logbook sheet).
export default function AppShell({
  title,
  subtitle,
  backHref = "/app",
  backLabel,
  titleKey,
  subtitleKey,
  backLabelKey,
  maxWidthClass = "max-w-6xl",
  children,
}: AppShellProps) {
  // Sem rótulo explícito, o voltar é para a Student Home (texto da casa,
  // localizado) — o antigo default "Back to the Lobby" era inglês fixo
  // e usava um nome que a casa já não usa (QA logado, 21/dez/2026).
  const resolvedBackLabelKey =
    backLabelKey ?? (backLabel ? undefined : ("bkBackToStudentHome" as DictKey));
  return (
    <div className={`${maxWidthClass} mx-auto w-full space-y-4`}>
      <AppShellHeader
        title={title}
        subtitle={subtitle}
        backHref={backHref}
        backLabel={backLabel ?? ""}
        titleKey={titleKey}
        subtitleKey={subtitleKey}
        backLabelKey={resolvedBackLabelKey}
      />

      {children}
    </div>
  );
}
