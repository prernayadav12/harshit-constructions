import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllProperties, propertyHref } from "@/data/properties";

// Required by the static (GitHub Pages) build.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  // The static (GitHub Pages) build serves every page with a trailing slash.
  const slash = process.env.GITHUB_PAGES === "true" ? "/" : "";
  const pages = ["", "/about", "/properties", "/land-parcels", "/flats-homes", "/build-your-home", "/gallery", "/contact", "/privacy-policy", "/terms"];
  return [
    ...pages.map((path) => ({
      url: `${base}${path}${slash}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path === "/privacy-policy" || path === "/terms" ? 0.2 : 0.8,
    })),
    // Demo listings are marked noindex, so they are left out of the sitemap.
    ...getAllProperties()
      .filter((p) => !p.isDemo)
      .map((p) => ({ url: `${base}${propertyHref(p)}${slash}`, lastModified: p.listedOn, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
