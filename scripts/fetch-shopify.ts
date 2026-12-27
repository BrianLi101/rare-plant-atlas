import type { RawListing, RawVariant, Seller } from "../data/prices/types";
import { fetchWithRetry } from "./fetch-utils";

// The public Storefront API supports tokenless product queries. Ask for US
// prices explicitly so a run from another country can't mix currencies.
const API_VERSION = "2026-07";
const VARIANT_FIELDS = `
  pageInfo { hasNextPage endCursor }
  nodes { id title availableForSale price { amount currencyCode } }
`;
const PRODUCTS = `
  query Products($after: String) @inContext(country: US) {
    products(first: 250, after: $after, sortKey: ID) {
      pageInfo { hasNextPage endCursor }
      nodes {
        id title handle
        variants(first: 100) { ${VARIANT_FIELDS} }
      }
    }
  }
`;
const MORE_VARIANTS = `
  query Variants($id: ID!, $after: String!) @inContext(country: US) {
    product(id: $id) {
      variants(first: 250, after: $after) { ${VARIANT_FIELDS} }
    }
  }
`;

interface Page<T> {
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
  nodes: T[];
}

interface Variant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: { amount: string; currencyCode: string };
}

interface Product {
  id: string;
  title: string;
  handle: string;
  variants: Page<Variant>;
}

async function queryStore<T>(
  domain: string,
  query: string,
  variables: Record<string, string | null>,
): Promise<T> {
  const response = await fetchWithRetry(
    `https://${domain}/api/${API_VERSION}/graphql.json`,
    JSON.stringify({ query, variables }),
  );
  const result = await response.json();
  // GraphQL can return HTTP 200 with errors and only part of the data.
  if (result.errors?.length || !result.data) {
    throw new Error(result.errors?.[0]?.message ?? "No Storefront data returned");
  }
  return result.data;
}

function nextCursor(page: Page<unknown>, previous: string | null): string | null {
  const { hasNextPage, endCursor } = page.pageInfo;
  if (hasNextPage === false) return null;
  if (!hasNextPage || !endCursor || endCursor === previous || !page.nodes.length) {
    throw new Error("Invalid Storefront pagination");
  }
  return endCursor;
}

function numericId(gid: string): number {
  const id = Number(gid.split("/").pop());
  if (!Number.isSafeInteger(id) || id <= 0) throw new Error(`Invalid Shopify ID: ${gid}`);
  return id;
}

function toVariant(variant: Variant): RawVariant {
  const { amount, currencyCode } = variant.price;
  if (currencyCode !== "USD") throw new Error(`Expected USD, received ${currencyCode}`);
  if (!amount || !Number.isFinite(Number(amount)) || typeof variant.availableForSale !== "boolean") {
    throw new Error(`Invalid price or availability for ${variant.id}`);
  }
  return {
    variantId: numericId(variant.id),
    variantTitle: variant.title,
    price: amount,
    available: variant.availableForSale,
  };
}

export async function fetchShopifyProducts(
  seller: Seller,
  snapshotDate: string,
): Promise<RawListing[]> {
  const domain = seller.shopifyDomain;
  if (!domain) throw new Error(`Missing Shopify domain for ${seller.name}`);

  const listings: RawListing[] = [];
  let after: string | null = null;
  let page = 1;
  do {
    console.log(`  Fetching page ${page++}...`);
    const { products } = await queryStore<{ products: Page<Product> }>(
      domain, PRODUCTS, { after },
    );
    for (const product of products.nodes) {
      const variants = product.variants.nodes.map(toVariant);
      let cursor = nextCursor(product.variants, null);
      while (cursor) {
        const more = await queryStore<{ product: { variants: Page<Variant> } }>(
          domain, MORE_VARIANTS, { id: product.id, after: cursor },
        );
        variants.push(...more.product.variants.nodes.map(toVariant));
        cursor = nextCursor(more.product.variants, cursor);
      }
      if (!product.title || !product.handle || !variants.length) {
        throw new Error(`Incomplete Shopify product: ${product.id}`);
      }
      listings.push({
        sellerId: seller.id,
        sellerName: seller.name,
        productId: numericId(product.id),
        title: product.title,
        handle: product.handle,
        productUrl: `https://${domain}/products/${product.handle}`,
        variants,
        tags: [], // Product tags require a merchant token. Matching uses titles.
        snapshotDate,
      });
    }
    after = nextCursor(products, after);
  } while (after);
  return listings;
}
