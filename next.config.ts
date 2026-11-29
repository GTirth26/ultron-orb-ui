import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ultron-orb-ui",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;