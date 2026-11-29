import { redirect } from 'next/navigation';

import { ROUTES } from '@/lib/routes';

// The Student Area was merged into the app (single door): plan
// management now lives in "My plans" inside My Account (PlansSection).
// This route stays as a redirect so bookmarks, e-mails and older links
// to /app/student keep working.
export default function StudentPage() {
  redirect(ROUTES.plans);
}
