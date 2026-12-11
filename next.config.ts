import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Served at tools.thelab.you/labdesign (and optionally design.thelab.you with a rewrite).
  basePath: "/labdesign",
  experimental: {
    agentUpgrade: "security",
  },
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
