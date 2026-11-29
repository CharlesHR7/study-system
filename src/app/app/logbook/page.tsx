import { redirect } from 'next/navigation';

import { ROUTES } from '@/lib/routes';

// There is no standalone /app/logbook page — logbooks live inside each
// licence. Send bare /app/logbook visits to the Study Hub's "My plans"
// section (which lists each licence and its logbook access) instead of
// returning a bare 404.
export default function LogbookRedirectPage() {
  redirect(`${ROUTES.appHub}#plans`);
}
