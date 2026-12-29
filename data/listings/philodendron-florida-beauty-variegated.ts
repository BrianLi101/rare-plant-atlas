import type { PlantListing } from "../types";

export const floridaBeautyVariegated: PlantListing = {
  identity: {
    id: "philodendron-florida-beauty-variegated",
    slug: "philodendron-florida-beauty-variegated",
    genus: "Philodendron",
    cultivar: "Florida Beauty",
    tradeName: "Philodendron Florida Beauty",
    variantLabel: "Variegated",
    matchPhrases: ["florida beauty"],
    mustExcludePhrases: ["albo", "mint", "brown beauty", "paradise beauty", "x", "by"],
  },
  origin: "Cultivated selection",
  family: "Araceae",
  rarity: "Rare",
  priceRange: {
    currency: "USD",
    min: 7.99,
    max: 59.99,
    lastObserved: new Date("2026-12-27"),
  },
  images: { hero: "/plants/philodendron-florida-beauty-variegated/hero.jpg" },
  colors: {
    primary: "#14251e",
    accent: "#e3d874",
    gradient: ["#14251e", "#101611"],
  },
  seoDescription: "Track Philodendron Florida Beauty Variegated prices and availability for tissue culture and established plants, excluding Albo and crosses.",
  lastReviewed: new Date("2026-12-28"),
  fullProfileStatus: "none",
  faq: {
    categories: [
      {
        category: "Pricing",
        items: [
          {
            question: "What’s a reasonable price to pay for Philodendron Florida Beauty Variegated?",
            answer: "Use $60 as a reference for a four-inch plant. Rare Foliage Plant Co listed one for $59.99 in December 2026.",
          },
        ],
      },
    ],
  },
};
