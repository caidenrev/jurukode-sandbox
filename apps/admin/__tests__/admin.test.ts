import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveSiteKey } from "../lib/auth";
import { buildSeedBundleForSite } from "../lib/seed";

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.name === "node_modules" ||
      entry.name === ".next" ||
      entry.name === "__tests__"
    ) {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(fullPath));
    } else if (/\.(ts|tsx|mdx)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

describe("apps/admin studio CMS & public site isolation", () => {
  it("resolves siteKey safely with fallback to agency", () => {
    expect(resolveSiteKey("agency")).toBe("agency");
    expect(resolveSiteKey("joki")).toBe("joki");
    expect(resolveSiteKey("invalid")).toBe("agency");
    expect(resolveSiteKey(undefined)).toBe("agency");
  });

  it("builds complete seed bundles for both agency and joki", async () => {
    const originalCwd = process.cwd();
    const adminDir = path.resolve(__dirname, "..");
    process.chdir(adminDir);
    try {
      const agencySeed = await buildSeedBundleForSite("agency");
      expect(agencySeed.pricingPackages).toHaveLength(17);
      expect(agencySeed.services.length).toBeGreaterThanOrEqual(6);
      expect(agencySeed.portfolios.length).toBeGreaterThanOrEqual(5);
      expect(agencySeed.blogPosts.length).toBeGreaterThanOrEqual(2);
      expect(agencySeed.testimonials.length).toBeGreaterThanOrEqual(3);
      expect(agencySeed.teamMembers.length).toBeGreaterThanOrEqual(4);

      const jokiSeed = await buildSeedBundleForSite("joki");
      expect(jokiSeed.pricingPackages).toHaveLength(44);
      expect(jokiSeed.services).toHaveLength(11);
      expect(jokiSeed.portfolios.length).toBeGreaterThanOrEqual(5);
      expect(jokiSeed.blogPosts.length).toBeGreaterThanOrEqual(2);
      expect(jokiSeed.testimonials.length).toBeGreaterThanOrEqual(3);
    } finally {
      process.chdir(originalCwd);
    }
  });

  it("never exposes studio.jurukode.id or admin links inside public agency or joki apps", () => {
    const agencyRoot = path.resolve(__dirname, "../../agency");
    const jokiRoot = path.resolve(__dirname, "../../joki");

    for (const filePath of [
      ...collectSourceFiles(agencyRoot),
      ...collectSourceFiles(jokiRoot),
    ]) {
      const text = fs.readFileSync(filePath, "utf8");
      expect(text).not.toMatch(/studio\.jurukode\.id/i);
      expect(text).not.toMatch(/href\s*=\s*["']\/(admin|studio)/i);
    }
  });
});
