import React from "react";
import AppShellHeader from "@/components/AppShellHeader";

type AppShellProps = {
  title?: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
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
  backLabel = "Back to the Lobby",
  maxWidthClass = "max-w-6xl",
  children,
}: AppShellProps) {
  return (
    <div className={`${maxWidthClass} mx-auto w-full space-y-4`}>
      <AppShellHeader
        title={title}
        subtitle={subtitle}
        backHref={backHref}
        backLabel={backLabel}
      />

      {children}
    </div>
  );
}
