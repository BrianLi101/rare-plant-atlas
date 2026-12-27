"use client";

import { useMemo, useState } from "react";
import {
  Chart as ChartJS,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";
import type { GrowthStage, PriceListingPoint } from "@/data/prices/types";
import { formatPriceDate, formatUsd } from "@/data/price";
import { dailyMedians } from "@/lib/priceTrend";

ChartJS.register(LinearScale, LineElement, PointElement, Tooltip);

export const GROWTH_STAGE_LABELS: Record<GrowthStage, string> = {
  tc: "Tissue Culture",
  cutting: "Rooted Cutting",
  corm: "Corm",
  plant: "Established Plant",
};

export const GROWTH_STAGE_ORDER: GrowthStage[] = ["tc", "cutting", "corm", "plant"];
export const GROWTH_STAGE_COLORS: Record<GrowthStage, string> = {
  tc: "#85b98e",
  cutting: "#cdab79",
  corm: "#7F77DD",
  plant: "#D4537E",
};

// Linear-interpolated quantile of a sorted ascending array.
function quantile(sorted: number[], q: number): number {
  if (sorted.length === 0) return 0;
  if (sorted.length === 1) return sorted[0];
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

// Drops only the high-side *extreme* outliers within each growth stage, using a
// Tukey "far out" upper fence (Q3 + 3·IQR). Low prices are always kept — a cheap
// listing is useful signal, an absurdly expensive one just flattens the rest of
// the chart. The 3·IQR (rather than 1.5·IQR) threshold is deliberate: these
// price distributions are heavily right-skewed, so a tighter fence would clip
// legitimate mid-high tiers, not just the runaway listings. Needs a handful of
// points per stage before the fence is meaningful.
const OUTLIER_IQR_MULTIPLIER = 3;
function withoutHighOutliers<T extends { price: number; growthStage: GrowthStage }>(
  listings: T[],
): T[] {
  const fenceByStage = new Map<GrowthStage, number>();
  for (const stage of GROWTH_STAGE_ORDER) {
    const prices = listings
      .filter((l) => l.growthStage === stage)
      .map((l) => l.price)
      .sort((a, b) => a - b);
    if (prices.length < 5) continue; // too few to judge — keep them all
    const q1 = quantile(prices, 0.25);
    const q3 = quantile(prices, 0.75);
    fenceByStage.set(stage, q3 + OUTLIER_IQR_MULTIPLIER * (q3 - q1));
  }
  return listings.filter((l) => {
    const fence = fenceByStage.get(l.growthStage);
    return fence === undefined || l.price <= fence;
  });
}

type Point = { x: number; y: number; seller?: string; high?: number };
const medianColor = "#f3dfac";
const day = 86_400_000;

export function PriceTrendChart({ listings }: { listings: PriceListingPoint[] }) {
  const [hideHigh, setHideHigh] = useState(false);
  const sorted = useMemo(
    () => [...listings].sort((a, b) => a.date.localeCompare(b.date) || a.price - b.price),
    [listings],
  );
  const filtered = useMemo(() => withoutHighOutliers(sorted), [sorted]);
  const visible = hideHigh ? filtered : sorted;
  // Filtering the dots should never change the underlying median.
  const medians = useMemo(() => dailyMedians(sorted).map(({ date, median }) => ({
    x: Date.parse(date),
    y: median,
  })), [sorted]);
  if (!medians.length) return null;

  const stages = GROWTH_STAGE_ORDER.filter((stage) =>
    visible.some((listing) => listing.growthStage === stage),
  );
  const data: ChartData<"line", Point[]> = {
    datasets: [
      {
        label: "Median",
        data: medians,
        borderColor: medianColor,
        backgroundColor: medianColor,
        borderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBorderColor: "#171b16",
        pointBorderWidth: 1.5,
        showLine: true,
        tension: 0,
      },
      ...stages.map((stage) => ({
        label: GROWTH_STAGE_LABELS[stage],
        data: visible.filter((l) => l.growthStage === stage).map((l) => ({
          x: Date.parse(l.date),
          y: l.price,
          seller: l.sellerName,
          high: l.priceHigh,
        })),
        borderColor: GROWTH_STAGE_COLORS[stage],
        backgroundColor: GROWTH_STAGE_COLORS[stage],
        showLine: false,
        pointRadius: stage === "plant" ? 4 : 3.5,
        pointHoverRadius: 6,
        pointHitRadius: 6,
      })),
    ],
  };

  const first = medians[0].x;
  const last = medians[medians.length - 1].x;
  const padding = first === last ? day : (last - first) * 0.035;
  const multiYear = new Date(first).getUTCFullYear() !== new Date(last).getUTCFullYear();
  const options: ChartOptions<"line"> = {
    animation: false,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          title: (items) => {
            const x = items[0]?.parsed.x;
            return x == null ? "" : formatPriceDate(new Date(x));
          },
          afterTitle: (items) => {
            if (items.some((item) => item.datasetIndex === 0)) return "";
            const point = medians.find(({ x }) => x === items[0]?.parsed.x);
            return point ? `Median: ${formatUsd(point.y)}` : "";
          },
          label: (ctx) => {
            const { seller, y, high } = ctx.raw as Point;
            if (!seller) return `Median: ${formatUsd(y)}`;
            const price = high && high !== y ? `${formatUsd(y)}–${formatUsd(high)}` : formatUsd(y);
            return `${seller} (${ctx.dataset.label}): ${price}`;
          },
        },
      },
    },
    scales: {
      x: {
        // UTC timestamps preserve gaps between snapshots without a date adapter.
        type: "linear",
        min: first - padding,
        max: last + padding,
        grid: { display: false },
        afterBuildTicks: (scale) => {
          // Always label the endpoints. Thin crowded labels without dropping dots.
          const spacing = (scale.max - scale.min) * (multiYear ? 90 : 52) / Math.max(scale.width, 1);
          let previous = -Infinity;
          scale.ticks = [];
          for (const { x } of medians) {
            if (x !== first && x !== last && (x - previous < spacing || last - x < spacing)) continue;
            scale.ticks.push({ value: x });
            previous = x;
          }
        },
        ticks: {
          autoSkip: false,
          maxRotation: 0,
          color: "rgba(250,247,242,0.58)",
          font: { size: 11 },
          callback: (value) => formatPriceDate(new Date(Number(value)), multiYear),
        },
      },
      y: {
        grid: { color: "rgba(250,247,242,0.07)" },
        ticks: {
          color: "rgba(250,247,242,0.58)",
          font: { size: 11 },
          callback: (value) => formatUsd(Number(value)),
        },
      },
    },
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-cream/60">
          Past year · {medians.length} {medians.length === 1 ? "snapshot" : "snapshots"}
        </div>
        {filtered.length < sorted.length && (
          <label className="flex items-center gap-2 text-xs text-cream/70 cursor-pointer">
            <input type="checkbox" checked={hideHigh} onChange={(event) => setHideHigh(event.target.checked)} />
            Hide extreme highs
          </label>
        )}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4 font-mono text-[11px] text-cream/70">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-5" style={{ background: medianColor }} />
          Median
        </span>
        {stages.map((stage) => (
          <span key={stage} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: GROWTH_STAGE_COLORS[stage] }}
            />
            {GROWTH_STAGE_LABELS[stage]}
          </span>
        ))}
      </div>
      <div className="relative h-60">
        <Line data={data} options={options} aria-label="Listing prices and median asking price over the past year" />
      </div>
      <p className="mt-3 text-xs leading-relaxed text-cream/60">
        Each dot represents a listing. The line connects the median starting price across all growth stages on each snapshot date.
      </p>
    </div>
  );
}
