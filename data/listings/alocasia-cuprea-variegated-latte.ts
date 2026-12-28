import type { PlantListing } from "../types";

export const latte: PlantListing = {
  identity: {
    id: "alocasia-cuprea-variegated-latte",
    slug: "alocasia-cuprea-variegated-latte",
    genus: "Alocasia",
    species: "cuprea", tradeName: "Alocasia Cuprea", variantLabel: "Caramel Latte",
    aliases: ["Cuprea Latte"], matchPhrases: ["alocasia", "cuprea", "latte"],
    mustExcludePhrases: ["x", "pink"],
  },
  origin: "Cultivated selection",
  family: "Araceae",
  rarity: "Ultra-Rare",
  priceRange: {
    currency: "USD",
    min: 950,
    max: 950,
    lastObserved: new Date("2026-12-27"),
  },
  images: { hero: "/plants/alocasia-cuprea-variegated-latte/hero.jpg" },
  colors: {
    primary: "#2d2117",
    accent: "#e4b472",
    gradient: ["#2d2117", "#111410"],
  },
  seoDescription: "Compare Alocasia Cuprea Caramel Latte asking prices, seller availability and price history from tracked nursery listings.",
  lastReviewed: new Date("2026-12-27"),
  fullProfileStatus: "none",
  faq: {
    categories: [
      {
        category: "Pricing",
        items: [
          {
            question: "What’s a reasonable price to pay for Alocasia Cuprea Caramel Latte?",
            answer: "Aim for $300 for a three-inch plant. Two were listed at $299.99 in June 2026.",
          },
        ],
      },
    ],
  },
};
