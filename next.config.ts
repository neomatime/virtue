import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  // Documents and Compliance moved from the Workspace to the intranet; keep old links and bookmarks working.
  async redirects() {
    return ["documents", "compliance"].map((area) => ({ source: `/${area}/:path*`, destination: `/explore/${area}/:path*`, permanent: false }));
  },
};

export default nextConfig;
