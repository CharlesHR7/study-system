import 'server-only';

// Passthrough on purpose: the parent FAM layout already renders the single
// AppShell (one back link, one header) for the whole /app/fam subtree.
// A nested AppShell here gave the course pages three back buttons and
// nested-card blank bands.
export default function FamCourseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
