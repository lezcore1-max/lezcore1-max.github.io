import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH="/portfolio" when deploying to a GitHub Pages project subpath
// (leave unset for Vercel or user/org pages like https://<user>.github.io/).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/+$/, "") || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(basePath ? { basePath } : {}),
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
