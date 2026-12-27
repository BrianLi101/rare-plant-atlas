// scripts/fetch-utils.ts
// Shared fetch utilities for price snapshot adapters.

// Minimum gap between any two requests, across all stores. Shopify appears to
// rate-limit per connection rather than per store, so pacing is global.
const MIN_REQUEST_GAP_MS = 5_000;

// Minimum wait before each retry. A longer Retry-After from the store wins.
const RETRY_DELAYS_MS = [60_000, 120_000, 300_000];

// If a store asks for longer than this, give up instead of retrying early.
const MAX_RETRY_AFTER_MS = 10 * 60_000;

let lastRequestAt = 0;

export class RateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RateLimitError";
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

// Retry-After is either a number of seconds or an HTTP date.
function parseRetryAfterMs(header: string | null): number {
  if (!header) return 0;
  const seconds = Number(header);
  if (!Number.isNaN(seconds)) return Math.max(0, seconds * 1000);
  const date = Date.parse(header);
  return Number.isNaN(date) ? 0 : Math.max(0, date - Date.now());
}

// Throws if the request ultimately fails, so callers never mistake a partly
// fetched catalog for a complete one.
export async function fetchWithRetry(url: string, jsonBody?: string): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    const gap = lastRequestAt + MIN_REQUEST_GAP_MS - Date.now();
    if (gap > 0) await sleep(gap);
    lastRequestAt = Date.now();

    const res = await fetch(url, {
      method: jsonBody === undefined ? "GET" : "POST",
      body: jsonBody,
      signal: AbortSignal.timeout(60_000),
      headers: {
        "User-Agent": "RarePlantAtlas/1.0",
        Accept: "application/json",
        ...(jsonBody === undefined ? {} : { "Content-Type": "application/json" }),
      },
    });

    if (res.ok) return res;

    await res.body?.cancel();
    const status = `${res.status} ${res.statusText}`.trim();
    if (res.status !== 503 && res.status !== 429) {
      throw new Error(`Request failed: ${status}`);
    }

    const retryAfter = parseRetryAfterMs(res.headers.get("retry-after"));
    if (retryAfter > MAX_RETRY_AFTER_MS) {
      throw new RateLimitError(
        `${status} (store asked for a ${Math.ceil(retryAfter / 60_000)} min wait)`,
      );
    }
    if (attempt >= RETRY_DELAYS_MS.length) {
      throw new RateLimitError(`${status} after ${attempt + 1} attempts`);
    }

    const delay = Math.max(RETRY_DELAYS_MS[attempt], retryAfter);
    console.log(
      `  ${res.status} — waiting ${Math.ceil(delay / 1000)}s (attempt ${attempt + 2}/${RETRY_DELAYS_MS.length + 1} next)`,
    );
    await sleep(delay);
  }
}
