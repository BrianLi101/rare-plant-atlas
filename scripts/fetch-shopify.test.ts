import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import type { Seller } from "../data/prices/types";
import { fetchShopifyProducts } from "./fetch-shopify";

const seller: Seller = {
  id: "nursery",
  name: "Nursery",
  platform: "shopify",
  shopifyDomain: "nursery.example",
  url: "https://nursery.example",
  tier: 1,
};
const date = "2026-12-27";

function page<T>(nodes: T[], endCursor: string | null = null) {
  return { nodes, pageInfo: { endCursor, hasNextPage: endCursor !== null } };
}

const variant = {
  id: "gid://shopify/ProductVariant/11",
  title: "Small",
  availableForSale: false,
  price: { amount: "12.95", currencyCode: "USD" },
};
const product = {
  id: "gid://shopify/Product/1",
  title: "Monstera Albo",
  handle: "monstera-albo",
  variants: page([variant]),
};

// The request pacer keeps its last timestamp across stores and tests.
let now = Date.now();
function mockStore(t: TestContext, responses: unknown[]) {
  t.mock.method(Date, "now", () => (now += 10_000));
  const variables: unknown[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.match(url, /^https:\/\/nursery\.example\/api\/\d{4}-\d{2}\/graphql\.json$/);
    assert.equal(init.method, "POST");
    const body = JSON.parse(String(init.body));
    assert.match(body.query, /@inContext\(country: US\)/);
    variables.push(body.variables);
    return Response.json(responses.shift());
  });
  return variables;
}

test("paginates products and variants independently and preserves prices and stock", async (t) => {
  const first = { ...product, variants: page([variant], "variants-2") };
  const large = {
    id: "gid://shopify/ProductVariant/12",
    title: "Large",
    availableForSale: true,
    price: { amount: "34.50", currencyCode: "USD" },
  };
  const second = { ...product, id: "gid://shopify/Product/2", handle: "another" };
  const variables = mockStore(t, [
    { data: { products: page([first], "products-2") } },
    { data: { product: { variants: page([large]) } } },
    { data: { products: page([second]) } },
  ]);
  const listings = await fetchShopifyProducts(seller, date);
  assert.deepEqual(variables, [
    { after: null },
    { id: product.id, after: "variants-2" },
    { after: "products-2" },
  ]);
  assert.deepEqual(listings.map((l) => l.productId), [1, 2]);
  assert.equal(listings[0].snapshotDate, date);
  assert.equal(listings[0].productUrl, "https://nursery.example/products/monstera-albo");
  assert.deepEqual(listings[0].variants, [
    { variantId: 11, variantTitle: "Small", price: "12.95", available: false },
    { variantId: 12, variantTitle: "Large", price: "34.50", available: true },
  ]);
});

test("rejects a partial catalog when a later HTTP 200 includes GraphQL errors", async (t) => {
  mockStore(t, [
    { data: { products: page([product], "next") } },
    { data: { products: page([]) }, errors: [{ message: "Throttled" }] },
  ]);
  await assert.rejects(fetchShopifyProducts(seller, date), /Throttled/);
});

test("rejects a repeated cursor instead of looping", async (t) => {
  const response = { data: { products: page([product], "same") } };
  mockStore(t, [response, response]);
  await assert.rejects(fetchShopifyProducts(seller, date), /pagination/);
});

test("rejects non-USD prices", async (t) => {
  const foreign = { ...variant, price: { amount: "12", currencyCode: "CAD" } };
  mockStore(t, [{ data: { products: page([{ ...product, variants: page([foreign]) }]) } }]);
  await assert.rejects(fetchShopifyProducts(seller, date), /Expected USD/);
});
