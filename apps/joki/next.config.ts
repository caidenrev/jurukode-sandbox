import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@jurukode/ui", "@jurukode/seo", "@jurukode/content", "@jurukode/db"],
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/pricing",
        destination: "/harga",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
