/**
 * PROPERTY DATABASE
 * ─────────────────
 * Listings are plain typed objects so they can later be replaced by a CMS or
 * admin dashboard: keep the `Property` shape and swap `properties` for data
 * fetched from your API (see `getAllProperties` / `getPropertyById`).
 *
 * ⚠ Every listing below is DEMONSTRATION DATA (isDemo: true). The titles,
 * prices, sizes, availability and amenities are illustrative only and do not
 * describe a real property offered by Harshit Constructions. Remove them and
 * add verified listings before launch.
 *
 * To add a listing: copy one object, give it a unique `id`, set `isDemo: false`
 * and fill in verified details. Only add `documentation` entries that have
 * actually been verified — the site shows a "shared on request" note otherwise.
 */

import type { CategoryId } from "./categories";
import { images, type SiteImage } from "./images";

export type Availability = "available" | "under-offer" | "coming-soon" | "sold";

export type AreaUnit = "sq ft" | "sq yd" | "sq m" | "acre" | "hectare";

export type Property = {
  /** Unique, URL-safe ID shown to visitors, e.g. "HC-LKO-014". */
  id: string;
  title: string;
  category: CategoryId;
  /** One-line summary for cards. */
  summary: string;
  /** Paragraphs for the detail page. */
  description: string[];
  location: {
    locality: string;
    city: string;
    district: string;
    state: string;
    /** Text passed to Google Maps for the embed on the detail page. */
    mapQuery: string;
  };
  price:
    | { type: "fixed"; amount: number; negotiable?: boolean; note?: string }
    | { type: "on-request"; note?: string };
  area: {
    value: number;
    unit: AreaUnit;
    /** What the figure measures: "Land area", "Plot area", "Built-up area", "Carpet area"… */
    label: string;
  };
  /** Optional secondary measurement, e.g. the plot under an independent house. */
  secondaryArea?: { value: number; unit: AreaUnit; label: string };
  specs?: { label: string; value: string }[];
  images: SiteImage[];
  amenities: string[];
  availability: Availability;
  /** Only verified items. Leave empty to show "documentation shared on request". */
  documentation: { label: string; detail: string }[];
  /** ISO date the listing was added — used for "Latest listings" sorting. */
  listedOn: string;
  featured?: boolean;
  isDemo: boolean;
};

export const availabilityLabels: Record<Availability, string> = {
  available: "Available",
  "under-offer": "Under Offer",
  "coming-soon": "Coming Soon",
  sold: "Sold",
};

const LKO = { city: "Lucknow", district: "Lucknow", state: "Uttar Pradesh" };

export const properties: Property[] = [
  {
    id: "HC-DEMO-101",
    title: "Investment Land Parcel off Sultanpur Road",
    category: "land-parcels",
    summary: "A broad, regular parcel suited to plotted development or long-term holding.",
    description: [
      "A sample listing showing how a large land parcel is presented: a regular, road-accessible parcel on Lucknow's south-eastern growth corridor, suited to a plotted residential development or a long-term land holding.",
      "Our team would walk the boundary with you, share the documents we have verified, and coordinate with the landowner on timelines and terms.",
    ],
    location: { locality: "Sultanpur Road corridor", ...LKO, mapQuery: "Sultanpur Road, Lucknow" },
    price: { type: "on-request" },
    area: { value: 2.5, unit: "acre", label: "Land area" },
    specs: [
      { label: "Road access", value: "Approach road (to be verified)" },
      { label: "Shape", value: "Regular" },
      { label: "Suitable for", value: "Plotted development, holding" },
    ],
    images: [images.landPatchwork, images.landRoadAerial, images.landHorizon],
    amenities: ["Road access", "Electricity line nearby", "Level terrain", "Clear boundary markers"],
    availability: "available",
    documentation: [],
    listedOn: "2026-11-28",
    featured: true,
    isDemo: true,
  },
  {
    id: "HC-DEMO-102",
    title: "East-Facing Residential Plot, Gomti Nagar Extension",
    category: "residential-plots",
    summary: "A well-proportioned plot in an established residential neighbourhood.",
    description: [
      "A sample residential plot listing: an east-facing plot in a settled neighbourhood with schools, markets and hospitals within easy reach.",
      "If you would like to build here, our Build Your Home team can plan a house around the plot's orientation and your family's needs.",
    ],
    location: { locality: "Gomti Nagar Extension", ...LKO, mapQuery: "Gomti Nagar Extension, Lucknow" },
    price: { type: "fixed", amount: 11000000, negotiable: true },
    area: { value: 200, unit: "sq yd", label: "Plot area" },
    specs: [
      { label: "Facing", value: "East" },
      { label: "Road width", value: "To be confirmed" },
    ],
    images: [images.landPlotted, images.homeModernB, images.gardenPavilion],
    amenities: ["Gated neighbourhood", "Water supply", "Electricity", "Park nearby", "Wide internal roads"],
    availability: "available",
    documentation: [],
    listedOn: "2026-11-20",
    featured: true,
    isDemo: true,
  },
  {
    id: "HC-DEMO-103",
    title: "3 BHK Apartment near Shaheed Path",
    category: "flats-apartments",
    summary: "A bright three-bedroom home with balconies and city access.",
    description: [
      "A sample apartment listing: a three-bedroom home on a middle floor, with cross-ventilation, two balconies and quick access to Shaheed Path.",
      "We help buyers compare similar homes, review the paperwork that has been shared, and coordinate visits at a convenient time.",
    ],
    location: { locality: "Shaheed Path", ...LKO, mapQuery: "Shaheed Path, Lucknow" },
    price: { type: "fixed", amount: 9500000 },
    area: { value: 1650, unit: "sq ft", label: "Built-up area" },
    specs: [
      { label: "Bedrooms", value: "3" },
      { label: "Bathrooms", value: "3" },
      { label: "Floor", value: "Middle floor" },
      { label: "Parking", value: "1 covered" },
    ],
    images: [images.apartmentsGreen, images.interiorLiving, images.interiorBedroom],
    amenities: ["Lift", "Power backup", "Covered parking", "Security", "Children's play area", "Clubhouse"],
    availability: "available",
    documentation: [],
    listedOn: "2026-12-02",
    featured: true,
    isDemo: true,
  },
  {
    id: "HC-DEMO-104",
    title: "Courtyard Family Home, Indira Nagar",
    category: "independent-houses",
    summary: "An independent home arranged around a private, light-filled courtyard.",
    description: [
      "A sample independent-house listing: a two-storey family home built around an open courtyard, with a separate family lounge and a terrace.",
      "Independent homes are shown by appointment. Our team arranges the visit and stays with you through every conversation with the owner.",
    ],
    location: { locality: "Indira Nagar", ...LKO, mapQuery: "Indira Nagar, Lucknow" },
    price: { type: "on-request" },
    area: { value: 3200, unit: "sq ft", label: "Built-up area" },
    secondaryArea: { value: 2400, unit: "sq ft", label: "Plot area" },
    specs: [
      { label: "Bedrooms", value: "4" },
      { label: "Floors", value: "Ground + 1" },
      { label: "Parking", value: "2 cars" },
    ],
    images: [images.haveliCourtyard, images.homeDusk, images.interiorLiving],
    amenities: ["Private courtyard", "Terrace", "Modular kitchen", "Car porch", "Borewell"],
    availability: "under-offer",
    documentation: [],
    listedOn: "2026-10-30",
    featured: true,
    isDemo: true,
  },
  {
    id: "HC-DEMO-105",
    title: "Road-Facing Commercial Plot, Kanpur Road",
    category: "commercial",
    summary: "Frontage on a busy arterial road, suited to retail or a showroom.",
    description: [
      "A sample commercial listing: a road-facing plot on Kanpur Road with good visibility, suited to a showroom, retail outlet or office building, subject to permitted use.",
      "We coordinate site visits, discussions with the owner and introductions to architects for commercial layouts.",
    ],
    location: { locality: "Kanpur Road", ...LKO, mapQuery: "Kanpur Road, Lucknow" },
    price: { type: "fixed", amount: 32000000 },
    area: { value: 4500, unit: "sq ft", label: "Plot area" },
    specs: [
      { label: "Frontage", value: "Road-facing" },
      { label: "Permitted use", value: "To be verified" },
    ],
    images: [images.commercialGlass, images.commercialConcrete, images.landRoadAerial],
    amenities: ["Main-road frontage", "High visibility", "Electricity", "Drainage"],
    availability: "available",
    documentation: [],
    listedOn: "2026-11-12",
    featured: true,
    isDemo: true,
  },
  {
    id: "HC-DEMO-106",
    title: "Warehouse-Ready Industrial Land, Barabanki",
    category: "industrial-agricultural",
    summary: "Level industrial land with truck access towards the Faizabad highway.",
    description: [
      "A sample industrial land listing: level land with heavy-vehicle access, suitable for a warehouse or light-industrial use subject to approvals.",
      "We help evaluate access, power availability and permitted use before any commitment is made.",
    ],
    location: { locality: "Faizabad Road side", city: "Barabanki", district: "Barabanki", state: "Uttar Pradesh", mapQuery: "Barabanki, Uttar Pradesh" },
    price: { type: "on-request" },
    area: { value: 1.2, unit: "acre", label: "Land area" },
    specs: [
      { label: "Access", value: "Heavy-vehicle approach" },
      { label: "Terrain", value: "Level" },
    ],
    images: [images.warehouse, images.loadingDocks, images.landOpenField],
    amenities: ["Truck access", "Level terrain", "Power line nearby"],
    availability: "available",
    documentation: [],
    listedOn: "2026-11-05",
    featured: true,
    isDemo: true,
  },
  {
    id: "HC-DEMO-107",
    title: "Mango Orchard Land, Malihabad",
    category: "industrial-agricultural",
    summary: "Agricultural land in Lucknow's celebrated mango belt.",
    description: [
      "A sample agricultural listing: orchard land in the Malihabad mango belt, suited to continued cultivation or a farmhouse, subject to applicable land-use rules.",
      "We help buyers understand the land records that have been shared, irrigation, and access before any decision.",
    ],
    location: { locality: "Malihabad", ...LKO, mapQuery: "Malihabad, Lucknow" },
    price: { type: "on-request" },
    area: { value: 3, unit: "acre", label: "Land area" },
    images: [images.landPond, images.landChannels, images.landVillage],
    amenities: ["Mature orchard", "Irrigation source", "Village road access"],
    availability: "available",
    documentation: [],
    listedOn: "2026-09-18",
    isDemo: true,
  },
  {
    id: "HC-DEMO-108",
    title: "Plot in a Gated Layout, Raebareli Road",
    category: "residential-plots",
    summary: "A compact plot in a planned layout — ideal for a first family home.",
    description: [
      "A sample listing for a plot in a planned, gated layout on Raebareli Road, sized for a compact independent home.",
      "Pair it with our construction coordination service to plan and build your home on the same plot.",
    ],
    location: { locality: "Raebareli Road", ...LKO, mapQuery: "Raebareli Road, Lucknow" },
    price: { type: "fixed", amount: 3600000 },
    area: { value: 1350, unit: "sq ft", label: "Plot area" },
    images: [images.landPlotted, images.homeModernA, images.courtyardBench],
    amenities: ["Gated layout", "Internal roads", "Street lighting", "Park"],
    availability: "coming-soon",
    documentation: [],
    listedOn: "2026-12-06",
    isDemo: true,
  },
  {
    id: "HC-DEMO-109",
    title: "2 BHK Apartment, Faizabad Road",
    category: "flats-apartments",
    summary: "A practical two-bedroom home close to schools and offices.",
    description: [
      "A sample listing for a two-bedroom apartment on Faizabad Road with a balcony, covered parking and everyday conveniences nearby.",
    ],
    location: { locality: "Faizabad Road", ...LKO, mapQuery: "Faizabad Road, Lucknow" },
    price: { type: "fixed", amount: 5800000 },
    area: { value: 1150, unit: "sq ft", label: "Built-up area" },
    specs: [
      { label: "Bedrooms", value: "2" },
      { label: "Bathrooms", value: "2" },
      { label: "Parking", value: "1 covered" },
    ],
    images: [images.apartmentWhite, images.interiorConsole, images.interiorBedroom],
    amenities: ["Lift", "Power backup", "Security", "Covered parking"],
    availability: "available",
    documentation: [],
    listedOn: "2026-10-14",
    isDemo: true,
  },
  {
    id: "HC-DEMO-110",
    title: "Contemporary Villa with Garden, Vrindavan Yojana",
    category: "independent-houses",
    summary: "A generous villa with garden, terrace and room for an extended family.",
    description: [
      "A sample villa listing: a contemporary independent home with a landscaped garden, double-height living room and a family terrace.",
    ],
    location: { locality: "Vrindavan Yojana", ...LKO, mapQuery: "Vrindavan Yojana, Lucknow" },
    price: { type: "fixed", amount: 42500000 },
    area: { value: 4200, unit: "sq ft", label: "Built-up area" },
    secondaryArea: { value: 3600, unit: "sq ft", label: "Plot area" },
    specs: [
      { label: "Bedrooms", value: "5" },
      { label: "Floors", value: "Ground + 2" },
      { label: "Parking", value: "3 cars" },
    ],
    images: [images.villaPoolStone, images.villaDusk, images.interiorLiving],
    amenities: ["Landscaped garden", "Terrace", "Home office", "Servant room", "Solar water heating"],
    availability: "available",
    documentation: [],
    listedOn: "2026-11-24",
    isDemo: true,
  },
  {
    id: "HC-DEMO-111",
    title: "Highway-Adjacent Land Parcel, Unnao",
    category: "land-parcels",
    summary: "A large parcel near the Lucknow–Kanpur corridor for long-horizon investment.",
    description: [
      "A sample listing for a large land parcel near the Lucknow–Kanpur corridor, suited to investors with a long horizon or a phased development plan.",
    ],
    location: { locality: "Lucknow–Kanpur corridor", city: "Unnao", district: "Unnao", state: "Uttar Pradesh", mapQuery: "Unnao, Uttar Pradesh" },
    price: { type: "on-request" },
    area: { value: 5, unit: "acre", label: "Land area" },
    images: [images.landPatchworkWide, images.landHorizon, images.landRoadAerial],
    amenities: ["Highway proximity", "Level terrain", "Road access"],
    availability: "available",
    documentation: [],
    listedOn: "2026-08-22",
    isDemo: true,
  },
  {
    id: "HC-DEMO-112",
    title: "Ground-Floor Showroom Space, Aliganj",
    category: "commercial",
    summary: "Street-level retail space in a busy neighbourhood market.",
    description: ["A sample listing for street-level commercial space in an established neighbourhood market."],
    location: { locality: "Aliganj", ...LKO, mapQuery: "Aliganj, Lucknow" },
    price: { type: "fixed", amount: 18500000 },
    area: { value: 2100, unit: "sq ft", label: "Built-up area" },
    images: [images.commercialConcrete, images.commercialGlass],
    amenities: ["Street frontage", "Power backup", "Parking nearby"],
    availability: "sold",
    documentation: [],
    listedOn: "2026-07-09",
    isDemo: true,
  },
  {
    id: "HC-DEMO-113",
    title: "Residential Plot near Ayodhya Bypass",
    category: "residential-plots",
    summary: "A plot in a fast-growing part of Ayodhya district.",
    description: ["A sample listing for a residential plot in Ayodhya district, shown to illustrate coverage beyond Lucknow."],
    location: { locality: "Bypass area", city: "Ayodhya", district: "Ayodhya", state: "Uttar Pradesh", mapQuery: "Ayodhya, Uttar Pradesh" },
    price: { type: "on-request" },
    area: { value: 2000, unit: "sq ft", label: "Plot area" },
    images: [images.landPlotted, images.landVillage],
    amenities: ["Road access", "Electricity", "Water supply"],
    availability: "available",
    documentation: [],
    listedOn: "2026-10-02",
    isDemo: true,
  },
  {
    id: "HC-DEMO-114",
    title: "Land Parcel on Sitapur Road",
    category: "land-parcels",
    summary: "A mid-sized parcel on Lucknow's northern corridor.",
    description: ["A sample listing for a mid-sized land parcel on Sitapur Road, suited to a farmhouse, school or plotted development subject to permitted use."],
    location: { locality: "Sitapur Road", ...LKO, mapQuery: "Sitapur Road, Lucknow" },
    price: { type: "fixed", amount: 27500000 },
    area: { value: 1.5, unit: "acre", label: "Land area" },
    images: [images.landOpenField, images.landChannels],
    amenities: ["Road access", "Level terrain", "Electricity nearby"],
    availability: "available",
    documentation: [],
    listedOn: "2026-09-30",
    isDemo: true,
  },
];

// ── Access helpers (swap these for CMS/API calls later) ─────────────────────

export function getAllProperties(): Property[] {
  return properties;
}

export function getPropertyById(id: string): Property | undefined {
  const needle = id.toLowerCase();
  return properties.find((p) => p.id.toLowerCase() === needle);
}

export function getFeaturedProperties(limit = 6): Property[] {
  return properties.filter((p) => p.featured).slice(0, limit);
}

export function getSimilarProperties(property: Property, limit = 3): Property[] {
  const others = properties.filter((p) => p.id !== property.id && p.availability !== "sold");
  const sameCategory = others.filter((p) => p.category === property.category);
  const sameDistrict = others.filter((p) => p.category !== property.category && p.location.district === property.location.district);
  return [...sameCategory, ...sameDistrict].slice(0, limit);
}

export function propertyHref(p: Pick<Property, "id">) {
  return `/properties/${p.id.toLowerCase()}`;
}

export const districts = Array.from(new Set(properties.map((p) => p.location.district))).sort();
