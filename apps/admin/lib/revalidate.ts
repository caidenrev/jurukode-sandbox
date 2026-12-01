import { CMS_CACHE_TAGS, type CmsSiteKey } from "@jurukode/db";

export interface RevalidationResult {
  attempted: boolean;
  ok: boolean;
  status?: number;
  message: string;
}

function resolveRevalidateUrl(siteKey: CmsSiteKey): string | undefined {
  if (siteKey === "agency") {
    const explicit = process.env.AGENCY_REVALIDATE_URL?.trim();
    if (explicit) return explicit;
    const base = process.env.NEXT_PUBLIC_AGENCY_URL?.trim().replace(/\/+$/, "");
    return base ? `${base}/api/revalidate` : undefined;
  }

  const explicit = process.env.JOKI_REVALIDATE_URL?.trim();
  if (explicit) return explicit;
  const base = process.env.NEXT_PUBLIC_JOKI_URL?.trim().replace(/\/+$/, "");
  return base ? `${base}/api/revalidate` : undefined;
}

export async function triggerSiteRevalidation(
  siteKey: CmsSiteKey,
  tags: string[] = [CMS_CACHE_TAGS.allForSite(siteKey)],
): Promise<RevalidationResult> {
  const targetUrl = resolveRevalidateUrl(siteKey);
  const secret = process.env.REVALIDATE_SECRET?.trim();

  if (!targetUrl || !secret) {
    return {
      attempted: false,
      ok: true,
      message:
        "Tersimpan di database (URL atau REVALIDATE_SECRET belum diset untuk sinkronisasi cache otomatis).",
    };
  }

  try {
    const response = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-revalidate-secret": secret,
      },
      body: JSON.stringify({ tags }),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        attempted: true,
        ok: false,
        status: response.status,
        message: `Data tersimpan, namun sinkronisasi cache situs (${response.status}) gagal.`,
      };
    }

    return {
      attempted: true,
      ok: true,
      status: response.status,
      message: "Data tersimpan & cache situs publik berhasil disinkronkan.",
    };
  } catch (err) {
    return {
      attempted: true,
      ok: false,
      message: `Data tersimpan, namun gagal menghubungi endpoint revalidasi: ${
        err instanceof Error ? err.message : "unknown error"
      }`,
    };
  }
}
