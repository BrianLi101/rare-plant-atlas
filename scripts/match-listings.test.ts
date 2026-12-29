import assert from "node:assert/strict";
import { test } from "node:test";
import { matchListingToSlug } from "./match-listings";

function match(title: string) {
  return matchListingToSlug({
    title, productId: 1, sellerId: "test", sellerName: "Test", handle: "",
    productUrl: "", variants: [], tags: [], snapshotDate: "2026-12-27",
  }).slug;
}

test("Venom and Pink Venom are separate even when names are reversed", () => {
  assert.equal(match("Alocasia 'Venom'"), "alocasia-venom");
  assert.equal(match("Alocasia Pink Venom"), "alocasia-venom-pink");
  assert.equal(match("Alocasia 'Venom Pink' (wk47-U162)"), "alocasia-venom-pink");
  assert.equal(match("Anthurium Black Venom x Dorito Porti"), null);
});

test("Cuprea requires explicit pink and accepts either mixed color order", () => {
  for (const color of ["Pink/Albo", "Albo/Pink", "Pink"]) {
    assert.equal(match("Alocasia 'Cuprea' " + color + " Variegated"), "alocasia-cuprea-variegated-pink");
  }
  assert.equal(match("Alocasia Cuprea variegated"), null);
  assert.equal(match("Alocasia Cuprea Gold/Aurea/Caramel Latte Variegated"), "alocasia-cuprea-variegated-latte");
  assert.equal(match("Alocasia Cuprea Latte 2” Exact Plant"), "alocasia-cuprea-variegated-latte");
  assert.equal(match("Alocasia Cuprea Pink Mint Variegated"), null);
});

test("Flame accepts joined spelling and excludes color selections", () => {
  assert.equal(match("Monstera Burlemarx Flame"), "monstera-burle-marx-flame");
  assert.equal(match("Monstera 'Burle Marx Flame'"), "monstera-burle-marx-flame");
  assert.equal(match("Monstera 'Burle Marx Flame’ Lava Variegated"), null);
  assert.equal(match("Monstera 'Burle Marx Flame’ Aurea Variegated"), null);
});

test("Orange Bonfire requires the named selection", () => {
  assert.equal(match("Philodendron melanochrysum 'orange bonfire' variegated"), "philodendron-melanochrysum-orange-bonfire");
  assert.equal(match("Philodendron Melanochrysum Orange Variegated"), null);
  assert.equal(match("Philodendron Melanochrysum Orange Bonfirelight"), null);
  assert.equal(match("Philodendron Melanochrysum Orange Bonfire x Gloriosum"), null);
});

test("Grey Fairy includes named Mathilde listings only", () => {
  for (const title of ["Hoya Grey Fairy", "Hoya Gray Fairy", "Hoya Mathilde Silver 'Grey Fairy'", "Hoya 'Mathilde' 'Grey Fairy' [#2225]"]) {
    assert.equal(match(title), "hoya-grey-fairy");
  }
  assert.equal(match("Hoya Mathilde Silver"), null);
  assert.equal(match("Hoya Grey Fairy x Mathilde"), null);
});

test("Regal Shield and Regal Shields require explicit Albo and exclude mixed forms and crosses", () => {
  const slug = "alocasia-regal-shields-variegated-albo";
  assert.equal(match("Alocasia 'Regal Shields' Albo Variegated"), slug);
  assert.equal(match("Alocasia 'Regal Shield' albo variegated (wk7-UM)"), slug);
  assert.equal(match("Alocasia Regal Shield Albo 6” XL Exact Plant"), slug);
  assert.equal(match("Alocasia Regal Shields Albo"), slug);
  assert.equal(match("Alocasia Regal Shield"), null);
  assert.equal(match("Alocasia Regal Shield Variegated"), null);
  assert.equal(match("Alocasia 'Regal Shields' aurea variegated (wk11-R)"), null);
  assert.equal(match("Alocasia 'Regal Shields' aurea/albo variegated"), null);
  assert.equal(match("Alocasia Regal Shield Albo × Odora"), null);
});

test("variegated Melanochrysum excludes orange selections and hybrids", () => {
  const slug = "philodendron-melanochrysum-variegated";
  assert.equal(match("Philodendron Variegated Melanochrysum Tissue Culture"), slug);
  assert.equal(match("Philodendron Melanochrysum Variegated 3”"), slug);
  assert.equal(match("Philodendron Melanochrysum Orange Variegated"), null);
  assert.equal(match("Philodendron Melanochrysum Variegated Orange Bonfire"), "philodendron-melanochrysum-orange-bonfire");
  assert.equal(match("Philodendron Melanochrysum x Verrucosum Variegated"), null);
});

test("Florida Beauty accepts the cultivar alone but excludes crosses and Albo", () => {
  const slug = "philodendron-florida-beauty-variegated";
  assert.equal(match("Philodendron 'Florida Beauty' Variegated"), slug);
  assert.equal(match("Philodendron Florida Beauty Tissue Culture"), slug);
  assert.equal(match("Dracaena surculosa 'Florida Beauty'"), null);
  assert.equal(match("Philodendron Florida Beauty Albo Variegated"), null);
  assert.equal(match("Philodendron Florida Beauty × Mayoi Variegated"), null);
  assert.equal(match("Philodendron Brown Beauty (Black Billietiae x Florida Beauty)"), null);
});

test("Mint accepts deliciosa and large form but excludes distinct selections", () => {
  const slug = "monstera-deliciosa-variegated-mint";
  assert.equal(match("Monstera Deliciosa Mint Tissue Culture"), slug);
  assert.equal(match("Monstera Mint Large Form 6”"), slug);
  assert.equal(match("Monstera &#8216;Mint&#8217; large form"), slug);
  for (const title of [
    "Monstera Deliciosa Mint Variegated NOID (Intermediate Form)",
    "Monstera Deliciosa Ocean Mint Variegated",
    "Monstera Mint Large Form (White Monster)",
    "Monstera Adansonii Mint Variegated",
    "Monstera Deliciosa Mint Small Form",
    "Monstera Deliciosa Mint x Albo",
  ]) assert.notEqual(match(title), slug);
});
