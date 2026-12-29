import type { PlantListing } from "../types";

export const deliciosaMint: PlantListing = {
  identity: {
    id: "monstera-deliciosa-variegated-mint",
    slug: "monstera-deliciosa-variegated-mint",
    genus: "Monstera",
    species: "deliciosa",
    tradeName: "Monstera Deliciosa",
    variantLabel: "Variegated Mint",
    aliases: ["monstera deliciosa mint", "monstera mint large form", "monstera &#8216;mint&#8217; large form"],
    matchPhrases: ["mint"],
    mustExcludePhrases: [
      "white monster", "white mint", "ocean", "jungle", "noid", "no id",
      "intermediate", "yellow", "albo", "aurea", "thai", "small form", "x", "by",
    ],
  },
  origin: "Cultivated selection",
  family: "Araceae",
  rarity: "Rare",
  priceRange: {
    currency: "USD",
    min: 11.99,
    max: 29,
    lastObserved: new Date("2026-12-27"),
  },
  images: { hero: "/plants/monstera-deliciosa-variegated-mint/hero.jpg" },
  colors: {
    primary: "#14251e",
    accent: "#c5e2cb",
    gradient: ["#14251e", "#101611"],
  },
  seoDescription: "Track Monstera Deliciosa Variegated Mint asking prices for tissue culture and large-form plants, excluding Ocean Mint, Jungle Mint and White Monster.",
  lastReviewed: new Date("2026-12-28"),
  fullProfileStatus: "none",
  faq: {
    categories: [
      {
        category: "Pricing",
        items: [
          {
            question: "What’s a reasonable price to pay for Monstera Deliciosa Variegated Mint?",
            answer: "Use $29 as a reference for a large-form plant. Rare Plant Fairy listed one at that price in December 2026.",
          },
        ],
      },
    ],
  },
};
