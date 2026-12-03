import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Clean preview: no dev-tools badge in the corner
  devIndicators: false,
  // Let the sandbox's proxied preview host (and local tooling) load dev assets (HMR, _next/*)
  allowedDevOrigins: ["**.e2b.app", "e2b.app", "127.0.0.1"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
