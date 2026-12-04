"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  normalizeSlug,
  type CmsSiteKey,
  type CmsTeamMemberRecord,
} from "@jurukode/db";
import { getInitials } from "@jurukode/ui";
import { Crown, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { deleteTeamMemberAction, saveTeamMemberAction } from "@/app/actions";
import { ImageUploadField } from "./ImageUploadField";

type SocialPlatformKey =
  | "linkedin"
  | "instagram"
  | "github"
  | "x"
  | "tiktok"
  | "youtube"
  | "website";

const SOCIAL_PLATFORM_OPTIONS: Array<{
  key: SocialPlatformKey;
  label: string;
  placeholder: string;
  prefix: string;
}> = [
  {
    key: "linkedin",
    label: "LinkedIn",
    placeholder: "https://linkedin.com/in/username",
    prefix: "https://linkedin.com/in/",
  },
  {
    key: "instagram",
    label: "Instagram",
    placeholder: "https://instagram.com/username",
    prefix: "https://instagram.com/",
  },
  {
    key: "github",
    label: "GitHub",
    placeholder: "https://github.com/username",
    prefix: "https://github.com/",
  },
  {
    key: "x",
    label: "X / Twitter",
    placeholder: "https://x.com/username",
    prefix: "https://x.com/",
  },
  {
    key: "tiktok",
    label: "TikTok",
    placeholder: "https://tiktok.com/@username",
    prefix: "https://tiktok.com/@",
  },
  {
    key: "youtube",
    label: "YouTube",
    placeholder: "https://youtube.com/@channel",
    prefix: "https://youtube.com/@",
  },
  {
    key: "website",
    label: "Portfolio / Website",
    placeholder: "https://domainanda.com",
    prefix: "https://",
  },
];

function detectSocialPlatform(url?: string): SocialPlatformKey {
  const lower = (url ?? "").trim().toLowerCase();
  if (lower.includes("instagram.com")) return "instagram";
  if (lower.includes("github.com")) return "github";
  if (lower.includes("x.com") || lower.includes("twitter.com")) return "x";
  if (lower.includes("tiktok.com")) return "tiktok";
  if (lower.includes("youtube.com") || lower.includes("youtu.be")) return "youtube";
  if (lower.includes("linkedin.com") || lower === "") return "linkedin";
  return "website";
}

function parseSocialLinksList(raw?: string): string[] {
  const trimmed = raw?.trim();
  if (!trimmed) {
    return [""];
  }
  if (trimmed.startsWith("[")) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        const items = parsed
          .filter((item): item is string => typeof item === "string")
          .map((item) => item.trim())
          .filter(Boolean);
        return items.length > 0 ? items : [""];
      }
    } catch {
      return [trimmed];
    }
  }
  const lines = trimmed
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
  return lines.length > 0 ? lines : [""];
}

function serializeSocialLinksList(links: string[]): string {
  const clean = links.map((item) => item.trim()).filter(Boolean);
  if (clean.length === 0) return "";
  if (clean.length === 1) return clean[0]!;
  return JSON.stringify(clean);
}

function makeEmptyMember(
  siteKey: CmsSiteKey,
  count: number,
): CmsTeamMemberRecord {
  return {
    siteKey,
    memberKey: "",
    name: "",
    role: "",
    division: "Engineering",
    bio: "",
    photoSrc: "",
    photoAlt: "",
    linkedinUrl: "",
    isLead: false,
    sortOrder: count,
    isPublished: true,
  };
}

function MemberAvatarThumbnail({
  name,
  photoSrc,
  photoAlt,
  sizeClassName,
}: {
  name: string;
  photoSrc?: string;
  photoAlt?: string;
  sizeClassName: string;
}) {
  if (photoSrc) {
    return (
      /* Admin preview accepts arbitrary uploaded or external URLs */
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={photoSrc}
        alt={photoAlt || name || "Preview"}
        className={`${sizeClassName} shrink-0 border border-[#ECEEF2] bg-[#F8F9FB] object-cover object-top`}
      />
    );
  }
  return (
    <span
      className={`${sizeClassName} inline-flex shrink-0 items-center justify-center border border-[#ECEEF2] bg-[#F3F4F6] text-[12px] font-semibold text-[#374151]`}
    >
      {getInitials(name)}
    </span>
  );
}

export function TeamManager({
  siteKey,
  configured,
  initialItems,
}: {
  siteKey: CmsSiteKey;
  configured: boolean;
  initialItems: CmsTeamMemberRecord[];
}) {
  const router = useRouter();
  const [selectedKey, setSelectedKey] = useState<string>(
    initialItems[0]?.memberKey ?? "__new__",
  );
  const [draft, setDraft] = useState<CmsTeamMemberRecord>(
    initialItems[0] ?? makeEmptyMember(siteKey, initialItems.length),
  );
  const [socialRows, setSocialRows] = useState<string[]>(() =>
    parseSocialLinksList(initialItems[0]?.linkedinUrl),
  );
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  const publishedCount = initialItems.filter((item) => item.isPublished).length;
  const hiddenCount = initialItems.length - publishedCount;

  function updateSocialRows(nextRows: string[]) {
    const normalized = nextRows.length > 0 ? nextRows : [""];
    setSocialRows(normalized);
    setDraft((p) => ({
      ...p,
      linkedinUrl: serializeSocialLinksList(normalized),
    }));
  }

  function selectItem(item: CmsTeamMemberRecord) {
    setSelectedKey(item.memberKey);
    setDraft(item);
    setSocialRows(parseSocialLinksList(item.linkedinUrl));
    setFeedback(null);
  }

  function startNew() {
    const empty = makeEmptyMember(siteKey, initialItems.length);
    setSelectedKey("__new__");
    setDraft(empty);
    setSocialRows([""]);
    setFeedback(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const keyToSave =
        draft.memberKey || normalizeSlug(`team-${draft.name || "anggota"}`);
      const res = await saveTeamMemberAction({
        siteKey,
        memberKey: keyToSave,
        name: draft.name,
        role: draft.role,
        division: draft.division,
        bio: draft.bio,
        photoSrc: draft.photoSrc,
        photoAlt: draft.photoAlt,
        linkedinUrl: draft.linkedinUrl,
        isLead: draft.isLead,
        sortOrder: draft.sortOrder,
        isPublished: draft.isPublished,
      });
      setFeedback({ ok: res.ok, message: res.message });
      if (res.ok && res.saved) {
        setSelectedKey(res.saved.memberKey);
        setDraft(res.saved);
        setSocialRows(parseSocialLinksList(res.saved.linkedinUrl));
        router.refresh();
      }
    });
  }

  function handleQuickTogglePublish(item: CmsTeamMemberRecord) {
    if (!configured) return;
    startTransition(async () => {
      const res = await saveTeamMemberAction({
        siteKey,
        memberKey: item.memberKey,
        name: item.name,
        role: item.role,
        division: item.division,
        bio: item.bio,
        photoSrc: item.photoSrc,
        photoAlt: item.photoAlt,
        linkedinUrl: item.linkedinUrl,
        isLead: item.isLead,
        sortOrder: item.sortOrder,
        isPublished: !item.isPublished,
      });
      setFeedback({ ok: res.ok, message: res.message });
      if (res.ok && res.saved && selectedKey === item.memberKey) {
        setDraft(res.saved);
      }
      if (res.ok) {
        router.refresh();
      }
    });
  }

  function handleDelete() {
    if (!draft.memberKey) return;
    startTransition(async () => {
      const res = await deleteTeamMemberAction(siteKey, draft.memberKey);
      setFeedback(res);
      if (res.ok) {
        startNew();
        router.refresh();
      }
    });
  }

  return (
    <div className="space-y-4">
      {siteKey === "joki" && (
        <div className="rounded-[10px] border border-blue-200 bg-blue-50 px-4 py-3 text-[12.5px] text-blue-900">
          Grid Organisasi Tim publik saat ini tampil di halaman{" "}
          <span className="font-mono font-semibold">/about</span> pada situs{" "}
          <strong>Agency</strong>. Gunakan pengalih situs <strong>Agency</strong>{" "}
          di panel kiri untuk mengatur anggota tim yang tampil di halaman Tentang.
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-4">
          <button
            type="button"
            onClick={startNew}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#145CF2] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0F4CD1]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Anggota Tim</span>
          </button>

          <div className="flex items-center justify-between rounded-[8px] border border-[#ECEEF2] bg-white px-3 py-2 text-[11.5px] text-[#6B7280]">
            <span>Total: {initialItems.length} anggota</span>
            <span>
              <strong className="text-emerald-700">{publishedCount}</strong>{" "}
              tayang •{" "}
              <strong className="text-[#4B5563]">{hiddenCount}</strong> nonaktif
            </span>
          </div>

          <div className="space-y-2">
            {initialItems.map((item) => {
              const active = selectedKey === item.memberKey;
              return (
                <div
                  key={item.memberKey}
                  className={`flex items-center gap-3 rounded-[10px] border p-3 transition-colors ${
                    active
                      ? "border-[#145CF2] bg-[#EFF6FF]/60"
                      : "border-[#ECEEF2] bg-white hover:border-[#D1D5DB]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => selectItem(item)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <MemberAvatarThumbnail
                      name={item.name}
                      photoSrc={item.photoSrc}
                      photoAlt={item.photoAlt}
                      sizeClassName="h-10 w-10 rounded-[8px]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[12.5px] font-semibold text-[#111827]">
                          {item.name}
                        </span>
                        {item.isLead && (
                          <Crown
                            className="h-3.5 w-3.5 shrink-0 text-[#145CF2]"
                            aria-label="Tim Inti"
                          />
                        )}
                      </div>
                      <p className="truncate text-[11.5px] text-[#6B7280]">
                        {item.role}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={!configured || isPending}
                    onClick={() => handleQuickTogglePublish(item)}
                    title={
                      item.isPublished
                        ? "Klik untuk sembunyikan dari halaman Tentang"
                        : "Klik untuk tampilkan di halaman Tentang"
                    }
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10.5px] font-semibold transition-colors disabled:opacity-50 ${
                      item.isPublished
                        ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"
                    }`}
                  >
                    {item.isPublished ? (
                      <>
                        <Eye className="h-3 w-3" aria-hidden="true" />
                        <span>Tayang</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3 w-3" aria-hidden="true" />
                        <span>Off</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-[14px] border border-[#ECEEF2] bg-white p-6 lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ECEEF2] pb-4">
            <div className="flex items-center gap-3">
              <MemberAvatarThumbnail
                name={draft.name}
                photoSrc={draft.photoSrc}
                photoAlt={draft.photoAlt}
                sizeClassName="h-12 w-12 rounded-[10px]"
              />
              <div>
                <h2 className="text-[18px] font-semibold text-[#111827]">
                  {selectedKey === "__new__"
                    ? "Anggota Tim Baru"
                    : `Edit: ${draft.name || draft.memberKey}`}
                </h2>
                <p className="text-[12px] text-[#6B7280]">
                  Atur tampilan profil, foto, jabatan, serta visibilitas di
                  halaman Tentang.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#374151]">
                <input
                  type="checkbox"
                  checked={draft.isLead}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, isLead: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-[#D1D5DB]"
                />
                <span>Pimpinan / Tim Inti</span>
              </label>

              <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#374151]">
                <input
                  type="checkbox"
                  checked={draft.isPublished}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, isPublished: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-[#D1D5DB]"
                />
                <span>Tayang di Tentang</span>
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
                Nama Lengkap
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
                    memberKey:
                      selectedKey === "__new__"
                        ? normalizeSlug(`team-${name}`)
                        : p.memberKey,
                  }));
                }}
                placeholder="Bima Pradipta"
                className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#374151]">
                Key Anggota (Slug Unik)
              </label>
              <input
                type="text"
                required
                value={draft.memberKey}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, memberKey: e.target.value }))
                }
                placeholder="team-bima-pradipta"
                className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#374151]">
                Jabatan / Peran
              </label>
              <input
                type="text"
                required
                value={draft.role}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, role: e.target.value }))
                }
                placeholder="Founder & Principal Solution Architect"
                className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#374151]">
                Divisi Organisasi
              </label>
              <input
                type="text"
                required
                list="team-divisions-list"
                value={draft.division}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, division: e.target.value }))
                }
                placeholder="Architecture & Lead"
                className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
              />
              <datalist id="team-divisions-list">
                <option value="Architecture & Lead" />
                <option value="Delivery & Product" />
                <option value="Frontend & Design" />
                <option value="Backend & API" />
                <option value="AI Engineering" />
                <option value="QA & DevOps" />
                <option value="Business & Growth" />
              </datalist>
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

            <div className="sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-[12px] font-medium text-[#374151]">
                  Profil &amp; Sosial Media (Opsional — bisa lebih dari 1)
                </label>
                <button
                  type="button"
                  onClick={() => updateSocialRows([...socialRows, ""])}
                  className="inline-flex items-center gap-1 rounded-[6px] border border-[#D1D5DB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#111827] hover:bg-[#F9FAFB]"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  <span>Tambah Sosial Media</span>
                </button>
              </div>
              <div className="mt-1.5 space-y-2">
                {socialRows.map((rowUrl, rowIdx) => {
                  const detected = detectSocialPlatform(rowUrl);
                  return (
                    <div
                      key={rowIdx}
                      className="grid grid-cols-1 gap-2 sm:grid-cols-[170px_1fr_auto]"
                    >
                      <select
                        aria-label={`Platform Profil ${rowIdx + 1}`}
                        value={detected}
                        onChange={(e) => {
                          const selected = SOCIAL_PLATFORM_OPTIONS.find(
                            (opt) => opt.key === e.target.value,
                          );
                          if (!selected) return;
                          const current = rowUrl.trim();
                          const isEmptyOrPrefixOnly =
                            !current ||
                            SOCIAL_PLATFORM_OPTIONS.some(
                              (opt) => opt.prefix === current,
                            );
                          if (isEmptyOrPrefixOnly) {
                            const next = [...socialRows];
                            next[rowIdx] = selected.prefix;
                            updateSocialRows(next);
                          }
                        }}
                        className="w-full rounded-[8px] border border-[#D1D5DB] bg-white px-3 py-2 text-[13px]"
                      >
                        {SOCIAL_PLATFORM_OPTIONS.map((opt) => (
                          <option key={opt.key} value={opt.key}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="url"
                        value={rowUrl}
                        onChange={(e) => {
                          const next = [...socialRows];
                          next[rowIdx] = e.target.value;
                          updateSocialRows(next);
                        }}
                        placeholder={
                          SOCIAL_PLATFORM_OPTIONS.find(
                            (opt) => opt.key === detected,
                          )?.placeholder ?? "https://..."
                        }
                        className="w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
                      />
                      <button
                        type="button"
                        aria-label={`Hapus sosial media ${rowIdx + 1}`}
                        onClick={() => {
                          const next = socialRows.filter((_, idx) => idx !== rowIdx);
                          updateSocialRows(next.length > 0 ? next : [""]);
                        }}
                        className="inline-flex h-[38px] items-center justify-center rounded-[8px] border border-[#E5E7EB] px-2.5 text-[#6B7280] hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <ImageUploadField
            label="Foto Anggota Tim"
            value={draft.photoSrc ?? ""}
            onChange={(url) => setDraft((p) => ({ ...p, photoSrc: url }))}
            siteKey={siteKey}
            folder="team"
            placeholder="Upload foto atau tempel URL (PNG / JPG / WEBP)"
          />

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Teks Alt Foto (Opsional)
            </label>
            <input
              type="text"
              value={draft.photoAlt ?? ""}
              onChange={(e) =>
                setDraft((p) => ({ ...p, photoAlt: e.target.value }))
              }
              placeholder="Contoh: Foto Bima Pradipta, Solution Architect JuruKode"
              className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#374151]">
              Deskripsi Singkat / Fokus Keahlian
            </label>
            <textarea
              rows={3}
              required
              value={draft.bio}
              onChange={(e) =>
                setDraft((p) => ({ ...p, bio: e.target.value }))
              }
              placeholder="Ringkasan pengalaman & tanggung jawab di tim JuruKode..."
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
                <span>Hapus Anggota</span>
              </button>
            ) : (
              <div />
            )}

            <button
              type="submit"
              disabled={!configured || isPending}
              className="rounded-[8px] bg-[#145CF2] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0F4CD1] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "Menyimpan..." : "Simpan Anggota Tim"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
