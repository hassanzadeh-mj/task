import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['@tanstack/react-query'],
  },
  images: {
    domains: ['s2.coinmarketcap.com'],
  },
};

export default nextConfig;
