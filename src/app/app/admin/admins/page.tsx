import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { isAdminEmail } from '@/lib/adminAuth';
import { ROUTES } from '@/lib/routes';
import AdminsClient from '@/components/admin/AdminsClient';

export const dynamic = 'force-dynamic';

/**
 * Admin access — o controle mais protegido do painel (Charles,
 * 2026-11-29). Gate DUPLO e mais estreito que o resto do painel: só o
 * DONO (ADMIN_EMAILS, o bootstrap do env) abre esta página e a API
 * correspondente. Um admin concedido NÃO vê nem usa este controle —
 * promover admin é ato do dono, e cada ato fica logado na AdminGrant.
 */
export default async function AdminAdminsPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  if (!isAdminEmail(user.email)) {
    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href="/app/admin">
            <ArrowLeft className="h-4 w-4" /> Back to Admin panel
          </Link>
        </Button>
        <div className="p-2 text-[#334155]">
          Admin access is managed by the site owner only.
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Button asChild variant="outline" className="btn-outline-light">
        <Link href="/app/admin">
          <ArrowLeft className="h-4 w-4" /> Back to Admin panel
        </Link>
      </Button>
      <div>
        <h1 className="text-xl font-bold text-[#0d213f]">Admin access</h1>
        <p className="text-sm text-[#64748b]">
          Grant or revoke the admin role itself. Owner only — every grant and revoke is logged below.
        </p>
      </div>
      <AdminsClient />
    </div>
  );
}
