/**
 * Demonstration imagery.
 *
 * Every photograph below is a free stand-in from Unsplash (Unsplash License),
 * used until Harshit Constructions supplies its own project photography.
 * None of them show a property offered by the company. Replace `src` with a
 * path in /public (e.g. "/images/projects/villa-01.jpg") or any image URL.
 *
 * See PHOTO-CREDITS.md for the source of each image.
 */

export type SiteImage = {
  src: string;
  alt: string;
  /** True for stand-in photography that does not show the company's own work. */
  demo: boolean;
};

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

const img = (id: string, alt: string): SiteImage => ({ src: unsplash(id), alt, demo: true });

export const images = {
  // ── Lucknow & heritage architecture ──────────────────────────────────────
  rumiDarwazaDusk: img("photo-1628477160043-3f6b3ad54f61", "Rumi Darwaza, Lucknow, at dusk with traffic streaming beneath the arch"),
  rumiDarwazaDay: img("photo-1688287580970-70fe8e0f4bef", "The Rumi Darwaza gateway in Lucknow under a clear sky"),
  domeDusk: img("photo-1787074236362-4a29c77efee7", "An ornate Lucknow dome with glowing arched windows at dusk"),
  husainabad: img("photo-1770915252472-71c8b2c16d10", "Ornate historic building with domes and minarets in Lucknow"),
  imambaraGardens: img("photo-1686483719385-e80703862c10", "A Nawabi-era building beyond landscaped gardens"),
  jaaliCorridor: img("photo-1641803187045-2885879ec5a1", "A sandstone corridor lined with carved jaali screens casting patterned light"),
  jaaliWindow: img("photo-1764753555146-2bd90c9d33f2", "Sunlight streaming through a carved jaali window onto marble"),
  jaaliLattice: img("photo-1783456310361-ba537c7d7a66", "Close view of a geometric stone lattice screen"),
  haveliCourtyard: img("photo-1758911375046-349fffc2742a", "Looking up into a haveli courtyard framed by carved balconies"),
  haveliFacade: img("photo-1777816268165-6db49f49ccaf", "Sandstone haveli facade with arched wooden windows"),
  marbleArches: img("photo-1743501190654-6825a51f0c96", "Scalloped marble arches and columns in a Mughal pavilion"),
  archCorridor: img("photo-1743501190664-69e40d27030e", "Visitors walking through a long arched Mughal corridor"),
  sandstoneArch: img("photo-1763766501854-6734e3367322", "A pointed sandstone archway leading into a shaded interior"),
  archPavilion: img("photo-1743501190639-d2b6bd3d437d", "An open pavilion of carved arches and columns"),
  archStairs: img("photo-1757472022921-1fd5a3473ebf", "Stone stairs rising to an arched doorway"),
  domeRestoration: img("photo-1787074236385-6b4dd0ef7447", "A heritage dome surrounded by restoration scaffolding"),

  // ── Land ─────────────────────────────────────────────────────────────────
  landRoadAerial: img("photo-1630672140970-290903ff233c", "Aerial view of green farmland divided by a road"),
  landChannels: img("photo-1772512799691-004541bc2f7c", "Green agricultural fields crossed by water channels"),
  landOpenField: img("photo-1583479710259-10ccc5e4a9d2", "Aerial view of an open green field"),
  landPatchwork: img("photo-1750353127953-bf1f4943c343", "Patchwork of green rice fields seen from above"),
  landPlotted: img("photo-1774697443203-0f54409d1613", "Aerial view of a residential area with houses and marked plots"),
  landPatchworkWide: img("photo-1646318362784-e959d033064f", "Aerial view of farmland parcels with a road running through"),
  landVillage: img("photo-1792317751944-3c2826fee9c3", "Aerial view of a rural settlement surrounded by fields"),
  landPond: img("photo-1788976865016-23f3a922e8f2", "Aerial view of a pond surrounded by green fields and trees"),
  landHorizon: img("photo-1736664122955-e35a73319de9", "Wide aerial view of green fields and trees"),

  // ── Homes, villas & apartments ───────────────────────────────────────────
  homeDusk: img("photo-1723110994499-df46435aa4b3", "A contemporary Indian home lit up at dusk with a car in the porch"),
  homeModernA: img("photo-1626249893783-cc4a9f66880a", "A modern two-storey house with brick and white render"),
  homeModernB: img("photo-1626249893774-dc11ed24adbe", "A contemporary house with wooden accents and a lawn"),
  homeModernC: img("photo-1626249893889-c044fd88e9f7", "A white and stone-clad family home with balconies"),
  villaPoolStone: img("photo-1607567618395-62fc2d132c3e", "A stone-clad villa beside a swimming pool"),
  villaPool: img("photo-1580587771525-78b9dba3b914", "A modern villa with a swimming pool under a blue sky"),
  villaDusk: img("photo-1706808849780-7a04fbac83ef", "A modern house with a pool and lounge chairs"),
  villaWhite: img("photo-1613977257592-4871e5fcd7c4", "A modern white villa with a swimming pool and outdoor lounge"),
  gardenPavilion: img("photo-1756272219589-20843abee772", "A stone path leading through greenery to a glass entrance"),
  courtyardBench: img("photo-1710262590721-1164c011b97d", "A quiet courtyard with a bench and planting"),
  apartmentWhite: img("photo-1549499090-c9203d2b20ad", "A white residential high-rise against the sky"),
  apartmentColour: img("photo-1639335944967-03b902ead5fd", "A multi-storey residential building with balconies"),
  apartmentsGreen: img("photo-1793028006853-eee83e9afb27", "Residential towers overlooking a green landscape"),
  apartmentBlock: img("photo-1629692747458-b3360f3267d0", "An apartment block with balconies"),

  // ── Interiors ────────────────────────────────────────────────────────────
  interiorLiving: img("photo-1787390629829-abb32b3025c5", "A warm Indian living room with sofas and brass accents"),
  interiorBedroom: img("photo-1633605016186-a8a919b14f5d", "A calm bedroom with panelled walls"),
  interiorConsole: img("photo-1633605016119-a5b266e4c234", "A styled console and wall detail in a modern home"),

  // ── Commercial & industrial ──────────────────────────────────────────────
  commercialGlass: img("photo-1783705094622-f2c01a9787b5", "A glass-fronted commercial building behind trees"),
  commercialConcrete: img("photo-1772642986691-bff3d6f9ac6b", "A modern concrete building with large windows"),
  warehouse: img("photo-1766793110924-98e05b48eadc", "A modern industrial building with a large loading door"),
  loadingDocks: img("photo-1780367261654-45395777b560", "A row of loading docks on a warehouse"),

  // ── Planning & construction ──────────────────────────────────────────────
  blueprintPencil: img("photo-1542621334-a254cf47733d", "Architectural plans with a pencil and scale ruler"),
  architectDrawing: img("photo-1503387762-592deb58ef4e", "An architect drawing plans by hand"),
  planTools: img("photo-1603901622056-0a5bee231395", "Floor plans with drafting tools on a desk"),
  constructionTowers: img("photo-1630061712710-2539eb457c55", "Residential towers under construction"),
  constructionFrame: img("photo-1632201147654-f6f54427e538", "Workers on the concrete frame of a building"),
  constructionScaffold: img("photo-1747192904662-e03e8da1e0ab", "A home under construction wrapped in scaffolding"),
  constructionCrew: img("photo-1645597459770-4d42ef850a18", "Construction workers at work on site"),
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
