import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    // Reduce parallel worker memory pressure during static generation
    workerThreads: false,
    cpus: 2,
  },
};

export default nextConfig;
