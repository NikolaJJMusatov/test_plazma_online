import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: {
    position: "top-right",
  },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
