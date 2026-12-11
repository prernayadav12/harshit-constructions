import type { NextConfig } from "next";

/**
 * GitHub Pages only serves static files, so that build (GITHUB_PAGES=true, set
 * by .github/workflows/deploy.yml) is exported as plain HTML under the
 * repository's sub-path. Every other build is a normal Next.js server.
 */
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  // Files ending ".server.ts" need a server (the /api/enquiry route), so the static build skips them.
  pageExtensions: isGitHubPages ? ["tsx", "ts"] : ["tsx", "ts", "server.ts"],
  ...(isGitHubPages && {
    output: "export" as const,
    basePath: process.env.PAGES_BASE_PATH || undefined,
    trailingSlash: true,
  }),
  env: {
    // Empty means "no form endpoint": the forms then tell visitors they are not connected.
    NEXT_PUBLIC_ENQUIRY_ENDPOINT: process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || (isGitHubPages ? "" : "/api/enquiry"),
  },
  images: {
    // Demo imagery is resized by Unsplash's CDN; local images are served as-is.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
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
