import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project (a stray parent lockfile exists).
  outputFileTracingRoot: import.meta.dirname,
  images: {
    formats: ["image/webp"],
  },
};

export default nextConfig;
