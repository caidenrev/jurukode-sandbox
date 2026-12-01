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
      {
        source: "/services/website-development",
        destination: "/jasa-pembuatan-website",
        permanent: true,
      },
      {
        source: "/services/mobile-development",
        destination: "/jasa-pembuatan-aplikasi",
        permanent: true,
      },
      {
        source: "/services/ai-automation",
        destination: "/jasa-ai",
        permanent: true,
      },
      {
        source: "/jasa-desain-ui-ux",
        destination: "/services/ui-ux-design",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
