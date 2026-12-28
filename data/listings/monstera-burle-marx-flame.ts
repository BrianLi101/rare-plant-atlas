import type { PlantListing } from "../types";

const IMG = "/plants/monstera-burle-marx-flame";

export const monsteraBurleMarxFlame: PlantListing = {
  identity: {
    id: "monstera-burle-marx-flame",
    slug: "monstera-burle-marx-flame",
    genus: "Monstera",
    tradeName: "Monstera Burle Marx Flame",
    aliases: [
      "burle marx flame monstera",
      "monstera burlemarx flame",
      "burle marx flame",
    ],
    mustExcludePhrases: ["x", "varieg", "aurea", "lava", "albo", "mint", "pink"],
  },
  tagline:
    "Flame-cut foliage with real collector appeal, now finally accessible through broad tissue culture supply.",
  origin: "Roberto Burle Marx collection, Brazil. Wild origin unconfirmed.",
  family: "Araceae",
  rarity: "Rare",
  priceRange: {
    currency: "USD",
    min: 5.99,
    max: 130,
    lastObserved: new Date("2026-12-27"),
    note: "Current tissue culture and starter plant pricing sits under $50. Larger acclimated plants may still command a premium over this range.",
  },
  images: {
    hero: `${IMG}/hero.jpg`,
  },
  colors: {
    primary: "#10130f",
    accent: "#97b26d",
    gradient: ["#182018", "#11150f"],
  },
  marketNote:
    "Burle Marx Flame has moved from wishlist Monstera to realistic entry-level collector buy. Costa Farms now sells it directly, and specialty sellers are offering both tissue culture and small rooted plants under $50. The plant is still slow to mature, but the old access barrier has broken.",
  fullProfileStatus: "none",
  seoDescription:
    "Compare Monstera Burle Marx Flame prices for tissue culture, rooted starters and larger plants.",
  quickAnswer:
    "Monstera Burle Marx Flame is a slow-growing climbing Monstera with narrow juvenile leaves that mature into deeply cut, flame-like foliage. It is now widely available in tissue culture, with rooted three-inch plants also available.",
  lastReviewed: new Date("2026-12-27"),
  priceHistory:
    "By April 25, 2026, tracked US listings ranged from $9.99 tissue culture to $49 medium established plants. That signals a major accessibility shift from the earlier collector-only phase, driven by specialty TC sellers and Costa Farms distribution.",
  tissueCultureInfo: {
    status: "widespread",
    note:
      "Tissue culture is now the main reason Burle Marx Flame has become accessible. Orange Lake Nursery and Varietata Labs list TC directly, and Costa Farms is selling established plants built from scaled production rather than limited collector propagation.",
    priceRange: {
      currency: "USD",
      min: 5.99,
      max: 5.99,
      lastObserved: new Date("2026-12-27"),
    },
  },
  availabilityNotes:
    "Available from Costa Farms and specialty online sellers including Orange Lake Nursery and Varietata Labs. Tissue culture is easy to find; acclimated starter plants are also becoming routine.",

  faq: {
    categories: [
      {
        category: "Price & Value",
        items: [
          {
            question: "How much does Monstera Burle Marx Flame cost?",
            answer:
              "On December 27, 2026, available listings ranged from $5.99 for tissue culture to $130 for a nursery plant.",
          },
          {
            question: "What is a fair price for Monstera Burle Marx Flame?",
            answer:
              "Several three-inch pots were listed for $15.99–$19.99 in December. For a higher price, look for established roots and a recent leaf with deep cuts.",
          },
          {
            question: "Why was Monstera Burle Marx Flame expensive before?",
            answer:
              "It used to circulate mostly through specialist collectors and limited nursery stock. Wider tissue culture availability changed the equation by increasing supply and lowering the barrier to entry.",
          },
        ],
      },
      {
        category: "Buying Guidance",
        items: [
          {
            question: "Where can I buy Monstera Burle Marx Flame?",
            answer:
              "Costa Farms now sells it directly online, and specialty shops such as Orange Lake Nursery and Varietata Labs list both tissue culture and starter plants. That makes sourcing much easier than it was even a year ago.",
          },
          {
            question: "Is Monstera Burle Marx Flame available as tissue culture?",
            answer:
              "Yes. Tissue culture is now widely available and is the main reason the plant has become much more affordable. Orange Lake Nursery listed tissue culture at $5.99 on December 27, 2026.",
          },
          {
            question: "Is a tissue culture Monstera Burle Marx Flame worth buying?",
            answer:
              "If you want the cheapest entry point, yes. Just keep expectations realistic: like other Monsteras, TC plants take time to mature because thin juvenile stems slow the path to dramatic fenestration. Buyers who want the look sooner should pay more for an acclimated plant.",
          },
        ],
      },
      {
        category: "Rarity",
        items: [
          {
            question: "Is Monstera Burle Marx Flame still rare?",
            answer:
              "It is still a specialty Monstera, but it is no longer difficult to access. Tissue culture supply has pulled it out of the ultra-rare category for buyers willing to start with a small plant.",
          },
          {
            question: "Is Monstera Burle Marx Flame getting easier to find?",
            answer:
              "Yes. The combination of TC sellers and Costa Farms distribution points to a materially easier market than the collector-only period. Entry pricing under $50 is the clearest sign of that shift.",
          },
        ],
      },
    ],
  },
};
