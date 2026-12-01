"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { CmsSiteKey, CmsSiteSettingsRecord } from "@jurukode/db";
import { saveSiteSettingsAction } from "@/app/actions";

export function SettingsManager({
  siteKey,
  configured,
  initialSettings,
}: {
  siteKey: CmsSiteKey;
  configured: boolean;
  initialSettings: CmsSiteSettingsRecord;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<CmsSiteSettingsRecord>(initialSettings);
  const [announcementLines, setAnnouncementLines] = useState(
    initialSettings.announcementItems.join("\n"),
  );
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await saveSiteSettingsAction({
        siteKey,
        brandName: draft.brandName,
        legalName: draft.legalName,
        tagline: draft.tagline,
        description: draft.description,
        siteUrl: draft.siteUrl,
        contactEmail: draft.contactEmail,
        whatsappPhone: draft.whatsappPhone,
        phoneDisplay: draft.phoneDisplay,
        address: draft.address,
        operatingHours: draft.operatingHours,
        announcementLines,
      });
      setFeedback({ ok: res.ok, message: res.message });
      if (res.ok && res.saved) {
        setDraft(res.saved);
        router.refresh();
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[14px] border border-[#ECEEF2] bg-white p-6"
    >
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
            Nama Brand Tampilan
          </label>
          <input
            type="text"
            required
            value={draft.brandName}
            onChange={(e) =>
              setDraft((p) => ({ ...p, brandName: e.target.value }))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Nama Legal (JSON-LD &amp; Footer)
          </label>
          <input
            type="text"
            required
            value={draft.legalName}
            onChange={(e) =>
              setDraft((p) => ({ ...p, legalName: e.target.value }))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Nomor WhatsApp (Format 628xxx tanpa +)
          </label>
          <input
            type="text"
            required
            value={draft.whatsappPhone}
            onChange={(e) =>
              setDraft((p) => ({ ...p, whatsappPhone: e.target.value }))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Format Tampil Nomor HP
          </label>
          <input
            type="text"
            required
            value={draft.phoneDisplay}
            onChange={(e) =>
              setDraft((p) => ({ ...p, phoneDisplay: e.target.value }))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Email Kontak Resmi
          </label>
          <input
            type="email"
            required
            value={draft.contactEmail}
            onChange={(e) =>
              setDraft((p) => ({ ...p, contactEmail: e.target.value }))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            URL Kanonik Situs
          </label>
          <input
            type="url"
            required
            value={draft.siteUrl}
            onChange={(e) =>
              setDraft((p) => ({ ...p, siteUrl: e.target.value }))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Alamat / Area Layanan
          </label>
          <input
            type="text"
            required
            value={draft.address}
            onChange={(e) =>
              setDraft((p) => ({ ...p, address: e.target.value }))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#374151]">
            Jam Operasional
          </label>
          <input
            type="text"
            required
            value={draft.operatingHours}
            onChange={(e) =>
              setDraft((p) => ({ ...p, operatingHours: e.target.value }))
            }
            className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[12px] font-medium text-[#374151]">
          Tagline Utama
        </label>
        <input
          type="text"
          required
          value={draft.tagline}
          onChange={(e) =>
            setDraft((p) => ({ ...p, tagline: e.target.value }))
          }
          className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
        />
      </div>

      <div>
        <label className="block text-[12px] font-medium text-[#374151]">
          Deskripsi Footer &amp; Metadata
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
          Announcement Bar Items (Satu kalimat per baris)
        </label>
        <textarea
          rows={4}
          value={announcementLines}
          onChange={(e) => setAnnouncementLines(e.target.value)}
          className="mt-1 w-full rounded-[8px] border border-[#D1D5DB] px-3 py-2 text-[13px]"
        />
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={!configured || isPending}
          className="rounded-[8px] bg-[#145CF2] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#0F4CD1] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Menyimpan..." : "Simpan Pengaturan Situs"}
        </button>
      </div>
    </form>
  );
}
