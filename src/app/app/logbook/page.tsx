import { redirect } from 'next/navigation';

import { ROUTES } from '@/lib/routes';

// There is no standalone /app/logbook page — logbooks live inside each
// licence. Send bare /app/logbook visits to "My plans" inside My
// Account (which lists each licence and its logbook access) instead of
// returning a bare 404.
export default function LogbookRedirectPage() {
  redirect(ROUTES.plans);
}
