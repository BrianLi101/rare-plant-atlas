import type { PlantListing } from "../types";

export const melanochrysumVariegated: PlantListing = {
  identity: {
    id: "philodendron-melanochrysum-variegated",
    slug: "philodendron-melanochrysum-variegated",
    genus: "Philodendron",
    species: "melanochrysum",
    tradeName: "Philodendron Melanochrysum",
    variantLabel: "Variegated",
    matchPhrases: ["melanochrysum", "variegated"],
    mustExcludePhrases: ["orange", "bonfire", "x", "by"],
  },
  origin: "Cultivated selection",
  family: "Araceae",
  rarity: "Rare",
  priceRange: {
    currency: "USD",
    min: 19.99,
    max: 64.99,
    lastObserved: new Date("2026-12-27"),
  },
  images: { hero: "/plants/philodendron-melanochrysum-variegated/hero.jpg" },
  colors: {
    primary: "#14251e",
    accent: "#cee0a1",
    gradient: ["#14251e", "#101611"],
  },
  seoDescription: "Compare Philodendron Melanochrysum Variegated asking prices for tissue culture and potted plants, excluding Orange Bonfire and other orange forms.",
  lastReviewed: new Date("2026-12-28"),
  fullProfileStatus: "none",
  faq: {
    categories: [
      {
        category: "Pricing",
        items: [
          {
            question: "What’s a reasonable price to pay for Philodendron Melanochrysum Variegated?",
            answer: "Aim for $50–$65 for a starter or small potted plant. In December 2026, Rare Plant Fairy listed a starter at $49.99 and Rare Foliage Plant Co listed a three-inch plant at $64.99.",
          },
        ],
      },
    ],
  },
};
