/**
 * PROJECT GALLERY
 * All entries are demonstration imagery until real project photographs are
 * supplied. Set `demo: false` on the image (see images.ts) once replaced.
 * `before` enables the before/after comparison in the lightbox.
 */
import { images, type SiteImage } from "./images";

export const galleryCategories = [
  "Residential Homes",
  "Luxury Villas",
  "Land Parcels",
  "Plotted Developments",
  "Construction Projects",
  "Commercial Properties",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryCategory;
  location: string;
  description: string;
  image: SiteImage;
  /** Optional "before" photograph for a before/after comparison. */
  before?: SiteImage;
  /** Controls masonry height: tall | square | wide. */
  shape: "tall" | "square" | "wide";
};

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Courtyard Residence",
    category: "Residential Homes",
    location: "Lucknow",
    description: "A family home arranged around an open courtyard, bringing light and air into every room.",
    image: images.haveliCourtyard,
    shape: "tall",
  },
  {
    id: "g2",
    title: "Garden Villa",
    category: "Luxury Villas",
    location: "Lucknow",
    description: "Stone, timber and water — a villa composed around its garden and pool.",
    image: images.villaPoolStone,
    shape: "wide",
  },
  {
    id: "g3",
    title: "Open Land Parcel",
    category: "Land Parcels",
    location: "Uttar Pradesh",
    description: "Agricultural land with water channels — the kind of parcel we evaluate with buyers on site.",
    image: images.landChannels,
    shape: "square",
  },
  {
    id: "g4",
    title: "Home Construction — Frame to Finish",
    category: "Construction Projects",
    location: "Lucknow",
    description: "Before and after: a home taken from structure to finished residence. Demonstration pairing of unrelated photographs.",
    image: images.homeDusk,
    before: images.constructionScaffold,
    shape: "wide",
  },
  {
    id: "g5",
    title: "Plotted Layout",
    category: "Plotted Developments",
    location: "Lucknow outskirts",
    description: "A planned residential layout with marked plots, internal roads and early homes.",
    image: images.landPlotted,
    shape: "square",
  },
  {
    id: "g6",
    title: "Contemporary Family Home",
    category: "Residential Homes",
    location: "Lucknow",
    description: "Brick, render and generous balconies on a compact urban plot.",
    image: images.homeModernA,
    shape: "tall",
  },
  {
    id: "g7",
    title: "Commercial Frontage",
    category: "Commercial Properties",
    location: "Lucknow",
    description: "A glass-fronted commercial building set back behind mature trees.",
    image: images.commercialGlass,
    shape: "square",
  },
  {
    id: "g8",
    title: "White Villa with Pool",
    category: "Luxury Villas",
    location: "Uttar Pradesh",
    description: "Clean lines, deep overhangs and an outdoor lounge facing the pool.",
    image: images.villaWhite,
    shape: "square",
  },
  {
    id: "g9",
    title: "Residential Towers in Progress",
    category: "Construction Projects",
    location: "Lucknow",
    description: "Structural work under way on a residential development.",
    image: images.constructionTowers,
    shape: "tall",
  },
  {
    id: "g10",
    title: "Land Parcel from Above",
    category: "Land Parcels",
    location: "Uttar Pradesh",
    description: "Farmland parcels along an access road, photographed during evaluation.",
    image: images.landRoadAerial,
    shape: "wide",
  },
  {
    id: "g11",
    title: "Warm Living Spaces",
    category: "Residential Homes",
    location: "Lucknow",
    description: "Interiors with brass, timber and soft light — finished to the family's taste.",
    image: images.interiorLiving,
    shape: "square",
  },
  {
    id: "g12",
    title: "Village-Edge Development Land",
    category: "Plotted Developments",
    location: "Uttar Pradesh",
    description: "Land at the edge of a settlement, suited to a phased plotted layout.",
    image: images.landVillage,
    shape: "square",
  },
  {
    id: "g13",
    title: "Warehouse Building",
    category: "Commercial Properties",
    location: "Barabanki",
    description: "A modern industrial shed with high clearance and loading access.",
    image: images.warehouse,
    shape: "square",
  },
  {
    id: "g14",
    title: "Modern House at Dusk",
    category: "Luxury Villas",
    location: "Lucknow",
    description: "A contemporary villa with pool deck and lounge, lit for the evening.",
    image: images.villaDusk,
    shape: "tall",
  },
];
