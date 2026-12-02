// src/components/ModuleBlocked.tsx
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ModuleStatus } from "@/lib/moduleFlags";
import ModuleStatusBadge from "@/components/ModuleStatusBadge";
import { Button } from "@/components/ui/button";

export default function ModuleBlocked({
  title,
  status,
  message,
  backHref = "/app",
  backLabel = "Back to the Lobby",
}: {
  title: string;
  status: ModuleStatus;
  message?: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-4 py-10">
      <div className="mx-auto max-w-xl">
        <div className="rounded-2xl border border-[#d7dee8] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-xl font-semibold">{title}</h1>
            <ModuleStatusBadge status={status} />
          </div>

          <p className="mt-3 text-sm text-muted-foreground">
            {message ??
              "This module is not available right now. Please check back later."}
          </p>

          <div className="mt-6">
            <Button asChild variant="outline" className="btn-outline-light">
              <Link href={backHref}>
                <ArrowLeft className="h-4 w-4" />
                {backLabel}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
