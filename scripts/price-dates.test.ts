import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPriceDate } from "../data/price";
import type { PlantPriceHistory, PriceListingPoint } from "../data/prices/types";
import { summarizeHistory } from "./aggregate-history";
import { dailyMedians, recentPriceTrend } from "../lib/priceTrend";

function observation(date: string, price: number): PriceListingPoint {
  return {
    sellerId: "nursery",
    sellerName: "Nursery",
    productUrl: "https://nursery.example/plant",
    growthStage: "plant",
    available: true,
    date,
    price,
    priceHigh: price,
  };
}

test("price dates and chart labels use the UTC snapshot day", () => {
  assert.equal(formatPriceDate("2026-12-27"), "Dec 27, 2026");
  assert.equal(formatPriceDate(new Date("2027-01-01"), false), "Jan 1");
});

test("a single snapshot cannot establish a change between dates", () => {
  const points = [10, 20, 30, 40].map((price) => observation("2026-12-27", price));
  assert.deepEqual(recentPriceTrend(points), { history: [25], change30d: null });
  assert.deepEqual(recentPriceTrend([]), { history: [], change30d: null });
});

test("movement compares daily medians in calendar order across a year boundary", () => {
  const points = [
    observation("2027-01-04", 15),
    observation("2026-12-27", 10),
    observation("2026-12-27", 30),
  ];
  assert.deepEqual(recentPriceTrend(points), { history: [20, 15], change30d: -25 });
});

function historyFor(dates: string[]): PlantPriceHistory {
  return {
    slug: "test",
    lastUpdated: dates[dates.length - 1],
    entries: dates.map((date, i) => ({
      ...observation(date, i + 1),
      title: "Example",
      confidence: "high",
    })),
  };
}

test("one-year charts include the anniversary without changing current prices", () => {
  const history = historyFor(["2025-12-26", "2025-12-27", "2026-03-28", "2026-12-27"]);
  const summary = summarizeHistory(history, new Date("2026-12-27T23:00:00Z"));
  assert.deepEqual(summary.trendListings.map((l) => l.date), [
    "2025-12-27", "2026-03-28", "2026-12-27",
  ]);
  assert.equal(summary.recentListings.length, 1);
  assert.equal(summary.currentMin, 4);
  assert.equal(summary.allTimeMin, 1);
  assert.equal(recentPriceTrend(summary.recentListings).change30d, null);
});

test("a leap-day chart retains last February's final day even with no recent prices", () => {
  const history = historyFor(["2023-02-27", "2023-02-28", "2024-01-01"]);
  const summary = summarizeHistory(history, new Date("2024-02-29"));
  assert.deepEqual(summary.trendListings.map((l) => l.date), ["2023-02-28", "2024-01-01"]);
  assert.equal(summary.recentListings.length, 0);
});

test("median line uses every listing's low price, grouped by actual snapshot date", () => {
  assert.deepEqual(dailyMedians([
    observation("2026-12-27", 90),
    { ...observation("2026-03-28", 10), growthStage: "tc", priceHigh: 70 },
    observation("2026-03-28", 30),
    observation("2026-12-27", 20),
    observation("2026-12-27", 1000),
  ]), [
    { date: "2026-03-28", median: 20 },
    { date: "2026-12-27", median: 90 },
  ]);
});
