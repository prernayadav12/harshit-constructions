import { categories } from "@/data/categories";

export type NavItem = { label: string; href: string; children?: { label: string; href: string; description?: string }[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Properties",
    href: "/properties",
    children: [
      { label: "Residential Plots", href: "/properties?category=residential-plots", description: "Plots to build your future home" },
      { label: "Land Parcels", href: "/properties?category=land-parcels", description: "Large parcels across Uttar Pradesh" },
      { label: "Flats & Apartments", href: "/properties?category=flats-apartments", description: "Thoughtfully located apartments" },
      { label: "Independent Houses", href: "/properties?category=independent-houses", description: "Ready-to-move homes and villas" },
      { label: "Commercial Properties", href: "/properties?category=commercial", description: "Land and space for business" },
      { label: "Industrial Land", href: "/properties?category=industrial-agricultural", description: "Industrial, warehouse & agricultural" },
    ],
  },
  { label: "Land Parcels", href: "/land-parcels" },
  { label: "Flats & Homes", href: "/flats-homes" },
  { label: "Build Your Home", href: "/build-your-home" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  explore: [
    { label: "About", href: "/about" },
    { label: "Properties", href: "/properties" },
    { label: "Land Parcels", href: "/land-parcels" },
    { label: "Flats & Homes", href: "/flats-homes" },
    { label: "Build Your Home", href: "/build-your-home" },
    { label: "Project Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  categories: categories.map((c) => ({ label: c.title, href: `/properties?category=${c.id}` })),
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms" },
  ],
};
