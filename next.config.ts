import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ddi-cdn.deepsearch.com',
      },
    ],
  },
};

export default nextConfig;
