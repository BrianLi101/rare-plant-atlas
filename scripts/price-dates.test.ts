import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPriceDate } from "../data/price";
import type { PriceListingPoint } from "../data/prices/types";
import { recentPriceTrend } from "../lib/priceTrend";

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
