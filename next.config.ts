import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    domains: ['localhost'],
  },
  experimental: {
    optimizePackageImports: ['@/components'],
  },
};

export default nextConfig;
