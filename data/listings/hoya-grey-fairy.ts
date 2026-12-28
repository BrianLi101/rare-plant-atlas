import type { PlantListing } from "../types";

export const greyFairy: PlantListing = {
  identity: {
    id: "hoya-grey-fairy",
    slug: "hoya-grey-fairy",
    genus: "Hoya",
    tradeName: "Hoya Grey Fairy",
    aliases: ["Gray Fairy"],
    matchPhrases: ["hoya"],
    mustExcludePhrases: ["x"],
  },
  origin: "Cultivated selection",
  family: "Apocynaceae",
  rarity: "Rare",
  priceRange: {
    currency: "USD",
    min: 39.99,
    max: 199.99,
    lastObserved: new Date("2026-12-27"),
  },
  images: { hero: "/plants/hoya-grey-fairy/hero.jpg" },
  colors: {
    primary: "#142322",
    accent: "#b7d5ca",
    gradient: ["#142322", "#101517"],
  },
  seoDescription: "Compare Hoya Grey Fairy asking prices and seller availability, including plants sold as Mathilde Silver Grey Fairy.",
  lastReviewed: new Date("2026-12-27"),
  fullProfileStatus: "none",
  faq: {
    categories: [
      {
        category: "Pricing",
        items: [
          {
            question: "What’s a reasonable price to pay for Hoya Grey Fairy?",
            answer: "Aim for $40 for a two-inch plant or $50 for one with multiple growth points. Both prices come from Rare Foliage Plant Co’s December 2026 listings.",
          },
        ],
      },
    ],
  },
};
