import 'server-only';

// Passthrough on purpose: the parent Training layout already renders
// the single AppShell (one back link, one header) for the whole
// /app/training subtree — same pattern as /app/training/hf1.
export default function TrainingWops1Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
