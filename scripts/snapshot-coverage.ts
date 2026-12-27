// scripts/snapshot-coverage.ts
// Works out which stores a snapshot is missing, so partial data isn't
// mistaken for a full price check.

import { sellers } from "../data/prices/sellers";
import type { DailySnapshot, Seller } from "../data/prices/types";

export function completedSellerIds(snapshot: DailySnapshot): string[] {
  // Snapshots from before completedSellers existed: infer from the listings.
  return (
    snapshot.completedSellers ??
    Array.from(new Set(snapshot.listings.map((l) => l.sellerId)))
  );
}

// Etsy stores can't be fetched without a key, so they aren't expected.
export function expectedSellers(): Seller[] {
  return sellers.filter(
    (s) => s.platform !== "etsy" || Boolean(process.env.ETSY_API_KEY),
  );
}

export function missingSellers(snapshot: DailySnapshot): Seller[] {
  const completed = completedSellerIds(snapshot);
  return expectedSellers().filter((s) => !completed.includes(s.id));
}

export function isMostlyMissing(snapshot: DailySnapshot): boolean {
  return missingSellers(snapshot).length * 2 > expectedSellers().length;
}
