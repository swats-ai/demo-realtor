import { img } from "./images";

/** Rasgos por los que se puede filtrar en /neighborhoods (etiquetas en src/i18n/ui.ts). */
export const traits = ["on-foot", "historic", "parks", "water", "schools", "space"] as const;
export type Trait = (typeof traits)[number];

export type Neighborhood = {
  slug: string;
  name: string;
  /** Una línea que captura el carácter del barrio. */
  hook: string;
  description: string;
  image: string;
  alt: string;
  /** Precio mediano en dólares; se muestra convertido a pesos (src/i18n/money.ts). */
  medianPriceUsd: number;
  vibe: string[];
  /** Solo rasgos que la descripción del barrio respalda. */
  traits: Trait[];
  /** Siempre empieza con los minutos: el filtro de traslado lee ese número. */
  commute: string;
};

export const neighborhoods: Neighborhood[] = [
  {
    slug: "bouldin-creek",
    name: "Bouldin Creek",
    hook: "Walk to South Congress. Sleep under century oaks.",
    description:
      "Bouldin sits on the quiet side of South First, ten minutes on foot from the tacos, the vintage shops and the murals everyone photographs. The streets curve, the lots are deep, and new-build moderns share fences with 1930s bungalows that refuse to leave.",
    image: img.craftsman,
    alt: "Gray craftsman house with a stone chimney and a deep front porch on a wide lawn",
    medianPriceUsd: 1400000,
    vibe: ["Walkable", "Tree canopy", "Bungalows and moderns"],
    traits: ["on-foot", "historic"],
    commute: "8 minutes to downtown",
  },
  {
    slug: "travis-heights",
    name: "Travis Heights",
    hook: "Rolling streets, Stacy Park and a river view on the way home.",
    description:
      "Travis Heights is what people picture when they say old Austin: hills that actually roll, a creek-side park with a spring-fed pool, and houses with real stories. It is minutes from the lake trail and Rainey Street, yet you hear owls at night.",
    image: img.bungalow,
    alt: "Dark timber house beside a tree-lined lane in low morning sun",
    medianPriceUsd: 1600000,
    vibe: ["Historic", "Hilly", "Parks and trail"],
    traits: ["historic", "parks", "water"],
    commute: "6 minutes to downtown",
  },
  {
    slug: "clarksville",
    name: "Clarksville",
    hook: "Austin's oldest neighborhood, and still its best-kept secret.",
    description:
      "A pocket of narrow streets west of downtown where cottages have been cared for by the same families for generations. Coffee at the corner, the Blanton a bike ride away, and a level of quiet you cannot find this close to the Capitol anywhere else.",
    image: img.cottage,
    alt: "White shingled house with a wraparound porch and a bright green lawn",
    medianPriceUsd: 1900000,
    vibe: ["Historic", "Central", "Cottages"],
    traits: ["on-foot", "historic"],
    commute: "5 minutes to downtown",
  },
  {
    slug: "mueller",
    name: "Mueller",
    hook: "A planned neighborhood that finally feels lived-in.",
    description:
      "Built on the old airport, Mueller was designed around front porches, pocket parks and a lake you can loop before breakfast. Every third door is a neighbor you actually know. The farmers market and the children's museum are on foot.",
    image: img.townhouse,
    alt: "Two-story modern home with floor-to-ceiling windows glowing at dusk",
    medianPriceUsd: 850000,
    vibe: ["Family", "Porches", "Parks and market"],
    traits: ["on-foot", "parks", "water"],
    commute: "12 minutes to downtown",
  },
  {
    slug: "east-austin",
    name: "East Austin",
    hook: "Where the city's next chapter is being written, block by block.",
    description:
      "East of I-35 is a grid of taquerías, galleries, breweries and studios stitched together by bike lanes. Lofts and modern duplexes sit beside shotgun houses with a fresh coat of paint. It is the most alive part of town, and still the best value close in.",
    image: img.darkModern,
    alt: "White contemporary home with wood-lined terraces above a long pool",
    medianPriceUsd: 720000,
    vibe: ["Creative", "Bikeable", "Lofts and duplexes"],
    traits: ["on-foot"],
    commute: "7 minutes to downtown",
  },
  {
    slug: "tarrytown",
    name: "Tarrytown",
    hook: "Lake Austin light, legacy lots and the shade of Pemberton oaks.",
    description:
      "Tarrytown is old money that does not need to mention it. Wide lots, brick colonials and Hill Country moderns sit under a canopy that predates the city, minutes from the lake, Casis Elementary and the Lions golf course.",
    image: img.brickColonial,
    alt: "Brick and stone house with a double garage on a quiet street",
    medianPriceUsd: 2800000,
    vibe: ["Established", "Lakeside", "Top schools"],
    traits: ["water", "schools", "space"],
    commute: "9 minutes to downtown",
  },
  {
    slug: "westlake-hills",
    name: "Westlake Hills",
    hook: "Views over the lake, and a school district people move for.",
    description:
      "Across the river the terrain climbs, and so do the sightlines. Westlake is glass, limestone and canyon views, with Eanes ISD as the anchor. Homes here are private, generous and ten minutes from the Zilker lawn.",
    image: img.glassHouse,
    alt: "White two-story home with a balcony overlooking a pool and palms",
    medianPriceUsd: 3200000,
    vibe: ["Views", "Privacy", "Eanes schools"],
    traits: ["water", "schools", "space"],
    commute: "14 minutes to downtown",
  },
  {
    slug: "hill-country",
    name: "The Hill Country",
    hook: "Acreage, dark skies and a forty-minute drive back to the city.",
    description:
      "Dripping Springs, Wimberley and the ranch roads in between. Limestone creeks, live oaks that take three people to hug, and enough land to keep a garden, a horse or simply the quiet. Fiber internet has arrived, so the office comes with you.",
    image: img.hillCountry,
    alt: "Green hills around a stone circle under a sunset sky",
    medianPriceUsd: 1700000,
    vibe: ["Acreage", "Dark skies", "Creeks and oaks"],
    traits: ["space"],
    commute: "40 minutes to downtown",
  },
];

export const getNeighborhood = (slug: string) => neighborhoods.find((n) => n.slug === slug);
