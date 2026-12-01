"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { normalizeSlug, type CmsBlogPostRecord, type CmsSiteKey } from "@jurukode/db";
import { Plus, Trash2 } from "lucide-react";
import { deleteBlogPostAction, saveBlogPostAction } from "@/app/actions";

function makeEmptyPost(siteKey: CmsSiteKey): CmsBlogPostRecord {
  return {
    siteKey,
    slug: "",
    title: "",
    description: "",
    publishedAt: new Date().toISOString().slice(0, 10),
    category: siteKey === "agency" ? "Arsitektur & Bisnis" : "Tips Skripsi IT",
    keywords: [],
    author: siteKey === "agency" ? "Tim Engineering JuruKode" : "Tim Akademik JuruKode Joki",
    readingTime: "5 menit baca",
    content: "## Pendahuluan\n\nTulis isi artikel MDX di sini...",
    isPublished: true,
  };
}

export function BlogManager({
  siteKey,
  configured,
  initialPosts,
}: {
  siteKey: CmsSiteKey;
  configured: boolean;
  initialPosts: CmsBlogPostRecord[];
}) {
  const router = useRouter();
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialPosts[0]?.slug ?? "__new__",
  );
  const [draft, setDraft] = useState<CmsBlogPostRecord>(
    initialPosts[0] ?? makeEmptyPost(siteKey),
  );
  const [keywordsCsv, setKeywordsCsv] = useState(
    (initialPosts[0]?.keywords ?? []).join(", "),
  );
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  function selectPost(post: CmsBlogPostRecord) {
    setSelectedSlug(post.slug);
    setDraft(post);
    setKeywordsCsv(post.keywords.join(", "));
    setFeedback(null);
  }

  function startNew() {
    const empty = makeEmptyPost(siteKey);
    setSelectedSlug("__new__");
    setDraft(empty);
    setKeywordsCsv("");
    setFeedback(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const slugToSave = draft.slug || normalizeSlug(draft.title);
      const res = await saveBlogPostAction({
        siteKey,
        slug: slugToSave,
        title: draft.title,
        description: draft.description,
        publishedAt: draft.publishedAt,
        category: draft.category,
        keywordsCsv,
        author: draft.author,
        readingTime: draft.readingTime,
        content: draft.content,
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
      const res = await deleteBlogPostAction(siteKey, draft.slug);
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
          <span>Tulis Artikel Blog Baru</span>
        </button>

        <div className="space-y-2">
          {initialPosts.map((post) => {
            const active = selectedSlug === post.slug;
            return (
              <button
                key={post.slug}
                type="button"
                onClick={() => selectPost(post)}
                className={`w-full rounded-[10px] border p-3.5 text-left transition-colors ${
                  active
                    ? "border-[#145CF2] bg-[#EFF6FF]/60"
                    : "border-[#ECEEF2] bg-white hover:border-[#D1D5DB]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold text-[#6B7280] uppercase">
                    {post.category}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      post.isPublished
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {post.isPublished ? "Live" : "Draft"}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[13px] font-semibold text-[#111827]">
                  {post.title}
                </p>
                <p className="mt-1 text-[11px] text-[#6B7280]">
                  {post.publishedAt} • {post.readingTime}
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
            {selectedSlug === "__new__"
              ? "Artikel Blog Baru"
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
            <span>Terbitkan Artikel</span>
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
              Judul Artikel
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
              Slug URL (/blog/...)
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
              Kategori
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
              Tanggal Terbit (YYYY-MM-DD)
            </label>
            <input
              type="text"
              required
              value={draft.publishedAt}
              onChange={(e) =>
                setDraft((p) => ({ ...p, publishedAt: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Penulis
            </label>
            <input
              type="text"
              value={draft.author}
              onChange={(e) =>
                setDraft((p) => ({ ...p, author: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Estimasi Waktu Baca
            </label>
            <input
              type="text"
              value={draft.readingTime}
              onChange={(e) =>
                setDraft((p) => ({ ...p, readingTime: e.target.value }))
              }
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Meta Description SEO
          </label>
          <textarea
            rows={2}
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
            Keywords SEO (Pisahkan Koma)
          </label>
          <input
            type="text"
            value={keywordsCsv}
            onChange={(e) => setKeywordsCsv(e.target.value)}
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Konten Artikel (Markdown / MDX)
          </label>
          <textarea
            rows={14}
            required
            value={draft.content}
            onChange={(e) =>
              setDraft((p) => ({ ...p, content: e.target.value }))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] bg-[#FCFCFD] px-3.5 py-3 font-mono text-[12.5px] leading-[1.6]"
          />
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
              <span>Hapus Artikel</span>
            </button>
          ) : (
            <div />
          )}

          <button
            type="submit"
            disabled={!configured || isPending}
            className="rounded-[8px] bg-[#145CF2] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0F4CD1] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Menyimpan..." : "Simpan Artikel"}
          </button>
        </div>
      </form>
    </div>
  );
}
