import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge, taught about this project's custom @utility classes
 * (globals.css) so it never mistakes them for colour utilities and drops them.
 */
const twMerge = extendTailwindMerge<"custom-placeholder">({
  extend: {
    classGroups: {
      "bg-image": [{ bg: ["jaali", "jaali-dark"] }],
      "custom-placeholder": ["placeholder-value"],
    },
  },
});

/**
 * Joins class names and resolves Tailwind conflicts so the last one wins —
 * e.g. `cn("inline-flex px-7", "hidden px-5")` → `"hidden px-5"`.
 */
export function cn(...parts: (string | false | null | undefined)[]) {
  return twMerge(parts.filter(Boolean).join(" "));
}
