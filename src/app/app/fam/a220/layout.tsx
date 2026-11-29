import 'server-only';

// Passthrough on purpose: the parent FAM layout already renders the single
// AppShell (one back link, one header) for the whole /app/fam subtree.
// This layout previously rendered a SECOND nested AppShell, which gave the
// A220 pages three back buttons and nested-card blank bands.
export default function FamA220Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
