import type { PriceListingPoint } from "../data/prices/types";

// One observation per listing, using the same asking price as the chart dots.
export function dailyMedians(listings: PriceListingPoint[]) {
  const byDate = new Map<string, number[]>();
  for (const { date, price } of listings) {
    const prices = byDate.get(date) ?? [];
    prices.push(price);
    byDate.set(date, prices);
  }

  return Array.from(byDate.keys()).sort().map((date) => {
    const prices = byDate.get(date)!.sort((a, b) => a - b);
    const mid = Math.floor(prices.length / 2);
    const median = prices.length % 2 ? prices[mid] : (prices[mid - 1] + prices[mid]) / 2;
    return { date, median };
  });
}

// The 30-day movement continues to prefer established plants.
export function recentPriceTrend(listings: PriceListingPoint[]) {
  const mature = listings.filter((entry) => entry.growthStage === "plant");
  const history = dailyMedians(mature.length ? mature : listings).map((point) => point.median);
  const first = history[0];
  const last = history[history.length - 1];
  const change30d = history.length >= 2 && first > 0
    ? +(((last - first) / first) * 100).toFixed(1)
    : null;
  return { history, change30d };
}
