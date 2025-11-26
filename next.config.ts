import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    proxy: true,  // WAJIB SUPAYA proxy.ts HIDUP
  },
};

export default nextConfig;
