"use client";

import { PriceTrendChart } from "../PriceTrendChart";
import type { PriceSummary, GrowthStage } from "@/data/prices/types";
import { TabContainer, TabHeader } from "./TabContainer";
import { formatPriceDate, formatUsd } from "@/data/price";

const GROWTH_STAGE_LABELS: Record<GrowthStage, string> = {
  tc: "Tissue Culture",
  cutting: "Cutting",
  corm: "Corm",
  plant: "Plant",
};
// ─── Seller Row ───────────────────────────────────────────────────────────

function SellerRow({
  listing,
}: {
  listing: PriceSummary["recentListings"][number];
}) {
  const priceDisplay =
    listing.price === listing.priceHigh
      ? formatUsd(listing.price)
      : `${formatUsd(listing.price)}–${formatUsd(listing.priceHigh)}`;

  return (
    <tr className="group">
      <td className="py-3 pr-4">
        <span className="text-[13px] text-cream/60 font-medium">
          {listing.sellerName}
        </span>
      </td>
      <td className="py-3 pr-4 font-mono text-sm text-cream/70">
        {priceDisplay}
      </td>
      <td className="py-3 pr-4 text-[11px] text-cream/30">
        {GROWTH_STAGE_LABELS[listing.growthStage] ?? listing.growthStage}
      </td>
      <td className="py-3 pr-4">
        {listing.available ? (
          <span className="inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded bg-forest-950/60 text-forest-300 border border-forest-800/40">
            In Stock
          </span>
        ) : (
          <span className="inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded bg-cream/[0.04] text-cream/25 border border-cream/[0.06]">
            Sold Out
          </span>
        )}
      </td>
      <td className="py-3 text-right">
        {listing.productUrl && (
          <a
            href={listing.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-forest-400 hover:text-forest-300 transition-colors opacity-0 group-hover:opacity-100"
          >
            ↗
          </a>
        )}
      </td>
    </tr>
  );
}

// ─── Main PricingTab ──────────────────────────────────────────────────────

export function PricingTab({
  summary,
  priceNote,
}: {
  summary: PriceSummary;
  priceNote?: string;
}) {
  const availableListings = summary.recentListings.filter((l) => l.available);
  const soldOutListings = summary.recentListings.filter((l) => !l.available);
  const allListings = [...availableListings, ...soldOutListings];

  // Deduplicate by seller (show most recent per seller)
  const bySeller = new Map<string, (typeof allListings)[number]>();
  for (const l of allListings) {
    const existing = bySeller.get(l.sellerId);
    if (!existing || l.date > existing.date) {
      bySeller.set(l.sellerId, l);
    }
  }
  const uniqueListings = Array.from(bySeller.values());

  return (
    <TabContainer>
      <TabHeader label="Market data" title="Pricing" />

      <div className="space-y-5">
        {/* Summary cards */}
        <div className="grid grid-cols-2 gap-3">
          {summary.currentMin !== null && (
            <div className="bg-cream/[0.03] border border-cream/[0.08] rounded-xl p-4">
              <p className="text-[10px] tracking-[0.3em] uppercase text-cream/25 mb-2">
                Current range
              </p>
              <p className="font-mono text-lg text-cream/80 leading-none">
                {formatUsd(summary.currentMin)}–{formatUsd(summary.currentMax!)}
              </p>
              <p className="text-[11px] text-cream/15 mt-1.5">
                Last 30 days · {summary.sellerCount} seller
                {summary.sellerCount !== 1 ? "s" : ""}
              </p>
            </div>
          )}
          {summary.allTimeMin !== null && (
            <div className="bg-cream/[0.03] border border-cream/[0.08] rounded-xl p-4">
              <p className="text-[10px] tracking-[0.3em] uppercase text-cream/25 mb-2">
                All-time range
              </p>
              <p className="font-mono text-lg text-cream/80 leading-none">
                {formatUsd(summary.allTimeMin)}–{formatUsd(summary.allTimeMax!)}
              </p>
              {summary.lastSeen && (
                <p className="text-[11px] text-cream/15 mt-1.5">
                  Last observed {formatPriceDate(summary.lastSeen)}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Seller comparison grid */}
        {uniqueListings.length > 0 && (
          <div className="bg-cream/[0.02] border border-cream/[0.08] rounded-xl p-5">
            <h3 className="text-sm font-medium text-cream/60 mb-4">
              Where to buy
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-[11px] font-medium tracking-wider text-cream/30 text-left pb-3">
                      Seller
                    </th>
                    <th className="text-[11px] font-medium tracking-wider text-cream/30 text-left pb-3">
                      Price
                    </th>
                    <th className="text-[11px] font-medium tracking-wider text-cream/30 text-left pb-3">
                      Stage
                    </th>
                    <th className="text-[11px] font-medium tracking-wider text-cream/30 text-left pb-3">
                      Status
                    </th>
                    <th className="pb-3 w-8" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream/[0.05]">
                  {uniqueListings.map((listing) => (
                    <SellerRow key={listing.sellerId} listing={listing} />
                  ))}
                </tbody>
              </table>
            </div>
            {summary.lastSeen && (
              <p className="mt-3 pt-3 border-t border-cream/[0.05] text-[11px] text-cream/15">
                Last checked {formatPriceDate(summary.lastSeen)}
              </p>
            )}
          </div>
        )}

        {/* Price trend chart */}
        {summary.trendListings.length > 0 && (
          <div className="bg-cream/[0.02] border border-cream/[0.08] rounded-xl p-5">
            <h3 className="text-sm font-medium text-cream/60 mb-5">
              Price trend
            </h3>
            <PriceTrendChart listings={summary.trendListings} />
          </div>
        )}

        {/* Pricing note */}
        {priceNote && (
          <p className="text-xs text-cream/25 italic border-l-2 border-cream/[0.1] pl-3 leading-relaxed">
            {priceNote}
          </p>
        )}
      </div>
    </TabContainer>
  );
}
