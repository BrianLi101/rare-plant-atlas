import type { PlantListing } from "../types";

export const pinkCuprea: PlantListing = {
  identity: {
    id: "alocasia-cuprea-variegated-pink",
    slug: "alocasia-cuprea-variegated-pink",
    genus: "Alocasia",
    species: "cuprea", tradeName: "Alocasia Cuprea Variegated", variantLabel: "Pink",
    aliases: ["Alocasia Cuprea Pink", "Pink Cuprea"],
    matchPhrases: ["alocasia", "cuprea", "pink"],
    mustExcludePhrases: ["aurea", "latte", "gold", "mint", "x"],
  },
  origin: "Cultivated selection",
  family: "Araceae",
  rarity: "Ultra-Rare",
  priceRange: {
    currency: "USD",
    min: 350,
    max: 550,
    lastObserved: new Date("2026-12-27"),
  },
  images: { hero: "/plants/alocasia-cuprea-variegated-pink/hero.jpg" },
  colors: {
    primary: "#2a1817",
    accent: "#f0ad9d",
    gradient: ["#2a1817", "#111410"],
  },
  seoDescription: "Compare Alocasia Cuprea Variegated Pink asking prices, seller availability and price history from tracked nursery listings.",
  lastReviewed: new Date("2026-12-27"),
  fullProfileStatus: "none",
  faq: {
    categories: [
      {
        category: "Pricing",
        items: [
          {
            question: "What’s a reasonable price to pay for pink variegated Alocasia cuprea?",
            answer: "Budget $350 for a nursery-selected Pink/Albo plant or $550 to choose the exact plant. Both prices come from Rare Plant Fairy’s December 2026 listings.",
          },
        ],
      },
    ],
  },
};
