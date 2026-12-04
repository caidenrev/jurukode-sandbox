import { NextResponse } from "next/server";
import { isValidSiteKey, type UploadMediaInput } from "@jurukode/db";
import { requireAdminActionContext } from "@/lib/auth";

const ALLOWED_FOLDERS = new Set<UploadMediaInput["folder"]>([
  "portfolio",
  "services",
  "blog",
  "avatars",
  "team",
  "general",
]);

export async function POST(request: Request) {
  try {
    const { storage } = await requireAdminActionContext();
    const formData = await request.formData();
    const file = formData.get("file");
    const rawSiteKey = String(formData.get("siteKey") ?? "agency");
    const rawFolder = String(formData.get("folder") ?? "portfolio");

    if (!isValidSiteKey(rawSiteKey)) {
      return NextResponse.json({ error: "siteKey tidak valid." }, { status: 400 });
    }
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File gambar tidak ditemukan pada request." },
        { status: 400 },
      );
    }

    const folder: UploadMediaInput["folder"] = ALLOWED_FOLDERS.has(
      rawFolder as UploadMediaInput["folder"],
    )
      ? (rawFolder as UploadMediaInput["folder"])
      : "general";

    const arrayBuffer = await file.arrayBuffer();
    const result = await storage.uploadImage({
      siteKey: rawSiteKey,
      folder,
      filename: file.name || "image.webp",
      contentType: file.type || "image/webp",
      data: arrayBuffer,
    });

    return NextResponse.json(result);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal mengunggah gambar.";
    const status = message.includes("Akses ditolak") ? 403 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
