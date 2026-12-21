import "server-only";
import React from "react";
import AppShell from "@/components/AppShell";

export default function StudyLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      titleKey="shlStudyHub"
      subtitleKey="shlStudyHubSub"
      backHref="/app"
      backLabelKey="bkBackToStudentHome"
      maxWidthClass="max-w-6xl"
    >
      {children}
    </AppShell>
  );
}
