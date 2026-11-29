import { redirect } from 'next/navigation';

import { getHubUser } from '@/lib/hub/server';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { ROUTES } from '@/lib/routes';

import AdminHubPanel from '@/components/hub/AdminHubPanel';

export const dynamic = 'force-dynamic';

export default async function AdminHubPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  if (!(await isSiteAdmin(user.email))) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#0d213f]">Hub One — admin</h1>
        <p className="text-sm text-[#64748b]">
          Every final validation is logged here (who validated, which post, when, how many
          points). Annul a validation to reverse its points — mutual-validation rings stay
          visible in this log. Coupon issuance deducts from the user&apos;s credit balance.
        </p>
      </div>
      <AdminHubPanel />
    </div>
  );
}
