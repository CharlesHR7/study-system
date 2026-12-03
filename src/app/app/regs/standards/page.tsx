import { redirect } from 'next/navigation';

import { ROUTES } from '@/lib/routes';

// Mission 4 · F7 (stub mínimo do F14): isto era um ficheiro com
// "<h1>TODO</h1>" — nem um módulo TSX válido era, e partia a
// verificação de tipos do build. A secção vive em /app/regs.
export default function RegsStandardsPage() {
  redirect(ROUTES.regs);
}
