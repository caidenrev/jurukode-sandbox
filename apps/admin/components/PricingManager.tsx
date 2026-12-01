"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  normalizeSlug,
  type CmsPricingPackageRecord,
  type CmsSiteKey,
} from "@jurukode/db";
import { Plus, Trash2 } from "lucide-react";
import {
  deletePricingPackageAction,
  savePricingPackageAction,
} from "@/app/actions";

function formatIdr(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function makeEmptyPackage(
  siteKey: CmsSiteKey,
  defaultCategory: string,
  count: number,
): CmsPricingPackageRecord {
  return {
    siteKey,
    packageKey: "",
    name: "",
    category: defaultCategory,
    price: siteKey === "agency" ? 2_500_000 : 150_000,
    priceLabel: "",
    description: "",
    features: ["Konsultasi & revisi via WhatsApp", "Source code lengkap"],
    recommended: false,
    turnaround: "3–7 hari kerja",
    sortOrder: count,
    isPublished: true,
  };
}

export function PricingManager({
  siteKey,
  configured,
  initialPackages,
}: {
  siteKey: CmsSiteKey;
  configured: boolean;
  initialPackages: CmsPricingPackageRecord[];
}) {
  const router = useRouter();
  const categories = Array.from(new Set(initialPackages.map((p) => p.category)));
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [selectedKey, setSelectedKey] = useState<string>(
    initialPackages[0]?.packageKey ?? "__new__",
  );
  const [draft, setDraft] = useState<CmsPricingPackageRecord>(
    initialPackages[0] ??
      makeEmptyPackage(
        siteKey,
        categories[0] ?? "Website & Company Profile",
        initialPackages.length,
      ),
  );
  const [featuresLines, setFeaturesLines] = useState(
    (initialPackages[0]?.features ?? []).join("\n"),
  );
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  const visiblePackages =
    activeCategory === "Semua"
      ? initialPackages
      : initialPackages.filter((pkg) => pkg.category === activeCategory);

  function selectPackage(pkg: CmsPricingPackageRecord) {
    setSelectedKey(pkg.packageKey);
    setDraft(pkg);
    setFeaturesLines(pkg.features.join("\n"));
    setFeedback(null);
  }

  function startNew() {
    const empty = makeEmptyPackage(
      siteKey,
      activeCategory === "Semua" ? (categories[0] ?? "Umum") : activeCategory,
      initialPackages.length,
    );
    setSelectedKey("__new__");
    setDraft(empty);
    setFeaturesLines(empty.features.join("\n"));
    setFeedback(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const keyToSave = draft.packageKey || normalizeSlug(draft.name);
      const res = await savePricingPackageAction({
        siteKey,
        packageKey: keyToSave,
        name: draft.name,
        category: draft.category,
        price: draft.price,
        priceLabel: draft.priceLabel,
        description: draft.description,
        featuresLines,
        recommended: draft.recommended,
        turnaround: draft.turnaround,
        sortOrder: draft.sortOrder,
        isPublished: draft.isPublished,
      });
      setFeedback({ ok: res.ok, message: res.message });
      if (res.ok && res.saved) {
        setSelectedKey(res.saved.packageKey);
        setDraft(res.saved);
        router.refresh();
      }
    });
  }

  function handleDelete() {
    if (!draft.packageKey) return;
    startTransition(async () => {
      const res = await deletePricingPackageAction(siteKey, draft.packageKey);
      setFeedback(res);
      if (res.ok) {
        startNew();
        router.refresh();
      }
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        {["Semua", ...categories].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
              activeCategory === cat
                ? "bg-[#111827] text-white"
                : "border border-[#ECEEF2] bg-white text-[#4B5563] hover:bg-[#F3F4F6]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <button
            type="button"
            onClick={startNew}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#145CF2] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0F4CD1]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Paket Harga</span>
          </button>

          <div className="max-h-[680px] space-y-2 overflow-y-auto pr-1">
            {visiblePackages.map((pkg) => {
              const active = selectedKey === pkg.packageKey;
              return (
                <button
                  key={pkg.packageKey}
                  type="button"
                  onClick={() => selectPackage(pkg)}
                  className={`w-full rounded-[10px] border p-3.5 text-left transition-colors ${
                    active
                      ? "border-[#145CF2] bg-[#EFF6FF]/60"
                      : "border-[#ECEEF2] bg-white hover:border-[#D1D5DB]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold text-[#6B7280] uppercase">
                      {pkg.category}
                    </span>
                    <span className="text-[12px] font-semibold text-[#145CF2]">
                      {pkg.priceLabel || formatIdr(pkg.price)}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] font-semibold text-[#111827]">
                    {pkg.name}
                    {pkg.recommended && (
                      <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                        Recommended
                      </span>
                    )}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-[14px] border border-[#ECEEF2] bg-white p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEEF2] pb-4">
            <h2 className="text-[18px] font-semibold text-[#111827]">
              {selectedKey === "__new__"
                ? "Paket Harga Baru"
                : `Edit: ${draft.name || draft.packageKey}`}
            </h2>
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#374151]">
                <input
                  type="checkbox"
                  checked={draft.recommended}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, recommended: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-[#D1D5DB]"
                />
                <span>Best Value / Populer</span>
              </label>
              <label className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#374151]">
                <input
                  type="checkbox"
                  checked={draft.isPublished}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, isPublished: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-[#D1D5DB]"
                />
                <span>Aktif</span>
              </label>
            </div>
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
                Nama Paket
              </label>
              <input
                type="text"
                required
                value={draft.name}
                onChange={(e) => {
                  const name = e.target.value;
                  setDraft((p) => ({
                    ...p,
                    name,
                    packageKey:
                      selectedKey === "__new__" ? normalizeSlug(name) : p.packageKey,
                  }));
                }}
                className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#374151]">
                ID / Key Paket (Unik)
              </label>
              <input
                type="text"
                required
                value={draft.packageKey}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, packageKey: e.target.value }))
                }
                className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#374151]">
                Kategori Layanan
              </label>
              <input
                type="text"
                required
                list="pricing-categories-list"
                value={draft.category}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, category: e.target.value }))
                }
                className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
              />
              <datalist id="pricing-categories-list">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#374151]">
                Harga Numerik (IDR) — {formatIdr(draft.price)}
              </label>
              <input
                type="number"
                required
                min={0}
                step={1000}
                value={draft.price}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    price: Math.max(0, Number(e.target.value) || 0),
                  }))
                }
                className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#374151]">
                Label Harga Custom (Opsional, misal &quot;Rp 2.000.000&quot;)
              </label>
              <input
                type="text"
                value={draft.priceLabel ?? ""}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, priceLabel: e.target.value }))
                }
                className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#374151]">
                Estimasi Pengerjaan
              </label>
              <input
                type="text"
                value={draft.turnaround ?? ""}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, turnaround: e.target.value }))
                }
                placeholder="5–10 hari kerja"
                className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Deskripsi Singkat Paket
            </label>
            <textarea
              rows={3}
              required
              value={draft.description}
              onChange={(e) =>
                setDraft((p) => ({ ...p, description: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Daftar Fitur Termasuk (Satu fitur per baris)
            </label>
            <textarea
              rows={5}
              required
              value={featuresLines}
              onChange={(e) => setFeaturesLines(e.target.value)}
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {selectedKey !== "__new__" ? (
              <button
                type="button"
                disabled={!configured || isPending}
                onClick={handleDelete}
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-red-200 bg-red-50 px-4 py-2.5 text-[12.5px] font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Hapus Paket</span>
              </button>
            ) : (
              <div />
            )}

            <button
              type="submit"
              disabled={!configured || isPending}
              className="rounded-[8px] bg-[#145CF2] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0F4CD1] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "Menyimpan..." : "Simpan Paket Harga"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
