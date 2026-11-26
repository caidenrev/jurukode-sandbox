import fs from "node:fs";
import path from "node:path";

export function getAgencyBlogDir(): string {
  const cwdBlogDir = path.join(process.cwd(), "content", "blog");
  if (fs.existsSync(cwdBlogDir)) {
    return cwdBlogDir;
  }

  const appRootBlogDir = path.join(
    process.cwd(),
    "apps",
    "agency",
    "content",
    "blog",
  );
  if (fs.existsSync(appRootBlogDir)) {
    return appRootBlogDir;
  }

  return cwdBlogDir;
}
