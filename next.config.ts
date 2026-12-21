import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // The root layout lives under the dynamic [lang] segment, so a plain not-found.tsx
    // cannot be composed with it; see app/global-not-found.tsx.
    globalNotFound: true,
  },
};

export default nextConfig;
