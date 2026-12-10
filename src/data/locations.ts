/**
 * COVERAGE AREAS — configurable.
 *
 * These are the places drawn on the "Our Roots" map. They describe where the
 * team works or can assist, not a promise that listings exist in each place:
 * the number of current listings is counted from the property database
 * (matched by `district`). Add, remove or edit entries freely.
 *
 * `lat`/`lng` position the marker on the illustrative Uttar Pradesh map.
 */

export type CoverageArea = {
  id: string;
  name: string;
  /** Must match `location.district` in properties.ts for listing counts. */
  district: string;
  lat: number;
  lng: number;
  kind: "home" | "nearby" | "region";
  note: string;
};

export const coverageAreas: CoverageArea[] = [
  {
    id: "lucknow",
    name: "Lucknow",
    district: "Lucknow",
    lat: 26.85,
    lng: 80.95,
    kind: "home",
    note: "Our home city — plots, land parcels, flats, homes and commercial property across the city and its growth corridors.",
  },
  { id: "barabanki", name: "Barabanki", district: "Barabanki", lat: 26.93, lng: 81.19, kind: "nearby", note: "Industrial, warehouse and agricultural land east of Lucknow." },
  { id: "unnao", name: "Unnao", district: "Unnao", lat: 26.55, lng: 80.49, kind: "nearby", note: "Land along the Lucknow–Kanpur corridor." },
  { id: "sitapur", name: "Sitapur", district: "Sitapur", lat: 27.57, lng: 80.68, kind: "nearby", note: "Land opportunities north along Sitapur Road." },
  { id: "raebareli", name: "Raebareli", district: "Raebareli", lat: 26.23, lng: 81.23, kind: "nearby", note: "Residential and agricultural land to the south-east." },
  { id: "kanpur", name: "Kanpur", district: "Kanpur Nagar", lat: 26.45, lng: 80.33, kind: "region", note: "Commercial and industrial requirements, on request." },
  { id: "ayodhya", name: "Ayodhya", district: "Ayodhya", lat: 26.8, lng: 82.2, kind: "region", note: "Residential plots and land, on request." },
  { id: "hardoi", name: "Hardoi", district: "Hardoi", lat: 27.4, lng: 80.13, kind: "region", note: "Agricultural land, on request." },
  { id: "prayagraj", name: "Prayagraj", district: "Prayagraj", lat: 25.44, lng: 81.85, kind: "region", note: "Assistance on request." },
  { id: "varanasi", name: "Varanasi", district: "Varanasi", lat: 25.32, lng: 82.97, kind: "region", note: "Assistance on request." },
  { id: "agra", name: "Agra", district: "Agra", lat: 27.18, lng: 78.01, kind: "region", note: "Assistance on request." },
  { id: "gorakhpur", name: "Gorakhpur", district: "Gorakhpur", lat: 26.76, lng: 83.37, kind: "region", note: "Assistance on request." },
];

/** Neighbourhoods and corridors in and around Lucknow, listed beside the map. */
export const lucknowCorridors = [
  "Gomti Nagar & Extension",
  "Sultanpur Road",
  "Shaheed Path",
  "Raebareli Road",
  "Kanpur Road",
  "Faizabad Road",
  "Sitapur Road",
  "Malihabad",
];
