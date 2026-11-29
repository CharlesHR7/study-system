import React from "react";
import Link from "next/link";

type AppShellProps = {
  title?: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  maxWidthClass?: string; // ex.: "max-w-5xl" | "max-w-6xl"
  children: React.ReactNode;
};

export default function AppShell({
  title,
  subtitle,
  backHref = "/",
  backLabel = "Back to Home",
  maxWidthClass = "max-w-6xl",
  children,
}: AppShellProps) {
  return (
    <div className="min-h-[100dvh] p-4 md:p-8">
      <div className={`${maxWidthClass} mx-auto`}>
        <div
          className="
            relative rounded-[48px] border border-[#d7dee8] bg-white shadow-xl overflow-hidden
            h-[calc(100dvh-2rem)] md:h-[calc(100dvh-4rem)]
          "
        >

          <div className="relative z-10 h-full flex flex-col">
            {/* Scroll area */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-none">
              <div className="p-5 md:p-8 space-y-4">
                {(title || subtitle) && (
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={backHref}
                      className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-[#d7dee8] bg-[#f7f8fa] text-[#0d213f] hover:bg-[#e6ebf1]"
                    >
                      <span className="text-sm">←</span>
                      <span className="text-sm">{backLabel}</span>
                    </Link>

                    <div className="text-right">
                      {title && (
                        <div className="text-sm font-semibold text-[#0d213f]">
                          {title}
                        </div>
                      )}
                      {subtitle && (
                        <div className="text-xs text-[#64748b]">{subtitle}</div>
                      )}
                    </div>
                  </div>
                )}

                {children}

                <div className="h-2 md:h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
