import type { PlantPriceRange } from "./types";

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatUsd(amount: number): string {
  return usdFormatter.format(amount);
}

function formatPlantPrice(amount: number, currency: PlantPriceRange["currency"]): string {
  if (currency === "USD") return usdFormatter.format(amount);
  return `${amount}`;
}

export function formatPlantPriceRangeForGlance(priceRange: PlantPriceRange): string {
  const min = formatPlantPrice(priceRange.min, priceRange.currency);
  const max = formatPlantPrice(priceRange.max, priceRange.currency);
  return min === max ? min : `${min}-${max}`;
}

export function formatPriceRange(range: [number, number]): string {
  return `${formatUsd(range[0])}–${formatUsd(range[1])}`;
}

// Snapshot dates are UTC calendar days, regardless of the viewer's time zone.
export function formatPriceDate(date: string | Date, showYear = true): string {
  return new Date(date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: showYear ? "numeric" : undefined,
  });
}
