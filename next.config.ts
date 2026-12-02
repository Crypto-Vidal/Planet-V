import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  // /scroll is a static, self-contained page (public/scroll/index.html) — serve it at the clean URL
  async rewrites() {
    return [
      { source: "/scroll", destination: "/scroll/index.html" },
      { source: "/scroll-2", destination: "/scroll-2/index.html" },
    ];
  },
};

export default nextConfig;
