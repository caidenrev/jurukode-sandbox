"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  normalizeSlug,
  type CmsSiteKey,
  type CmsTestimonialRecord,
} from "@jurukode/db";
import { Plus, Star, Trash2 } from "lucide-react";
import {
  deleteTestimonialAction,
  saveTestimonialAction,
} from "@/app/actions";
import { ImageUploadField } from "./ImageUploadField";

function makeEmptyTestimonial(
  siteKey: CmsSiteKey,
  count: number,
): CmsTestimonialRecord {
  return {
    siteKey,
    itemKey: "",
    quote: "",
    author: "",
    role: "",
    avatarSrc: "",
    rating: 5,
    chatProofLabel: "",
    sortOrder: count,
    isPublished: true,
  };
}

export function TestimonialsManager({
  siteKey,
  configured,
  initialItems,
}: {
  siteKey: CmsSiteKey;
  configured: boolean;
  initialItems: CmsTestimonialRecord[];
}) {
  const router = useRouter();
  const [selectedKey, setSelectedKey] = useState<string>(
    initialItems[0]?.itemKey ?? "__new__",
  );
  const [draft, setDraft] = useState<CmsTestimonialRecord>(
    initialItems[0] ?? makeEmptyTestimonial(siteKey, initialItems.length),
  );
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  function selectItem(item: CmsTestimonialRecord) {
    setSelectedKey(item.itemKey);
    setDraft(item);
    setFeedback(null);
  }

  function startNew() {
    const empty = makeEmptyTestimonial(siteKey, initialItems.length);
    setSelectedKey("__new__");
    setDraft(empty);
    setFeedback(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const keyToSave = draft.itemKey || normalizeSlug(`testi-${draft.author}`);
      const res = await saveTestimonialAction({
        siteKey,
        itemKey: keyToSave,
        quote: draft.quote,
        author: draft.author,
        role: draft.role,
        avatarSrc: draft.avatarSrc,
        rating: draft.rating,
        chatProofLabel: draft.chatProofLabel,
        sortOrder: draft.sortOrder,
        isPublished: draft.isPublished,
      });
      setFeedback({ ok: res.ok, message: res.message });
      if (res.ok && res.saved) {
        setSelectedKey(res.saved.itemKey);
        setDraft(res.saved);
        router.refresh();
      }
    });
  }

  function handleDelete() {
    if (!draft.itemKey) return;
    startTransition(async () => {
      const res = await deleteTestimonialAction(siteKey, draft.itemKey);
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
          <span>Tambah Testimoni</span>
        </button>

        <div className="space-y-2">
          {initialItems.map((item) => {
            const active = selectedKey === item.itemKey;
            return (
              <button
                key={item.itemKey}
                type="button"
                onClick={() => selectItem(item)}
                className={`w-full rounded-[10px] border p-3.5 text-left transition-colors ${
                  active
                    ? "border-[#145CF2] bg-[#EFF6FF]/60"
                    : "border-[#ECEEF2] bg-white hover:border-[#D1D5DB]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-[#111827]">
                    {item.author}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-600">
                    <Star className="h-3 w-3 fill-amber-500" aria-hidden="true" />
                    {item.rating}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[12px] text-[#6B7280]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-[14px] border border-[#ECEEF2] bg-white p-6 lg:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEEF2] pb-4">
          <h2 className="text-[18px] font-semibold text-[#111827]">
            {selectedKey === "__new__"
              ? "Testimoni Baru"
              : `Edit: ${draft.author || draft.itemKey}`}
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
            <span>Tayang</span>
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
              Nama Klien / Mahasiswa
            </label>
            <input
              type="text"
              required
              value={draft.author}
              onChange={(e) => {
                const author = e.target.value;
                setDraft((p) => ({
                  ...p,
                  author,
                  itemKey:
                    selectedKey === "__new__"
                      ? normalizeSlug(`testi-${author}`)
                      : p.itemKey,
                }));
              }}
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Key Testimoni (Unik)
            </label>
            <input
              type="text"
              required
              value={draft.itemKey}
              onChange={(e) =>
                setDraft((p) => ({ ...p, itemKey: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Jabatan / Kampus
            </label>
            <input
              type="text"
              value={draft.role ?? ""}
              onChange={(e) =>
                setDraft((p) => ({ ...p, role: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Label Layanan (Proof Badge)
            </label>
            <input
              type="text"
              value={draft.chatProofLabel ?? ""}
              onChange={(e) =>
                setDraft((p) => ({ ...p, chatProofLabel: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Rating (1 – 5)
            </label>
            <input
              type="number"
              min={1}
              max={5}
              step={0.5}
              value={draft.rating}
              onChange={(e) =>
                setDraft((p) => ({ ...p, rating: Number(e.target.value) || 5 }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Urutan Tampil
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

        <ImageUploadField
          label="Foto / Avatar (Opsional)"
          value={draft.avatarSrc ?? ""}
          onChange={(url) => setDraft((p) => ({ ...p, avatarSrc: url }))}
          siteKey={siteKey}
          folder="avatars"
        />

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Isi Ulasan / Kutipan Testimoni
          </label>
          <textarea
            rows={4}
            required
            value={draft.quote}
            onChange={(e) =>
              setDraft((p) => ({ ...p, quote: e.target.value }))
            }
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
              <span>Hapus Testimoni</span>
            </button>
          ) : (
            <div />
          )}

          <button
            type="submit"
            disabled={!configured || isPending}
            className="rounded-[8px] bg-[#145CF2] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0F4CD1] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Menyimpan..." : "Simpan Testimoni"}
          </button>
        </div>
      </form>
    </div>
  );
}
