import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/dev", destination: "/understand", permanent: true },
    ];
  },
};

export default nextConfig;
