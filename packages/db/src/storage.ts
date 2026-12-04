import type { SupabaseClient } from "@supabase/supabase-js";
import type { CmsSiteKey } from "./types";
import { sanitizeFilename } from "./validation";

export const CMS_MEDIA_BUCKET = "media";
export const CMS_MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
export const CMS_ALLOWED_IMAGE_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
  "image/avif",
] as const;

export interface UploadMediaInput {
  siteKey: CmsSiteKey;
  folder: "portfolio" | "services" | "blog" | "avatars" | "team" | "general";
  filename: string;
  contentType: string;
  data: ArrayBuffer | Uint8Array | Buffer;
}

export interface UploadedMediaResult {
  objectKey: string;
  publicUrl: string;
}

/**
 * Storage abstraction so Supabase Storage can be swapped to AWS S3 / CloudFront
 * without modifying admin forms or page components.
 */
export interface MediaStorageAdapter {
  uploadImage(input: UploadMediaInput): Promise<UploadedMediaResult>;
  deleteImage(objectKey: string): Promise<void>;
}

const MIME_TO_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/svg+xml": "svg",
  "image/avif": "avif",
};

export function validateUploadInput(input: UploadMediaInput): void {
  const mime = input.contentType.toLowerCase();
  if (!CMS_ALLOWED_IMAGE_MIME_TYPES.includes(mime as (typeof CMS_ALLOWED_IMAGE_MIME_TYPES)[number])) {
    throw new Error(
      `Tipe file '${input.contentType}' tidak didukung. Gunakan PNG, JPG, WEBP, AVIF, atau SVG.`,
    );
  }
  const size =
    input.data instanceof ArrayBuffer ? input.data.byteLength : input.data.byteLength;
  if (size <= 0 || size > CMS_MAX_UPLOAD_BYTES) {
    throw new Error("Ukuran file maksimal adalah 5 MB.");
  }
}

export function buildMediaObjectKey(input: Pick<UploadMediaInput, "siteKey" | "folder" | "filename" | "contentType">): string {
  const extFromMime = MIME_TO_EXT[input.contentType.toLowerCase()] ?? "webp";
  const baseName = sanitizeFilename(input.filename.replace(/\.[^/.]+$/, ""));
  const stamp = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 7);
  return `${input.siteKey}/${input.folder}/${stamp}-${rand}-${baseName}.${extFromMime}`;
}

export class SupabaseMediaStorageAdapter implements MediaStorageAdapter {
  constructor(
    private readonly client: SupabaseClient,
    private readonly bucket: string = CMS_MEDIA_BUCKET,
  ) {}

  async uploadImage(input: UploadMediaInput): Promise<UploadedMediaResult> {
    validateUploadInput(input);
    const objectKey = buildMediaObjectKey(input);
    const body = input.data instanceof ArrayBuffer ? new Uint8Array(input.data) : input.data;

    const { error } = await this.client.storage.from(this.bucket).upload(objectKey, body, {
      contentType: input.contentType,
      cacheControl: "31536000",
      upsert: false,
    });

    if (error) {
      throw new Error(`Gagal mengunggah gambar ke storage: ${error.message}`);
    }

    const {
      data: { publicUrl },
    } = this.client.storage.from(this.bucket).getPublicUrl(objectKey);

    return { objectKey, publicUrl };
  }

  async deleteImage(objectKey: string): Promise<void> {
    const cleanKey = objectKey.trim().replace(/^\/+/, "");
    if (!cleanKey) {
      return;
    }
    const { error } = await this.client.storage.from(this.bucket).remove([cleanKey]);
    if (error) {
      throw new Error(`Gagal menghapus file media: ${error.message}`);
    }
  }
}
