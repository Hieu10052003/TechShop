import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Pin workspace root to monorepo root so Turbopack can resolve packages
  // from the hoisted root node_modules (npm workspaces).
  turbopack: {
    root: path.resolve(__dirname, "../.."),
  },
  // Transpile workspace packages (shared types, validators).
  transpilePackages: ["@techshop/shared"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "via.placeholder.com" },
      { protocol: "https", hostname: "picsum.photos" },
      // Backend serves uploaded images
      { protocol: "http", hostname: "localhost" },
      { protocol: "https", hostname: "localhost" },
    ],
  },
};

export default nextConfig;
