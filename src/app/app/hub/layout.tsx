import "server-only";
import React from "react";
import AppShell from "@/components/AppShell";

export default function StudyLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      title="Study Hub"
      subtitle="Choose your licence. Modules show lock status based on your licence plans."
      backHref="/app"
      backLabel="Back to the Lobby"
      maxWidthClass="max-w-6xl"
    >
      {children}
    </AppShell>
  );
}
