"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { CmsServiceRecord, CmsSiteKey } from "@jurukode/db";
import { saveServiceAction } from "@/app/actions";
import { ImageUploadField } from "./ImageUploadField";

export function ServiceManager({
  siteKey,
  configured,
  initialServices,
}: {
  siteKey: CmsSiteKey;
  configured: boolean;
  initialServices: CmsServiceRecord[];
}) {
  const router = useRouter();
  const [selectedKey, setSelectedKey] = useState<string>(
    initialServices[0]?.serviceKey ?? "",
  );
  const [draft, setDraft] = useState<CmsServiceRecord | undefined>(
    initialServices[0],
  );
  const [keywordsCsv, setKeywordsCsv] = useState(
    (initialServices[0]?.keywords ?? []).join(", "),
  );
  const [categoriesCsv, setCategoriesCsv] = useState(
    (initialServices[0]?.pricingCategories ?? []).join(", "),
  );
  const [deliverablesLines, setDeliverablesLines] = useState(
    (initialServices[0]?.deliverables ?? []).join("\n"),
  );
  const [metricsJson, setMetricsJson] = useState(
    JSON.stringify(initialServices[0]?.metrics ?? [], null, 2),
  );
  const [problemSolutionsJson, setProblemSolutionsJson] = useState(
    JSON.stringify(initialServices[0]?.problemSolutions ?? [], null, 2),
  );
  const [faqsJson, setFaqsJson] = useState(
    JSON.stringify(initialServices[0]?.faqs ?? [], null, 2),
  );
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  function selectService(svc: CmsServiceRecord) {
    setSelectedKey(svc.serviceKey);
    setDraft(svc);
    setKeywordsCsv(svc.keywords.join(", "));
    setCategoriesCsv(svc.pricingCategories.join(", "));
    setDeliverablesLines(svc.deliverables.join("\n"));
    setMetricsJson(JSON.stringify(svc.metrics, null, 2));
    setProblemSolutionsJson(JSON.stringify(svc.problemSolutions, null, 2));
    setFaqsJson(JSON.stringify(svc.faqs, null, 2));
    setFeedback(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!draft) return;
    startTransition(async () => {
      const res = await saveServiceAction({
        siteKey,
        serviceKey: draft.serviceKey,
        slug: draft.slug,
        routePath: draft.routePath,
        name: draft.name,
        headline: draft.headline,
        metaTitle: draft.metaTitle,
        metaDescription: draft.metaDescription,
        keywordsCsv,
        heroTitleTop: draft.heroTitleTop,
        heroTitleHighlight: draft.heroTitleHighlight,
        heroSubtitle: draft.heroSubtitle,
        heroImageSrc: draft.heroImageSrc,
        heroImageAlt: draft.heroImageAlt,
        demoVariant: draft.demoVariant,
        minPrice: draft.minPrice,
        maxPrice: draft.maxPrice,
        pricingCategoriesCsv: categoriesCsv,
        metricsJson,
        deliverablesLines,
        problemSolutionsJson,
        faqsJson,
        sortOrder: draft.sortOrder,
        isPublished: draft.isPublished,
      });
      setFeedback({ ok: res.ok, message: res.message });
      if (res.ok && res.saved) {
        setDraft(res.saved);
        router.refresh();
      }
    });
  }

  if (!draft) {
    return (
      <div className="rounded-[12px] border border-[#ECEEF2] bg-white p-6 text-[13px] text-[#6B7280]">
        Belum ada layanan ditemukan. Klik &quot;Seed Data Awal&quot; di Overview.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-2 lg:col-span-4">
        {initialServices.map((svc) => {
          const active = selectedKey === svc.serviceKey;
          return (
            <button
              key={svc.serviceKey}
              type="button"
              onClick={() => selectService(svc)}
              className={`w-full rounded-[10px] border p-3.5 text-left transition-colors ${
                active
                  ? "border-[#145CF2] bg-[#EFF6FF]/60"
                  : "border-[#ECEEF2] bg-white hover:border-[#D1D5DB]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold text-[#6B7280]">
                  {svc.routePath}
                </span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                  {svc.serviceKey}
                </span>
              </div>
              <p className="mt-1 text-[13px] font-semibold text-[#111827]">
                {svc.name}
              </p>
            </button>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-[14px] border border-[#ECEEF2] bg-white p-6 lg:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEEF2] pb-4">
          <div>
            <h2 className="text-[18px] font-semibold text-[#111827]">
              Edit Layanan: {draft.name}
            </h2>
            <p className="text-[12px] text-[#6B7280]">
              Rute publik: <code className="font-mono">{draft.routePath}</code>
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#374151]">
            <input
              type="checkbox"
              checked={draft.isPublished}
              onChange={(e) =>
                setDraft((p) => (p ? { ...p, isPublished: e.target.checked } : p))
              }
              className="h-4 w-4 rounded border-[#D1D5DB]"
            />
            <span>Aktif</span>
          </label>
        </div>

        {feedback && (
          <div
            className={`rounded-[8px] border px-3.5 py-2.5 text-[12.5px] ${
              feedback.ok
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {feedback.message}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Nama Layanan
            </label>
            <input
              type="text"
              required
              value={draft.name}
              onChange={(e) =>
                setDraft((p) => (p ? { ...p, name: e.target.value } : p))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Kategori Harga Terkait (Pisahkan Koma)
            </label>
            <input
              type="text"
              value={categoriesCsv}
              onChange={(e) => setCategoriesCsv(e.target.value)}
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Hero Title (Baris Utama)
            </label>
            <input
              type="text"
              required
              value={draft.heroTitleTop}
              onChange={(e) =>
                setDraft((p) =>
                  p ? { ...p, heroTitleTop: e.target.value } : p,
                )
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Hero Highlight (Warna Aksen)
            </label>
            <input
              type="text"
              required
              value={draft.heroTitleHighlight}
              onChange={(e) =>
                setDraft((p) =>
                  p ? { ...p, heroTitleHighlight: e.target.value } : p,
                )
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Harga Minimum Schema (IDR)
            </label>
            <input
              type="number"
              min={0}
              value={draft.minPrice}
              onChange={(e) =>
                setDraft((p) =>
                  p ? { ...p, minPrice: Number(e.target.value) || 0 } : p,
                )
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Harga Maksimum Schema (IDR)
            </label>
            <input
              type="number"
              min={0}
              value={draft.maxPrice}
              onChange={(e) =>
                setDraft((p) =>
                  p ? { ...p, maxPrice: Number(e.target.value) || 0 } : p,
                )
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Hero Subtitle
          </label>
          <textarea
            rows={2}
            required
            value={draft.heroSubtitle}
            onChange={(e) =>
              setDraft((p) => (p ? { ...p, heroSubtitle: e.target.value } : p))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              SEO Meta Title
            </label>
            <input
              type="text"
              required
              value={draft.metaTitle}
              onChange={(e) =>
                setDraft((p) => (p ? { ...p, metaTitle: e.target.value } : p))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              SEO Keywords (Pisahkan Koma)
            </label>
            <input
              type="text"
              value={keywordsCsv}
              onChange={(e) => setKeywordsCsv(e.target.value)}
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            SEO Meta Description
          </label>
          <textarea
            rows={2}
            required
            value={draft.metaDescription}
            onChange={(e) =>
              setDraft((p) =>
                p ? { ...p, metaDescription: e.target.value } : p,
              )
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <ImageUploadField
          label="Hero Image Layanan"
          value={draft.heroImageSrc}
          onChange={(url) =>
            setDraft((p) => (p ? { ...p, heroImageSrc: url } : p))
          }
          siteKey={siteKey}
          folder="services"
        />

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Deliverables (Satu poin per baris)
          </label>
          <textarea
            rows={5}
            value={deliverablesLines}
            onChange={(e) => setDeliverablesLines(e.target.value)}
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Metrics (JSON Array: label, value, description)
          </label>
          <textarea
            rows={5}
            value={metricsJson}
            onChange={(e) => setMetricsJson(e.target.value)}
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] bg-[#FCFCFD] px-3 py-2 font-mono text-[12px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Problem &amp; Solution Pairs (JSON Array)
          </label>
          <textarea
            rows={5}
            value={problemSolutionsJson}
            onChange={(e) => setProblemSolutionsJson(e.target.value)}
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] bg-[#FCFCFD] px-3 py-2 font-mono text-[12px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            FAQ Items (JSON Array: question, answer)
          </label>
          <textarea
            rows={5}
            value={faqsJson}
            onChange={(e) => setFaqsJson(e.target.value)}
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] bg-[#FCFCFD] px-3 py-2 font-mono text-[12px]"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={!configured || isPending}
            className="rounded-[8px] bg-[#145CF2] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0F4CD1] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Menyimpan..." : "Simpan Perubahan Layanan"}
          </button>
        </div>
      </form>
    </div>
  );
}
