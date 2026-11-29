import { redirect } from 'next/navigation';

import { ROUTES } from '@/lib/routes';

// The Student Area was merged into the Study Hub (single door): plan
// management now lives in the hub's "My plans" section (PlansSection).
// This route stays as a redirect so bookmarks, e-mails and older links
// to /app/student keep working.
export default function StudentPage() {
  redirect(`${ROUTES.appHub}#plans`);
}
