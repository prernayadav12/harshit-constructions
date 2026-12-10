"use client";

/**
 * Custom next/image loader.
 * - Unsplash (demo imagery) is resized by Unsplash's own image CDN.
 * - Local files in /public are served as-is; replace them with appropriately
 *   sized JPG/WebP files (≈2000px wide for full-bleed images).
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 72));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    return url.toString();
  }
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}
