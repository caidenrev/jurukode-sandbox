"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { CmsSiteKey } from "@jurukode/db";
import { Database, RefreshCw } from "lucide-react";
import { seedSiteAction, syncSiteCacheAction } from "@/app/actions";

export function OverviewActions({
  siteKey,
  configured,
}: {
  siteKey: CmsSiteKey;
  configured: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );

  function handleSeed() {
    startTransition(async () => {
      const res = await seedSiteAction(siteKey);
      setFeedback(res);
      router.refresh();
    });
  }

  function handleSync() {
    startTransition(async () => {
      const res = await syncSiteCacheAction(siteKey);
      setFeedback(res);
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={!configured || isPending}
          onClick={handleSeed}
          className="inline-flex items-center gap-2 rounded-[8px] bg-[#145CF2] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0F4CD1] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Database className="h-4 w-4" aria-hidden="true" />
          <span>
            {isPending
              ? "Memproses..."
              : `Seed Data Awal ke Database (${siteKey})`}
          </span>
        </button>

        <button
          type="button"
          disabled={!configured || isPending}
          onClick={handleSync}
          className="inline-flex items-center gap-2 rounded-[8px] border border-[#D1D5DB] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#111827] transition-colors hover:bg-[#F9FAFB] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Publish &amp; Sync Cache Situs</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`rounded-[10px] border px-4 py-3 text-[13px] ${
            feedback.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.message}
        </div>
      )}
    </div>
  );
}
