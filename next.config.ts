import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
    eslint: {
      ignoreDuringBuilds: true,
    },
    devIndicators: {
      buildActivity: false,
      buildActivityPosition: "top-right", // Or change position
    },
};

export default nextConfig;
