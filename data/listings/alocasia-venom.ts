import type { PlantListing } from "../types";

export const venom: PlantListing = {
  identity: {
    id: "alocasia-venom",
    slug: "alocasia-venom",
    genus: "Alocasia",
    tradeName: "Alocasia Venom",
    cultivar: "Venom",
    mustExcludePhrases: ["pink", "varieg", "albo", "aurea", "mint", "x"],
  },
  origin: "Cultivated selection",
  family: "Araceae",
  rarity: "Rare",
  priceRange: {
    currency: "USD",
    min: 15,
    max: 93,
    lastObserved: new Date("2026-12-27"),
  },
  images: { hero: "/plants/alocasia-venom/hero.jpg" },
  colors: {
    primary: "#17231d",
    accent: "#bfceab",
    gradient: ["#17231d", "#111410"],
  },
  seoDescription: "Compare Alocasia Venom asking prices, seller availability and price history from tracked nursery listings.",
  lastReviewed: new Date("2026-12-27"),
  fullProfileStatus: "none",
  faq: {
    categories: [
      {
        category: "Pricing",
        items: [
          {
            question: "What’s a reasonable price to pay for Alocasia Venom?",
            answer: "Aim for $25 for a four-inch plant. Three sellers had Venom in stock for $15 to $35 in December 2026.",
          },
        ],
      },
    ],
  },
};
