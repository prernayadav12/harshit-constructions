import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Required by the static (GitHub Pages) build.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${base}/sitemap.xml`,
  };
}
