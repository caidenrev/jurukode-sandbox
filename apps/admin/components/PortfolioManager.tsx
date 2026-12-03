"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { normalizeSlug, type CmsPortfolioRecord, type CmsSiteKey } from "@jurukode/db";
import type { PortfolioGalleryItem } from "@jurukode/ui";
import { ImagePlus, Plus, Trash2 } from "lucide-react";
import { deletePortfolioAction, savePortfolioAction } from "@/app/actions";
import { ImageUploadField } from "./ImageUploadField";

function makeEmptyPortfolio(siteKey: CmsSiteKey, count: number): CmsPortfolioRecord {
  return {
    siteKey,
    slug: "",
    segment: siteKey === "agency" ? "Korporasi" : "Skripsi IT",
    category: siteKey === "agency" ? "KORPORASI • WEB APP" : "SKRIPSI IT • WEB APP",
    categoryLabel: siteKey === "agency" ? "Website & Sistem Bisnis" : "Skripsi Informatika",
    entityLabel: siteKey === "agency" ? "Nama Perusahaan Klien" : "Tugas Akhir S1",
    launchDate: "2026",
    publishedAt: new Date().toISOString().slice(0, 10),
    title: "",
    description: "",
    impactMetric: "",
    projectStatusLabel: siteKey === "agency" ? "Sistem Produksi Klien" : "Aplikasi Demo",
    stack: ["Next.js", "PostgreSQL"],
    imageSrc: "/images/showcase-1.svg",
    imageAlt: "",
    gallery: [{ src: "/images/showcase-1.svg", alt: "" }],
    relatedServiceHref: siteKey === "agency" ? "/jasa-pembuatan-website" : "/skripsi",
    relatedServiceLabel: siteKey === "agency" ? "Lihat Layanan Terkait" : "Lihat Layanan Skripsi",
    sortOrder: count,
    isPublished: true,
  };
}

export function PortfolioManager({
  siteKey,
  configured,
  initialItems,
}: {
  siteKey: CmsSiteKey;
  configured: boolean;
  initialItems: CmsPortfolioRecord[];
}) {
  const router = useRouter();
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialItems[0]?.slug ?? "__new__",
  );
  const [draft, setDraft] = useState<CmsPortfolioRecord>(
    initialItems[0] ?? makeEmptyPortfolio(siteKey, initialItems.length),
  );
  const [stackCsv, setStackCsv] = useState(
    (initialItems[0]?.stack ?? ["Next.js", "PostgreSQL"]).join(", "),
  );
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  function selectItem(item: CmsPortfolioRecord) {
    setSelectedSlug(item.slug);
    setDraft(item);
    setStackCsv(item.stack.join(", "));
    setFeedback(null);
  }

  function startNew() {
    const empty = makeEmptyPortfolio(siteKey, initialItems.length);
    setSelectedSlug("__new__");
    setDraft(empty);
    setStackCsv(empty.stack.join(", "));
    setFeedback(null);
  }

  function updateGalleryItem(
    index: number,
    patch: Partial<PortfolioGalleryItem>,
  ) {
    setDraft((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item, i) =>
        i === index ? { ...item, ...patch } : item,
      ),
    }));
  }

  function addGallerySlide() {
    setDraft((prev) => ({
      ...prev,
      gallery: [...prev.gallery, { src: "", alt: "" }],
    }));
  }

  function removeGallerySlide(index: number) {
    setDraft((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== index),
    }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const slugToSave = draft.slug || normalizeSlug(draft.title);
      const res = await savePortfolioAction({
        siteKey,
        slug: slugToSave,
        segment: draft.segment,
        category: draft.category,
        categoryLabel: draft.categoryLabel,
        entityLabel: draft.entityLabel,
        launchDate: draft.launchDate,
        publishedAt: draft.publishedAt,
        title: draft.title,
        description: draft.description,
        impactMetric: draft.impactMetric,
        projectUrl: draft.projectUrl,
        projectStatusLabel: draft.projectStatusLabel,
        stackCsv,
        imageSrc: draft.imageSrc,
        imageAlt: draft.imageAlt,
        gallery: draft.gallery,
        relatedServiceHref: draft.relatedServiceHref,
        relatedServiceLabel: draft.relatedServiceLabel,
        sortOrder: draft.sortOrder,
        isPublished: draft.isPublished,
      });
      setFeedback({ ok: res.ok, message: res.message });
      if (res.ok && res.saved) {
        setSelectedSlug(res.saved.slug);
        setDraft(res.saved);
        router.refresh();
      }
    });
  }

  function handleDelete() {
    if (!draft.slug) return;
    startTransition(async () => {
      const res = await deletePortfolioAction(siteKey, draft.slug);
      setFeedback(res);
      if (res.ok) {
        startNew();
        router.refresh();
      }
    });
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-4">
        <button
          type="button"
          onClick={startNew}
          className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#145CF2] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0F4CD1]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Proyek Portofolio</span>
        </button>

        <div className="space-y-2">
          {initialItems.map((item) => {
            const active = selectedSlug === item.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => selectItem(item)}
                className={`w-full rounded-[10px] border p-3.5 text-left transition-colors ${
                  active
                    ? "border-[#145CF2] bg-[#EFF6FF]/60"
                    : "border-[#ECEEF2] bg-white hover:border-[#D1D5DB]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold text-[#6B7280] uppercase">
                    {item.segment}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      item.isPublished
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {item.isPublished ? "Live" : "Draft"}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[13px] font-semibold text-[#111827]">
                  {item.title}
                </p>
                <p className="mt-1 text-[11px] text-[#6B7280]">
                  {item.gallery.length} gambar galeri • /{item.slug}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-[14px] border border-[#ECEEF2] bg-white p-6 lg:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEEF2] pb-4">
          <h2 className="text-[18px] font-semibold text-[#111827]">
            {selectedSlug === "__new__"
              ? "Proyek Portofolio Baru"
              : `Edit: ${draft.title || draft.slug}`}
          </h2>
          <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#374151]">
            <input
              type="checkbox"
              checked={draft.isPublished}
              onChange={(e) =>
                setDraft((p) => ({ ...p, isPublished: e.target.checked }))
              }
              className="h-4 w-4 rounded border-[#D1D5DB]"
            />
            <span>Tayang di Website</span>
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
              Judul Proyek
            </label>
            <input
              type="text"
              required
              value={draft.title}
              onChange={(e) => {
                const title = e.target.value;
                setDraft((p) => ({
                  ...p,
                  title,
                  slug: selectedSlug === "__new__" ? normalizeSlug(title) : p.slug,
                }));
              }}
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Slug URL (/portfolio/...)
            </label>
            <input
              type="text"
              required
              value={draft.slug}
              onChange={(e) =>
                setDraft((p) => ({ ...p, slug: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Segmen
            </label>
            <input
              type="text"
              required
              value={draft.segment}
              onChange={(e) =>
                setDraft((p) => ({ ...p, segment: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              {siteKey === "agency" ? "Nama Klien" : "Jenjang / Mata Kuliah"}
            </label>
            <input
              type="text"
              required
              value={draft.entityLabel}
              onChange={(e) =>
                setDraft((p) => ({ ...p, entityLabel: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Label Kategori (Badge Atas)
            </label>
            <input
              type="text"
              required
              value={draft.category}
              onChange={(e) =>
                setDraft((p) => ({ ...p, category: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Kategori Detail
            </label>
            <input
              type="text"
              required
              value={draft.categoryLabel}
              onChange={(e) =>
                setDraft((p) => ({ ...p, categoryLabel: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Dampak / Outcome Metrik
            </label>
            <input
              type="text"
              required
              value={draft.impactMetric}
              onChange={(e) =>
                setDraft((p) => ({ ...p, impactMetric: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Tech Stack (Pisahkan Koma)
            </label>
            <input
              type="text"
              value={stackCsv}
              onChange={(e) => setStackCsv(e.target.value)}
              placeholder="Next.js, PostgreSQL, Docker"
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Tanggal Rilis (Tampilan)
            </label>
            <input
              type="text"
              value={draft.launchDate}
              onChange={(e) =>
                setDraft((p) => ({ ...p, launchDate: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Published At (ISO YYYY-MM-DD)
            </label>
            <input
              type="text"
              value={draft.publishedAt}
              onChange={(e) =>
                setDraft((p) => ({ ...p, publishedAt: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Status / Tautan Proyek Label
            </label>
            <input
              type="text"
              value={draft.projectStatusLabel}
              onChange={(e) =>
                setDraft((p) => ({ ...p, projectStatusLabel: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              URL Demo / Live Preview Card (Opsional)
            </label>
            <input
              type="text"
              value={draft.projectUrl ?? ""}
              onChange={(e) =>
                setDraft((p) => ({ ...p, projectUrl: e.target.value }))
              }
              placeholder="https://contoh-landing.vercel.app (otomatis preview di card)"
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Rute Layanan Terkait
            </label>
            <input
              type="text"
              value={draft.relatedServiceHref}
              onChange={(e) =>
                setDraft((p) => ({ ...p, relatedServiceHref: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Urutan Tampil (Angka Kecil = Atas)
            </label>
            <input
              type="number"
              value={draft.sortOrder}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  sortOrder: Number(e.target.value) || 0,
                }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Deskripsi Proyek Lengkap
          </label>
          <textarea
            rows={4}
            required
            value={draft.description}
            onChange={(e) =>
              setDraft((p) => ({ ...p, description: e.target.value }))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div className="space-y-3 rounded-[10px] border border-[#ECEEF2] bg-[#F9FAFB] p-4">
          <ImageUploadField
            label="Thumbnail Utama Proyek"
            value={draft.imageSrc}
            onChange={(url) => setDraft((p) => ({ ...p, imageSrc: url }))}
            siteKey={siteKey}
            folder="portfolio"
          />
          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Alt Text Thumbnail (SEO)
            </label>
            <input
              type="text"
              value={draft.imageAlt}
              onChange={(e) =>
                setDraft((p) => ({ ...p, imageAlt: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] bg-white px-3 py-2 text-[13px]"
            />
          </div>
        </div>

        <div className="space-y-3 rounded-[10px] border border-[#ECEEF2] bg-[#F9FAFB] p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[13px] font-semibold text-[#111827]">
              Galeri Gambar Detail Proyek ({draft.gallery.length})
            </h3>
            <button
              type="button"
              onClick={addGallerySlide}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#D1D5DB] bg-white px-3 py-1.5 text-[12px] font-medium text-[#111827] hover:bg-[#F3F4F6]"
            >
              <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tambah Gambar</span>
            </button>
          </div>

          <div className="space-y-3">
            {draft.gallery.map((slide, index) => (
              <div
                key={`gallery-${index}`}
                className="space-y-2 rounded-[8px] border border-[#E5E7EB] bg-white p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#6B7280]">
                    Gambar #{index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeGallerySlide(index)}
                    className="text-[11px] font-medium text-red-600 hover:underline"
                  >
                    Hapus
                  </button>
                </div>
                <ImageUploadField
                  label="URL / Upload Gambar Galeri"
                  value={slide.src}
                  onChange={(url) => updateGalleryItem(index, { src: url })}
                  siteKey={siteKey}
                  folder="portfolio"
                />
                <input
                  type="text"
                  value={slide.alt}
                  onChange={(e) =>
                    updateGalleryItem(index, { alt: e.target.value })
                  }
                  placeholder="Keterangan gambar (alt text)"
                  className="w-full rounded-[8px] border border-[#D1D5DB] px-3 py-1.5 text-[12.5px]"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {selectedSlug !== "__new__" ? (
            <button
              type="button"
              disabled={!configured || isPending}
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-red-200 bg-red-50 px-4 py-2.5 text-[12.5px] font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Hapus Proyek</span>
            </button>
          ) : (
            <div />
          )}

          <button
            type="submit"
            disabled={!configured || isPending}
            className="rounded-[8px] bg-[#145CF2] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0F4CD1] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Menyimpan..." : "Simpan Portofolio"}
          </button>
        </div>
      </form>
    </div>
  );
}
