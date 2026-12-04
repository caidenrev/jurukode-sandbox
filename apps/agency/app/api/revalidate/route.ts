import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CMS_CACHE_TAGS, timingSafeTokenMatch } from "@jurukode/db";

const SITE_KEY = "agency" as const;

export async function POST(request: Request) {
  const expectedSecret = process.env.REVALIDATE_SECRET?.trim();
  const providedSecret =
    request.headers.get("x-revalidate-secret")?.trim() ??
    request.headers
      .get("authorization")
      ?.replace(/^Bearer\s+/i, "")
      .trim();

  if (!timingSafeTokenMatch(providedSecret, expectedSecret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { tags?: string[]; paths?: string[] } = {};
  try {
    body = (await request.json()) as { tags?: string[]; paths?: string[] };
  } catch {
    body = {};
  }

  const defaultTags = [
    CMS_CACHE_TAGS.allForSite(SITE_KEY),
    CMS_CACHE_TAGS.portfolios(SITE_KEY),
    CMS_CACHE_TAGS.blog(SITE_KEY),
    CMS_CACHE_TAGS.pricing(SITE_KEY),
    CMS_CACHE_TAGS.services(SITE_KEY),
    CMS_CACHE_TAGS.testimonials(SITE_KEY),
    CMS_CACHE_TAGS.teamMembers(SITE_KEY),
    CMS_CACHE_TAGS.settings(SITE_KEY),
  ];

  const tagsToRevalidate =
    Array.isArray(body.tags) && body.tags.length > 0 ? body.tags : defaultTags;

  for (const tag of tagsToRevalidate) {
    revalidateTag(tag, { expire: 0 });
  }

  revalidatePath("/", "layout");
  if (Array.isArray(body.paths)) {
    for (const p of body.paths) {
      if (typeof p === "string" && p.startsWith("/")) {
        revalidatePath(p);
      }
    }
  }

  return NextResponse.json({
    ok: true,
    siteKey: SITE_KEY,
    revalidatedTags: tagsToRevalidate,
  });
}
