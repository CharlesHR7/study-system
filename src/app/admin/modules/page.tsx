import "server-only";
import Link from "next/link";
import { Button } from '@/components/ui/button';
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { licenseFlags, moduleFlags } from "@/lib/moduleFlags";
import { getSessionUser } from "@/lib/serverAuth";
import { isSiteAdmin } from "@/lib/siteAdmin";

import AdminModulesClient from "../ui/AdminModulesClient";

export default async function AdminModulesPage() {
  const user = await getSessionUser();
  if (!(await isSiteAdmin(user?.email))) notFound();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-4 py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href="/app/admin">
              <ArrowLeft className="h-4 w-4" /> Back to Admin panel
            </Link>
          </Button>
        </div>
        <div className="rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] p-6 backdrop-blur">
          <h1 className="text-2xl font-semibold">Admin — Module Control</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Two-layer gate: <b>License</b> → <b>Modules</b>. v1 saves by copying flags file.
          </p>
        </div>

        <AdminModulesClient
          initialLicenseFlags={licenseFlags as any}
          initialModuleFlags={moduleFlags as any}
        />
      </div>
    </div>
  );
}
