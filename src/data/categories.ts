import { images, type SiteImage } from "./images";

export const categoryIds = [
  "land-parcels",
  "residential-plots",
  "flats-apartments",
  "independent-houses",
  "commercial",
  "industrial-agricultural",
] as const;

export type CategoryId = (typeof categoryIds)[number];

export type Category = {
  id: CategoryId;
  number: string;
  title: string;
  /** Short label used in filters, chips and cards. */
  label: string;
  description: string;
  image: SiteImage;
};

export const categories: Category[] = [
  {
    id: "land-parcels",
    number: "01",
    title: "Land Parcels",
    label: "Land Parcel",
    description: "Large residential and investment-oriented land parcels across Uttar Pradesh.",
    image: images.landPatchwork,
  },
  {
    id: "residential-plots",
    number: "02",
    title: "Residential Plots",
    label: "Residential Plot",
    description: "Find the right plot to build your future home.",
    image: images.landPlotted,
  },
  {
    id: "flats-apartments",
    number: "03",
    title: "Flats & Apartments",
    label: "Flat / Apartment",
    description: "Discover thoughtfully located residential apartments.",
    image: images.apartmentsGreen,
  },
  {
    id: "independent-houses",
    number: "04",
    title: "Independent Homes",
    label: "Independent House",
    description: "Explore ready-to-move homes and independent properties.",
    image: images.homeDusk,
  },
  {
    id: "commercial",
    number: "05",
    title: "Commercial Properties",
    label: "Commercial",
    description: "Commercial land and properties for business opportunities.",
    image: images.commercialGlass,
  },
  {
    id: "industrial-agricultural",
    number: "06",
    title: "Industrial & Agricultural Land",
    label: "Industrial / Agricultural",
    description: "Land opportunities for industrial, warehouse, and agricultural requirements.",
    image: images.warehouse,
  },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>;

export function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === "string" && (categoryIds as readonly string[]).includes(value);
}
