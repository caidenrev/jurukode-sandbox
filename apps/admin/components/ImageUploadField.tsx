"use client";

import { useState, type ChangeEvent } from "react";
import type { CmsSiteKey, UploadMediaInput } from "@jurukode/db";
import { Image as ImageIcon, Upload } from "lucide-react";

export function ImageUploadField({
  label,
  value,
  onChange,
  siteKey,
  folder = "portfolio",
  placeholder = "https://... atau /images/showcase-1.svg",
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  siteKey: CmsSiteKey;
  folder?: UploadMediaInput["folder"];
  placeholder?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("siteKey", siteKey);
      body.append("folder", folder);

      const response = await fetch("/api/upload", {
        method: "POST",
        body,
      });
      const json = (await response.json()) as {
        publicUrl?: string;
        error?: string;
      };
      if (!response.ok || !json.publicUrl) {
        setError(json.error ?? "Upload gambar gagal.");
      } else {
        onChange(json.publicUrl);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload gagal.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-[12px] font-medium text-[#374151]">
        {label}
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="min-w-[220px] flex-1 rounded-[8px] border border-[#D1D5DB] bg-white px-3 py-2 text-[13px] text-[#111827] outline-none focus:border-[#145CF2]"
        />
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-[12px] font-medium text-[#374151] hover:bg-[#F3F4F6]">
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{uploading ? "Mengunggah..." : "Upload File"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml,image/avif"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>
      {error && <p className="text-[11px] text-red-600">{error}</p>}
      {value && (
        <div className="mt-1.5 flex items-center gap-2.5 rounded-[8px] border border-[#ECEEF2] bg-[#F9FAFB] p-2 text-[11px] text-[#6B7280]">
          {/* Preview supports arbitrary CMS URLs before Next Image domain allowlisting */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview gambar"
            className="h-10 w-10 shrink-0 rounded-[6px] border border-[#E5E7EB] bg-white object-cover object-top"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 font-medium text-[#374151]">
              <ImageIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>URL Gambar Aktif</span>
            </div>
            <p className="truncate text-[11px] text-[#6B7280]">{value}</p>
          </div>
        </div>
      )}
    </div>
  );
}
