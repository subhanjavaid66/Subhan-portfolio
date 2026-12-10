import type { NextConfig } from "next";

// `npm run build`         → normal build (deploy to Vercel)
// `npm run build:static`  → fully static site in /out (any static host)
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStatic
    ? { output: "export", images: { unoptimized: true }, trailingSlash: true }
    : { cacheComponents: true, partialPrefetching: true }),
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
