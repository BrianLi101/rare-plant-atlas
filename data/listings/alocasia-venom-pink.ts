import type { PlantListing } from "../types";

export const pinkVenom: PlantListing = {
  identity: {
    id: "alocasia-venom-pink",
    slug: "alocasia-venom-pink",
    genus: "Alocasia",
    tradeName: "Alocasia Pink Venom",
    cultivar: "Venom Pink", aliases: ["Alocasia Venom Pink"],
    mustExcludePhrases: ["x", "anthurium"],
  },
  origin: "Cultivated selection",
  family: "Araceae",
  rarity: "Ultra-Rare",
  priceRange: {
    currency: "USD",
    min: 375,
    max: 850,
    lastObserved: new Date("2026-12-27"),
  },
  images: { hero: "/plants/alocasia-venom-pink/hero.jpg" },
  colors: {
    primary: "#27181f",
    accent: "#efa9b7",
    gradient: ["#27181f", "#111410"],
  },
  seoDescription: "Compare Alocasia Pink Venom asking prices, seller availability and price history from tracked nursery listings.",
  lastReviewed: new Date("2026-12-27"),
  fullProfileStatus: "none",
  faq: {
    categories: [
      {
        category: "Pricing",
        items: [
          {
            question: "What’s a reasonable price to pay for Alocasia Pink Venom?",
            answer: "Aim for $375 if the nursery picks your plant. Rare Plant Fairy asked $850 to choose a specific specimen in December 2026.",
          },
        ],
      },
    ],
  },
};
