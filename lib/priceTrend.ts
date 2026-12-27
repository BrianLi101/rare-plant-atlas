import type { PriceListingPoint } from "../data/prices/types";

// The aggregate already limits recentListings to the current 30-day window.
// Compare dates, never different sellers from a single snapshot.
export function recentPriceTrend(listings: PriceListingPoint[]) {
  const mature = listings.filter((entry) => entry.growthStage === "plant");
  const byDate = new Map<string, number[]>();
  for (const { date, price } of mature.length ? mature : listings) {
    const prices = byDate.get(date) ?? [];
    prices.push(price);
    byDate.set(date, prices);
  }

  const history = Array.from(byDate.keys()).sort().map((date) => {
    const prices = byDate.get(date)!.sort((a, b) => a - b);
    const mid = Math.floor(prices.length / 2);
    return prices.length % 2 ? prices[mid] : (prices[mid - 1] + prices[mid]) / 2;
  });
  const first = history[0];
  const last = history[history.length - 1];
  const change30d = history.length >= 2 && first > 0
    ? +(((last - first) / first) * 100).toFixed(1)
    : null;
  return { history, change30d };
}
