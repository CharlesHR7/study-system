// src/components/ModuleStatusBadge.tsx
import React from "react";
import type { ModuleStatus } from "@/lib/moduleFlags";
import { getModuleLabel } from "@/lib/moduleFlags";

export default function ModuleStatusBadge({ status }: { status: ModuleStatus }) {
  const label = getModuleLabel(status);

  const base =
    "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium";
  const cls =
    status === "coming_soon"
      ? "border-amber-300 bg-amber-100 text-amber-800"
      : status === "maintenance"
      ? "border-red-300 bg-red-100 text-red-800"
      : "border-emerald-300 bg-emerald-100 text-emerald-800";

  return <span className={`${base} ${cls}`}>{label}</span>;
}
