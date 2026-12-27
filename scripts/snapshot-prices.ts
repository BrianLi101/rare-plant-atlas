// scripts/snapshot-prices.ts
// Fetches product data from curated sellers (Shopify + WooCommerce + Etsy),
// matches to plant slugs via keyword matching, then prompts the user
// to confirm before writing.
// Run with: npx tsx scripts/snapshot-prices.ts

import fs from "fs";
import path from "path";
import readline from "readline";
import { runAggregation } from "./aggregate-history";
import { fetchShopifyProducts } from "./fetch-shopify";
import { normalizeListings } from "./match-listings";
import { RateLimitError } from "./fetch-utils";
import { fetchNSEProducts } from "./fetch-nse";
import { fetchEtsyShop } from "./fetch-etsy";
import {
  completedSellerIds,
  expectedSellers,
  isMostlyMissing,
  missingSellers,
} from "./snapshot-coverage";
import type { RawListing, DailySnapshot, NormalizedListing, Seller } from "../data/prices/types";
import { SNAPSHOT_VERSION } from "../data/prices/types";

const TODAY = new Date().toISOString().split("T")[0];
const SNAPSHOTS_DIR = path.join(process.cwd(), "data/prices/snapshots");
const HISTORY_DIR = path.join(process.cwd(), "data/prices/history");

fs.mkdirSync(SNAPSHOTS_DIR, { recursive: true });
fs.mkdirSync(HISTORY_DIR, { recursive: true });

// ---------------------------------------------------------------------------
// Interactive prompts
// ---------------------------------------------------------------------------

function ask(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase());
    });
  });
}

// ---------------------------------------------------------------------------
// Fetch sellers, saving after each one
// ---------------------------------------------------------------------------

// Rate limits look connection-wide, so stop once this many stores in a row
// stay blocked through every retry.
const MAX_CONSECUTIVE_RATE_LIMITED = 2;

async function fetchSeller(seller: Seller): Promise<RawListing[]> {
  if (seller.platform === "woocommerce" && seller.id === "nse-tropicals") {
    return fetchNSEProducts(TODAY);
  }
  if (seller.platform === "etsy" && seller.etsyShopName) {
    return fetchEtsyShop(seller.etsyShopName, seller.id, seller.name, TODAY);
  }
  if (seller.platform === "shopify" && seller.shopifyDomain) {
    return fetchShopifyProducts(seller, TODAY);
  }
  throw new Error(`No fetcher for platform "${seller.platform}"`);
}

function saveSnapshot(snapshot: DailySnapshot): void {
  // Write then rename, so an interrupted run can't leave a truncated file.
  const file = path.join(SNAPSHOTS_DIR, `${snapshot.date}.json`);
  fs.writeFileSync(`${file}.tmp`, JSON.stringify(snapshot, null, 2));
  fs.renameSync(`${file}.tmp`, file);
}

// Fetches the given stores into the snapshot. A store that fails keeps
// whatever the snapshot already had for it.
async function fetchIntoSnapshot(
  snapshot: DailySnapshot,
  toFetch: Seller[],
): Promise<void> {
  let rateLimitedInARow = 0;

  for (const seller of toFetch) {
    console.log(`Fetching ${seller.name}`);
    try {
      const listings = await fetchSeller(seller);
      if (listings.length === 0) throw new Error("Store returned no listings");

      const completed = completedSellerIds(snapshot);
      snapshot.version = SNAPSHOT_VERSION;
      snapshot.listings = snapshot.listings
        .filter((l) => l.sellerId !== seller.id)
        .concat(listings);
      snapshot.completedSellers = completed
        .filter((id) => id !== seller.id)
        .concat(seller.id);
      saveSnapshot(snapshot);
      console.log(`  ${listings.length} listings saved\n`);
      rateLimitedInARow = 0;
    } catch (e) {
      console.error(`  Failed: ${e instanceof Error ? e.message : e}\n`);
      rateLimitedInARow = e instanceof RateLimitError ? rateLimitedInARow + 1 : 0;
      if (rateLimitedInARow >= MAX_CONSECUTIVE_RATE_LIMITED) {
        console.log(
          `${rateLimitedInARow} stores in a row are rate-limiting us. Stopping here.\n`,
        );
        break;
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Display helpers
// ---------------------------------------------------------------------------

function formatPrice(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

function printProposedPrices(
  slug: string,
  listings: NormalizedListing[],
): void {
  console.log(`\n  ┌─ ${slug}`);
  for (const l of listings) {
    const price =
      l.price === l.priceHigh
        ? formatPrice(l.price)
        : `${formatPrice(l.price)}–${formatPrice(l.priceHigh)}`;
    const stock = l.available ? "In Stock" : "Sold Out";
    const title = l.title.length > 40 ? l.title.substring(0, 37) + "..." : l.title;
    console.log(
      `  │  ${l.sellerName.padEnd(20)} ${price.padEnd(14)} ${stock.padEnd(10)} ${title}`,
    );
  }
  console.log(`  └─`);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function run() {
  console.log(`\nRare Plant Atlas — Price Snapshot`);
  console.log(`Date: ${TODAY}\n`);

  // ── Step 0: Offer to load a previous snapshot ────────────────────────────

  const previousSnapshots = fs
    .readdirSync(SNAPSHOTS_DIR)
    .filter((f) => f.endsWith(".json") && f !== `${TODAY}.json`)
    .map((f) => f.replace(".json", ""))
    .sort()
    .reverse();
  const todaySnapshotPath = path.join(SNAPSHOTS_DIR, `${TODAY}.json`);
  const hasTodaySnapshot = fs.existsSync(todaySnapshotPath);

  let snapshotDate = TODAY;
  let snapshot: DailySnapshot | null = null;

  if (hasTodaySnapshot) {
    const currentSnapshot: DailySnapshot = JSON.parse(
      fs.readFileSync(todaySnapshotPath, "utf-8"),
    );
    console.log(
      `Current snapshot available: ${TODAY} (${currentSnapshot.listings.length} listings, v${currentSnapshot.version ?? 1})\n`,
    );
  }

  if (previousSnapshots.length > 0) {
    console.log(`Previous snapshots available:`);
    previousSnapshots.forEach((date, i) => {
      console.log(`  ${i + 1}. ${date}`);
    });
    const choice = await ask(
      `\nUse a previous snapshot? (enter number/date, or press Enter for today) `,
    );

    if (choice !== "") {
      // Try as a number first
      const num = parseInt(choice, 10);
      let pickedDate: string | undefined;
      if (!isNaN(num) && num >= 1 && num <= previousSnapshots.length) {
        pickedDate = previousSnapshots[num - 1];
      } else {
        // Try as a date string (exact or partial match)
        pickedDate = previousSnapshots.find((d) => d.includes(choice));
      }

      if (pickedDate) {
        const prevPath = path.join(SNAPSHOTS_DIR, `${pickedDate}.json`);
        const prevSnapshot: DailySnapshot = JSON.parse(
          fs.readFileSync(prevPath, "utf-8"),
        );
        console.log(
          `\nLoaded snapshot from ${pickedDate} (${prevSnapshot.listings.length} listings, v${prevSnapshot.version ?? 1})`,
        );
        snapshotDate = pickedDate;
        snapshot = prevSnapshot;
      } else {
        console.log(`No snapshot matching "${choice}" found. Using today.\n`);
      }
    }
  }

  // ── Step 1: Fetch today's data, reusing stores already fetched today ────

  if (snapshot === null) {
    if (hasTodaySnapshot) {
      const existing: DailySnapshot = JSON.parse(
        fs.readFileSync(todaySnapshotPath, "utf-8"),
      );
      snapshot = existing;
      const missing = missingSellers(existing);

      if (missing.length > 0) {
        console.log(
          `Today's snapshot is missing: ${missing.map((s) => s.name).join(", ")}`,
        );
        const answer = await ask(
          "Fetch missing stores? (y = missing only / all = every store / n) ",
        );
        console.log("");
        if (answer === "all") {
          await fetchIntoSnapshot(existing, expectedSellers());
        } else if (answer === "y" || answer === "yes" || answer === "") {
          await fetchIntoSnapshot(existing, missing);
        }
      } else {
        const refetch = await ask(
          "Today's snapshot has every store. Re-fetch fresh data? (y/n) ",
        );
        console.log("");
        if (refetch === "y" || refetch === "yes") {
          await fetchIntoSnapshot(existing, expectedSellers());
        }
      }
    } else {
      snapshot = {
        version: SNAPSHOT_VERSION,
        date: TODAY,
        completedSellers: [],
        listings: [],
      };
      await fetchIntoSnapshot(snapshot, expectedSellers());
    }
  }

  // ── Guard: don't publish prices from a mostly empty snapshot ────────────

  const missing = missingSellers(snapshot);
  if (missing.length > 0) {
    console.log(
      `Missing ${missing.length} of ${expectedSellers().length} stores: ${missing.map((s) => s.name).join(", ")}`,
    );
    if (isMostlyMissing(snapshot)) {
      console.log(
        "Most stores are missing, so no prices were changed. Saving now could blank\n" +
          "current prices on the site. Stores fetched so far are kept: run this again\n" +
          "later today to fetch only the missing ones.",
      );
      process.exitCode = 1;
      return;
    }
    const answer = await ask("Continue without them? (y/n) ");
    if (answer !== "y" && answer !== "yes") {
      console.log("Stopped. No prices were changed.");
      return;
    }
  }

  // ── Step 2: Match and group by slug ──────────────────────────────────────

  const normalized = normalizeListings(snapshot.listings);
  console.log(`\nMatched: ${normalized.length} listings to known plants`);

  if (normalized.length === 0) {
    console.log("No matches found. Nothing to update.");
    return;
  }

  const bySlug = new Map<string, NormalizedListing[]>();
  for (const listing of normalized) {
    if (!bySlug.has(listing.slug)) bySlug.set(listing.slug, []);
    bySlug.get(listing.slug)!.push(listing);
  }

  // ── Step 3: Ask which plants to update ───────────────────────────────────

  const matchedSlugs = Array.from(bySlug.keys());
  console.log(`\nMatched plants:`);
  matchedSlugs.forEach((slug, i) => {
    const count = bySlug.get(slug)!.length;
    console.log(`  ${i + 1}. ${slug} (${count} listing${count !== 1 ? "s" : ""})`);
  });

  const plantChoice = await ask(
    `\nUpdate which plant? (all / number / slug / q to quit) `,
  );

  if (plantChoice === "q") {
    console.log("Aborted.");
    return;
  }

  let selectedSlugs: string[];

  if (plantChoice === "all" || plantChoice === "" || plantChoice === "a") {
    selectedSlugs = matchedSlugs;
  } else {
    // Try as a number first
    const num = parseInt(plantChoice, 10);
    if (!isNaN(num) && num >= 1 && num <= matchedSlugs.length) {
      selectedSlugs = [matchedSlugs[num - 1]];
    } else {
      // Try as a slug (partial match)
      const match = matchedSlugs.find((s) => s.includes(plantChoice));
      if (match) {
        selectedSlugs = [match];
      } else {
        console.log(`No plant matching "${plantChoice}" found.`);
        return;
      }
    }
  }

  // ── Step 4: Show proposed prices and confirm per plant ───────────────────

  console.log(`\n${"=".repeat(60)}`);
  console.log(`  PROPOSED PRICE UPDATES`);
  console.log(`${"=".repeat(60)}`);

  let confirmedCount = 0;

  for (const slug of selectedSlugs) {
    const listings = bySlug.get(slug)!;
    printProposedPrices(slug, listings);

    const answer = await ask(
      `  Add ${listings.length} price(s) for ${slug}? (y/n/q) `,
    );

    if (answer === "q") {
      console.log("\nAborted. No further changes written.");
      break;
    }

    if (answer !== "y" && answer !== "yes") {
      console.log("  Skipped.");
      continue;
    }

    // Write to history file
    const historyPath = path.join(HISTORY_DIR, `${slug}.json`);
    let history: any = { slug, lastUpdated: TODAY, entries: [] };

    if (fs.existsSync(historyPath)) {
      history = JSON.parse(fs.readFileSync(historyPath, "utf-8"));
    }

    history.entries = history.entries.filter((e: any) => e.date !== snapshotDate);
    history.entries.push(
      ...listings.map((l) => ({
        date: l.snapshotDate,
        sellerId: l.sellerId,
        sellerName: l.sellerName,
        title: l.title,
        productUrl: l.productUrl,
        price: l.price,
        priceHigh: l.priceHigh,
        available: l.available,
        growthStage: l.growthStage,
        confidence: l.confidence,
      })),
    );
    history.entries.sort((a: any, b: any) => a.date.localeCompare(b.date));
    history.lastUpdated = history.entries[history.entries.length - 1].date;

    fs.writeFileSync(historyPath, JSON.stringify(history, null, 2));
    console.log(`  Written to ${historyPath}`);
    confirmedCount++;
  }

  if (confirmedCount > 0) {
    runAggregation();
    console.log(`\nDone. ${confirmedCount} plant(s) updated.`);
  } else {
    console.log("\nNo changes confirmed.");
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
