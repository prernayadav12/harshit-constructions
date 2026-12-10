import type { Availability, Property } from "@/data/properties";
import { isCategoryId, type CategoryId } from "@/data/categories";
import { propertyAreaSqft } from "./format";

export type Range = { id: string; label: string; min?: number; max?: number };

export const budgetRanges: Range[] = [
  { id: "under-50l", label: "Under ₹50 Lakh", max: 50_00_000 },
  { id: "50l-1cr", label: "₹50 Lakh – ₹1 Cr", min: 50_00_000, max: 1_00_00_000 },
  { id: "1cr-3cr", label: "₹1 Cr – ₹3 Cr", min: 1_00_00_000, max: 3_00_00_000 },
  { id: "above-3cr", label: "Above ₹3 Cr", min: 3_00_00_000 },
  { id: "on-request", label: "Price on Request only" },
];

export const areaRanges: Range[] = [
  { id: "under-1500", label: "Under 1,500 sq ft", max: 1500 },
  { id: "1500-3000", label: "1,500 – 3,000 sq ft", min: 1500, max: 3000 },
  { id: "3000-1acre", label: "3,000 sq ft – 1 acre", min: 3000, max: 43560 },
  { id: "1-5acre", label: "1 – 5 acres", min: 43560, max: 5 * 43560 },
  { id: "above-5acre", label: "Above 5 acres", min: 5 * 43560 },
];

export const sortOptions = [
  { id: "latest", label: "Latest listings" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
] as const;

export type SortId = (typeof sortOptions)[number]["id"];

export type Filters = {
  q: string;
  category: CategoryId | "";
  district: string;
  budget: string;
  area: string;
  availability: Availability | "";
  sort: SortId;
};

export const emptyFilters: Filters = { q: "", category: "", district: "", budget: "", area: "", availability: "", sort: "latest" };

const availabilityValues: Availability[] = ["available", "under-offer", "coming-soon", "sold"];

export function filtersFromParams(params: URLSearchParams): Filters {
  const category = params.get("category") ?? "";
  const availability = params.get("availability") ?? "";
  const sort = params.get("sort") ?? "latest";
  return {
    q: params.get("q") ?? "",
    category: isCategoryId(category) ? category : "",
    district: params.get("district") ?? "",
    budget: budgetRanges.some((r) => r.id === params.get("budget")) ? params.get("budget")! : "",
    area: areaRanges.some((r) => r.id === params.get("area")) ? params.get("area")! : "",
    availability: (availabilityValues as string[]).includes(availability) ? (availability as Availability) : "",
    sort: sortOptions.some((o) => o.id === sort) ? (sort as SortId) : "latest",
  };
}

export function filtersToParams(f: Filters): string {
  const p = new URLSearchParams();
  (Object.keys(f) as (keyof Filters)[]).forEach((k) => {
    const v = f[k];
    if (v && !(k === "sort" && v === "latest")) p.set(k, v);
  });
  const s = p.toString();
  return s ? `?${s}` : "";
}

function inRange(value: number, r: Range) {
  return (r.min === undefined || value >= r.min) && (r.max === undefined || value < r.max);
}

export function applyFilters(list: Property[], f: Filters): Property[] {
  const q = f.q.trim().toLowerCase();
  const budget = budgetRanges.find((r) => r.id === f.budget);
  const area = areaRanges.find((r) => r.id === f.area);

  const out = list.filter((p) => {
    if (f.category && p.category !== f.category) return false;
    if (f.district && p.location.district !== f.district) return false;
    if (f.availability && p.availability !== f.availability) return false;
    if (budget) {
      if (budget.id === "on-request") {
        if (p.price.type !== "on-request") return false;
      } else if (p.price.type !== "fixed" || !inRange(p.price.amount, budget)) return false;
    }
    if (area && !inRange(propertyAreaSqft(p), area)) return false;
    if (q) {
      const hay = [p.title, p.id, p.summary, p.location.locality, p.location.city, p.location.district].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const price = (p: Property) => (p.price.type === "fixed" ? p.price.amount : null);
  return out.sort((a, b) => {
    if (f.sort === "latest") return b.listedOn.localeCompare(a.listedOn);
    const pa = price(a);
    const pb = price(b);
    // "Price on Request" always sorts after priced listings.
    if (pa === null && pb === null) return b.listedOn.localeCompare(a.listedOn);
    if (pa === null) return 1;
    if (pb === null) return -1;
    return f.sort === "price-asc" ? pa - pb : pb - pa;
  });
}

export function activeFilterCount(f: Filters) {
  return (["q", "category", "district", "budget", "area", "availability"] as const).filter((k) => f[k]).length;
}
